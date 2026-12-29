import os,glob,json,shutil
base=os.path.expanduser("~/SADV41/AMERICA/CUBA")
for f in sorted(glob.glob(os.path.expanduser("~/storage/downloads/cuba/*.mp4")),key=os.path.getmtime):
    mb=os.path.getsize(f)/1e6
    if mb>50: print("Omitido (mas de 50 MB):",os.path.basename(f)); continue
    destino=f"{base}/v/{os.path.basename(f)}"
    if not os.path.exists(destino): shutil.copy(f,destino)
p=base+"/videos.json"
viejo={x["f"]:x for x in json.load(open(p))} if os.path.exists(p) else {}
L=[viejo.get("v/"+n,{"f":"v/"+n,"c":""}) for n in sorted(os.listdir(base+"/v")) if n.endswith(".mp4")]
json.dump(L,open(p,"w"),ensure_ascii=False,indent=1)
print("Videos en el carrusel:",len(L))
