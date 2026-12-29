"""tools/femc-bust-fix.py (Dec 28 2026): fix bottom-row streaks on a portrait canvas.
Run: python3 tools/femc-bust-fix.py ID face[,face] MODE OUTDIR   MODE = fade | transplant
Real end = first smeared row (identical rows repeated to the canvas bottom).
fade: real art fades to transparent over FADE px ending at the real end; below is transparent.
transplant: the neutral's body below the shoulders (warped by optical flow onto this face's shoulders), crossfaded
over BAND px above the real end; where the neutral itself ends, the same fade."""
import sys, os, numpy as np, cv2
from PIL import Image
P=os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'femc', 'portraits') + '/'
FADE=int(os.environ.get('FADE',44)); BAND=int(os.environ.get('BAND',36))
def load(p): return np.asarray(Image.open(p).convert('RGBA')).astype(np.float32)
def realend(a):
    H=a.shape[0]; y=H-1
    while y>0 and a[y,:,3].max()>0 and np.abs(a[y]-a[y-1]).mean()<1: y-=1
    return y+1  # rows [0, end) are real; row end-1 is the last real row (it was repeated)
def fade(a,end,F=FADE):
    o=a.copy(); H=a.shape[0]
    t=np.clip((end-np.arange(H))/F,0,1); t=t*t*(3-2*t)  # 1 above the band, 0 at end
    o[...,3]*=t[:,None]; o[end:]=0; return o
def pm(a,bg=(110,14,20)):
    al=a[...,3:]/255; return (a[...,:3]*al+np.array(bg)*(1-al)).astype(np.uint8)
def transplant(E,N):
    H,W=E.shape[:2]; eE=realend(E); eN=realend(N)
    if eN<=eE+8: return None,'neutral no longer'
    gE=cv2.cvtColor(pm(E),cv2.COLOR_RGB2GRAY); gN=cv2.cvtColor(pm(N),cv2.COLOR_RGB2GRAY)
    # global translation from the shoulder band
    y0,y1=max(0,eE-170),eE-4; tpl=gE[y0:y1]; S=60
    pad=cv2.copyMakeBorder(gN,S,S,S,S,cv2.BORDER_CONSTANT,value=0)
    reg=pad[y0:y1+2*S]
    r=cv2.matchTemplate(reg,tpl,cv2.TM_CCOEFF_NORMED); _,v,_,L=cv2.minMaxLoc(r)
    tx,ty=L[0]-S,L[1]-S   # N(x+tx,y+ty) ~ E(x,y)
    M=np.float32([[1,0,-tx],[0,1,-ty]])
    Ns=cv2.warpAffine(N,M,(W,H),flags=cv2.INTER_LINEAR,borderValue=0); gNs=cv2.warpAffine(gN,M,(W,H))
    eNs=min(H,eN-ty)
    # local refinement: flow E->Ns on the shoulder band, per-column field from the bottom 50 rows
    fl=cv2.calcOpticalFlowFarneback(gE[y0:y1],gNs[y0:y1],None,0.5,4,41,5,7,1.5,0)
    f=fl[-60:].mean(0)  # (W,2)
    f=cv2.GaussianBlur(f.reshape(1,W,2),(0,0),25).reshape(W,2)
    f=np.clip(f,-25,25)
    xs,ys=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32))
    N0=Ns.copy(); N0[eNs:]=0
    Nw=cv2.remap(N0,xs+f[:,0][None],ys+f[:,1][None],cv2.INTER_LINEAR,borderValue=0)
    R=np.zeros((H,W),np.float32); R[:eNs]=1
    Rw=cv2.remap(R,xs+f[:,0][None],ys+f[:,1][None],cv2.INTER_LINEAR,borderValue=0)
    endc=(Rw>0.99).sum(0)  # per-column real end (R is a top block, so the count is the end row)
    if endc.min()<H:
        t=np.clip((endc[None,:]-np.arange(H)[:,None])/FADE,0,1); t=t*t*(3-2*t)
        t[:, endc>=H]=1
        Nw[...,3]*=t
    eNw=int(np.median(endc))
    # crossfade (premultiplied) over [eE-BAND, eE)
    w=np.clip((np.arange(H)-(eE-BAND))/BAND,0,1); w=(w*w*(3-2*w))[:,None,None]
    def pre(a): return np.dstack([a[...,:3]*a[...,3:]/255,a[...,3:]])
    Ec=E.copy(); Ec[eE:]=0
    o=pre(Ec)*(1-w)+pre(Nw)*w
    al=o[...,3:]; rgb=np.where(al>0,o[...,:3]/np.maximum(al,1e-3)*255,0)
    return np.dstack([rgb,al]), f'shift {tx},{ty} match {v:.3f} flow {f[:,0].min():.1f}..{f[:,0].max():.1f}/{f[:,1].min():.1f}..{f[:,1].max():.1f} gain {eNw-eE}'
if __name__=='__main__':
    i,faces,mode,out=sys.argv[1],sys.argv[2].split(','),sys.argv[3],sys.argv[4]; os.makedirs(out,exist_ok=True)
    d=P+i+'-equinox/'; N=load(d+'neutral.webp')
    for fc in faces:
        E=load(d+fc+'.webp'); end=realend(E)
        if mode=='transplant':
            o,msg=transplant(E,N)
            if o is None: o=fade(E,end); msg+=' -> fade'
        else: o,msg=fade(E,end),'fade'
        Image.fromarray(np.clip(o,0,255).astype(np.uint8)).save(f'{out}/{fc}.png'); print(i,fc,'end',end,'of',E.shape[0],msg)
