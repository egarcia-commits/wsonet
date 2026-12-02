# Generates responsive WebP sizes + OG image + favicons from source-img/. Run: python3 prep-images.py
from PIL import Image
import os, subprocess
S='source-img'; O='public/img'; os.makedirs(O,exist_ok=True)
for f in os.listdir(S):
    n=f.rsplit('.',1)[0]; im=Image.open(os.path.join(S,f)).convert('RGB')
    for w in (480,800,1200,1672):
        r=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
        r.save(f'{O}/{n}-{w}.webp','WEBP',quality=74 if w>800 else 78,method=6)
# Open Graph image 1200x630
im=Image.open(f'{S}/terminal.webp').convert('RGB'); w,h=im.size; th=round(w*630/1200)
im.crop((0,(h-th)//2,w,(h-th)//2+th)).resize((1200,630),Image.LANCZOS).save(f'{O}/og-wso.jpg','JPEG',quality=82,optimize=True,progressive=True)
print(sorted(os.listdir(O)))
