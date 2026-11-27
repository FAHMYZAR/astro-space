"""Regenerate the procedural photosphere and face-on galaxy textures."""
from pathlib import Path
import argparse

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--out", type=Path, default=Path(__file__).resolve().parents[1] / "assets/textures")
out = parser.parse_args().out
out.mkdir(parents=True, exist_ok=True)

def save(name, image, q=80):
    image.save(out / (name + ".webp"), quality=q, method=6)

def worlds(name, image, width, quality):
    for suffix, w, q in [("", width, quality), ("_small", 256, 74)]:
        save(name + suffix, image.resize((w, w // 2), Image.Resampling.LANCZOS), q)

# Bake the photosphere on a sphere so both the date line and poles are continuous.
w,h=1024,512;rng=np.random.default_rng(27)
lon,lat=np.meshgrid(np.linspace(-np.pi,np.pi,w,endpoint=False),np.linspace(np.pi/2,-np.pi/2,h))
dirs=np.stack((np.cos(lat)*np.cos(lon),np.sin(lat),np.cos(lat)*np.sin(lon)),-1)
def cells(n):
 v=rng.normal(size=(n,3));v/=np.linalg.norm(v,axis=-1)[:,None]
 d,indices=cKDTree(v).query(dirs,k=2)
 return np.clip((d[:,:,1]-d[:,:,0])*np.sqrt(n)*.93,0,1),rng.uniform(.8,1.12,n)[indices[:,:,0]]
fine,variation=cells(98000); coarse,_=cells(5500)
s=.60+.25*fine*variation+.08*coarse+.05*rng.random((h,w)); spots=np.zeros((h,w))
for longitude,latitude in [(1.2,.25),(-1.15,-.29),(2.8,-.36),(.30,.38),(-2.6,.2)]:
 for j in range(7):
  x=longitude+rng.normal(0,.044);y=latitude+rng.normal(0,.016)
  d=(np.angle(np.exp(1j*(lon-x)))*np.cos(y))**2+(lat-y)**2
  rs=rng.uniform(.004,.021)
  spots=np.maximum(spots,.46*np.exp(-d/(rs*rs))+.22*np.exp(-d/(rs*2.4)**2))
intensity=np.clip(s-spots,0,1)
worlds('sun',Image.fromarray((intensity*255).astype('uint8')).convert('RGB'),1024,88)
# Face-on starlight and dust densities, drawn once and shared with the 3D particle field.
settings={'milkyway':(4,2.7,.27),'andromeda':(2,3.0,.20),'triangulum':(3,2.4,.12),'pinwheel':(4,2.7,.13),'whirlpool':(2,2.8,.15),'sombrero':(0,0,.32),'m87':(0,0,.46),'lmc':(1,2,.13)}
for idx,(name,(arms,spin,bulge)) in enumerate(settings.items()):
 size=512 if name=='milkyway' else 256
 yy,xx=np.mgrid[-1:1:size*1j,-1:1:size*1j];r=np.hypot(xx,yy);a=np.arctan2(yy,xx)
 rng=np.random.default_rng(710+idx)
 def noise(scale):
  v=gaussian_filter(rng.normal(size=(size,size)),scale);return v/(v.std()+1e-10)
 n=noise(size/42);fil=noise(size/135);fine=noise(.5)
 phase=arms*(a-spin*np.log1p(3.2*r)-.085*n)
 arm=np.exp(-((np.angle(np.exp(1j*phase)))/.70)**2)
 dust=np.exp(-((np.angle(np.exp(1j*(phase-.75))))/.42)**2)
 fall=np.clip((1-r)/.32,0,1)**2
 core=np.exp(-r*5.8/bulge); disk=np.exp(-r*2.8)*fall
 if name=='milkyway':core+=.6*np.exp(-np.hypot(xx*3.8,yy*12)*2.3)
 if name=='sombrero':arm=np.exp(-((r-.64)/.09)**2);dust=np.exp(-((r-.52)/.045)**2);core=np.exp(-r*7)
 if name=='m87': arm=0;dust=0;core=np.exp(-r*5.4);disk=.6*np.exp(-r*3.8)*fall
 if name=='lmc': arm=np.exp(-((xx+.08+yy*.25)/.45)**2-(yy/.27)**2)*np.clip(.9+.32*n,.3,1.8);core=.32*np.exp(-np.hypot(xx*3.5,yy*10))
 cloud=(disk*(.16+arm*.82)*(1-.72*dust)*np.clip(.92+.23*n+.23*fil+.12*fine,.12,1.85))
 rgb=core[:,:,None]*[255,220,172]+cloud[:,:,None]*[142,170,213]+disk[:,:,None]*[23,20,20]
 if name=='whirlpool':rgb+=np.exp(-np.hypot(xx-.68,(yy+.4)*1.5)*15)[:,:,None]*[252,216,171]
 save('gal_'+name,Image.fromarray(np.uint8(np.clip(rgb,0,255))),81)
