import os,re,json
p=os.path.expanduser("~/SADV41/AMERICA/CUBA/posts.json")
L=json.load(open(p)) if os.path.exists(p) else []
print("Pega direcciones completas (@usuario/post/...). Enter vacio para terminar.")
while True:
    t=input("> ").strip()
    if not t: break
    m=re.match(r"https://(?:www\.)?threads\.(?:com|net)/@[\w.]+/post/[\w-]+",t)
    if not m: print("  No es una direccion completa de publicacion"); continue
    if m[0] not in L: L.append(m[0]); print("  Agregado",len(L))
json.dump(L,open(p,"w"),indent=1)
