import numpy as np, json, sys
from scipy import ndimage as nd
S='/tmp/claude-0/s/516496066517/scratchpad'
out={}
for d in ['gains','grainient','vale','jusk','marklo']:
    a=np.fromfile(f'{S}/sb_{d}.raw',np.uint8).reshape(-1,180,320,3).astype(np.float32)/255
    rows=[]
    for i,f in enumerate(a):
        L=f.mean(2)
        border=np.concatenate([f[:6].reshape(-1,3),f[-6:].reshape(-1,3),f[:,:6].reshape(-1,3),f[:,-6:].reshape(-1,3)])
        g=np.median(border,0)
        diff=np.abs(f-g).max(2)
        # local contrast mask (edges/content), robust to gradient grounds
        bl=nd.gaussian_filter(L,6); hp=np.abs(L-bl)
        m=(hp>0.06)
        m=nd.binary_opening(m,iterations=1)
        lab,n=nd.label(nd.binary_dilation(m,iterations=3))
        sizes=nd.sum(np.ones_like(L),lab,range(1,n+1)) if n else []
        n_el=int((np.array(sizes)>40).sum()) if n else 0
        if m.sum()<30:
            rows.append(dict(t=i/4,cov=0,n=0,cx=None,cy=None,box=None,Lg=float(L.mean()))); continue
        ys,xs=np.nonzero(m)
        x0,x1=np.percentile(xs,[3,97]); y0,y1=np.percentile(ys,[3,97])
        rows.append(dict(t=i/4,cov=float((x1-x0)*(y1-y0)/(320*180)),ink=float(m.mean()),n=n_el,
            cx=float(xs.mean()/320-0.5),cy=float(ys.mean()/180-0.5),
            box=[float(x0/320),float(y0/180),float(x1/320),float(y1/180)],Lg=float(L.mean())))
    out[d]=rows
    v=[r for r in rows if r['cx'] is not None]
    cov=np.array([r['cov'] for r in v]); ink=np.array([r['ink'] for r in v]); n=np.array([r['n'] for r in v])
    cx=np.array([r['cx'] for r in v]); cy=np.array([r['cy'] for r in v])
    cen=(np.abs(cx)<0.06)&(np.abs(cy)<0.08)
    ml=np.array([r['box'][0] for r in v]); mr=np.array([1-r['box'][2] for r in v]); mt=np.array([r['box'][1] for r in v]); mb=np.array([1-r['box'][3] for r in v])
    print(f"\n== {d}  frames {len(rows)}  empty {len(rows)-len(v)}")
    print(f" box cover median {np.median(cov):.2f} p25 {np.percentile(cov,25):.2f} p75 {np.percentile(cov,75):.2f} | ink median {np.median(ink):.3f} p90 {np.percentile(ink,90):.3f}")
    print(f" elements median {np.median(n):.0f} p90 {np.percentile(n,90):.0f} | centred share {cen.mean():.2f} | |cx| med {np.median(np.abs(cx)):.3f} |cy| {np.median(np.abs(cy)):.3f} | cx>0 share {(cx>0.06).mean():.2f} cx<0 {(cx<-0.06).mean():.2f}")
    print(f" margins med L {np.median(ml):.2f} R {np.median(mr):.2f} T {np.median(mt):.2f} B {np.median(mb):.2f}")
    # density rhythm: classify per second: calm (ink<p33) / dense (>p66); count runs
    sec={}
    for r in v: sec.setdefault(int(r['t']),[]).append(r['ink'])
    s=np.array([np.mean(sec[k]) for k in sorted(sec)])
    lo,hi=np.percentile(s,[33,66]); cls=''.join('c' if x<lo else ('D' if x>hi else '.') for x in s)
    print(' density per s:',cls)
json.dump(out,open(f'{S}/sb_layout.json','w'))
