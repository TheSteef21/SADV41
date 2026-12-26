#!/usr/bin/env python3
from sadv41_ig import usuario
import os,json,math,io,re,time,sys,requests
from datetime import datetime,timedelta,timezone
from PIL import Image,ImageDraw,ImageFont
try:
    from instagrapi import Client
except ImportError:
    os.system("pip install instagrapi -q")
    from instagrapi import Client

BASE_DIR=os.path.expanduser("~/sadv41")
STATE_FILE=os.path.join(BASE_DIR,"processed_events.txt")
SESSION_FILE=os.path.join(BASE_DIR,"ig_session.json")
TEMP_IMAGE=os.path.join(BASE_DIR,"alert_temp.jpg")
USGS_URL="https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson"
LAT_MIN,LAT_MAX=2.0,15.0
LON_MIN,LON_MAX=-86.5,-73.5
MAG_MINIMA=float(os.environ.get("MAG_MIN","3.7"))
PTY=timezone(timedelta(hours=-5))

def trad(p):
    p=(p or "").replace(" of "," de ").replace("Panama","Panamá")
    for a,b in [("NW","NO"),("SW","SO")]:
        p=re.sub(r'\b'+a+r'\b',b,p)
    return p

def fnt(sz):
    for f in("/system/fonts/Roboto-Bold.ttf","/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
        try: return ImageFont.truetype(f,sz)
        except: pass
    return ImageFont.load_default()

def hacer_imagen(ev,path):
    p=ev["properties"]; lon,lat,dep=ev["geometry"]["coordinates"]; mag=p["mag"]or 0
    n=2.0**9; lr=math.radians(lat)
    xt=(lon+180)/360*n; yt=(1-math.asinh(math.tan(lr))/math.pi)/2*n
    cx,cy=int(xt),int(yt); px,py=int((xt-cx)*256),int((yt-cy)*256)
    mi=Image.new("RGBA",(1280,1280),"#0a0f14")
    hd={"User-Agent":"Mozilla/5.0 SADV41"}
    for i in range(-2,3):
        for j in range(-2,3):
            u=f"https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/9/{cy+j}/{cx+i}"
            try:
                r=requests.get(u,headers=hd,timeout=5)
                if r.status_code==200:
                    mi.paste(Image.open(io.BytesIO(r.content)).convert("RGBA"),((i+2)*256,(j+2)*256))
            except: pass
    fi=Image.new("RGBA",(1080,1080),"#0a0f14")
    cpx=(2*256)+px; cpy=(2*256)+py
    fi.paste(mi.crop((cpx-540,cpy-540,cpx+540,cpy+540)),(0,0))
    d=ImageDraw.Draw(fi)
    col="#ff3b30" if mag>=6 else "#ff9500" if mag>=5 else "#ffd60a"
    r=int(30+mag*12)
    d.ellipse([540-r,540-r,540+r,540+r],fill=col+"60",outline=col,width=3)
    d.ellipse([534,534,546,546],fill="#fff")
    d.text((540+r+20,495),f"M {mag:.1f}",fill="#fff",font=fnt(65))
    d.text((540+r+20,565),trad(p["place"])[:30],fill="#e8eef5",font=fnt(35))
    fecha=datetime.fromtimestamp(p["time"]/1000,PTY).strftime("%d/%m/%Y %I:%M %p")
    d.text((40,970),fecha+" (PTY)",fill="#aaccff",font=fnt(30))
    d.text((40,1010),"SADV41 · sismosyterremotos · USGS",fill="#5aa9ff",font=fnt(28))
    fi.convert("RGB").save(path,"JPEG",quality=95)

def caption(ev):
    p=ev["properties"]; mag=p["mag"]
    fecha=datetime.fromtimestamp(p["time"]/1000,PTY).strftime("%d/%m/%Y %I:%M %p")
    prof=ev["geometry"]["coordinates"][2]
    return(f"⚠️ SISMO M{mag:.1f} · {trad(p['place'])}\n🕒 {fecha} (hora Panamá)\n"
           f"📉 Profundidad: {prof:.0f} km\n\n📡 Fuente: USGS\n"
           f"🔗 https://thesteef21.github.io/SADV41/SISMOS/SEC.html\n\n"
           f"#Panamá #Sismo #SADV41 #sismosyterremotos #AlertaSísmica")

def ig_login():
    u=usuario(); pw=os.environ.get("IG_PASSWORD")
    if not u or not pw: print("⚠️ Sin credenciales → modo seco"); return None
    bot=Client()
    bot.set_user_agent("Instagram 315.0.0.35.109 Android (31/12; 480dpi; 1080x2400; Xiaomi; M2101K6G; sweet; qcom; es_US; 354665256)")
    if os.path.exists(SESSION_FILE):
        try: bot.load_settings(SESSION_FILE); print("🔑 Sesión cargada")
        except: pass
    try: bot.login(u,pw); bot.dump_settings(SESSION_FILE); print("✅ Login OK"); return bot
    except Exception as e: print(f"❌ Login error: {e}"); return None

def main():
    os.makedirs(BASE_DIR,exist_ok=True)
    if not os.path.exists(STATE_FILE): open(STATE_FILE,"w").close()
    with open(STATE_FILE) as f: done=set(l.strip() for l in f if l.strip())
    print(f"[TSEC] Consultando USGS · M≥{MAG_MINIMA} · radio 700 km...")
    try:
        r=requests.get(USGS_URL,timeout=15); r.raise_for_status()
        feats=r.json().get("features",[])
    except Exception as e: print(f"❌ USGS: {e}"); return
    nuevos=[f for f in feats if f["id"] not in done
            and (f["properties"]["mag"] or 0)>=MAG_MINIMA
            and LAT_MIN<=f["geometry"]["coordinates"][1]<=LAT_MAX
            and LON_MIN<=f["geometry"]["coordinates"][0]<=LON_MAX]
    nuevos.sort(key=lambda x:x["properties"]["time"])
    if not nuevos: print(f"✓ Sin sismos nuevos ≥M{MAG_MINIMA}"); return
    print(f"📡 {len(nuevos)} sismo(s) nuevo(s)")
    bot=ig_login()
    for i,ev in enumerate(nuevos,1):
        p=ev["properties"]; eid=ev["id"]
        print(f"\n[{i}/{len(nuevos)}] M{p['mag']} - {p['place']}")
        hacer_imagen(ev,TEMP_IMAGE); cap=caption(ev)
        if bot:
            try:
                m=bot.photo_upload(TEMP_IMAGE,cap)
                print(f"🚀 https://instagram.com/p/{m.code}/")
            except Exception as e: print(f"❌ {e}")
        else: print("📋 Modo seco\n"+cap)
        with open(STATE_FILE,"a") as f: f.write(eid+"\n")
        if bot and i<len(nuevos): print("⏳ 25 s..."); time.sleep(25)
    print("\n✅ Listo.")

if __name__=="__main__": main()
