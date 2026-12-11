from exp import *
import json, numpy as np
V=[
 ('F1 clone_loo+era+missing',['clone_loo','era','missing_flags'],{}),
 ('F2 smooth50+clone_loo+era+missing',['clone_loo','era','missing_flags'],{'cat_smooth':50}),
 ('F3 smooth50+clone_loo+kw8+era+missing',['clone_loo','kw8','era','missing_flags'],{'cat_smooth':50}),
 ('F4 clone_loo+kw8+era+missing',['clone_loo','kw8','era','missing_flags'],{}),
 ('F5 first_loo+era+missing',['first_loo','era','missing_flags'],{}),
 ('F6 smooth50+first_loo+era+missing',['first_loo','era','missing_flags'],{'cat_smooth':50}),
 ('F7 F2+version_num',['clone_loo','era','missing_flags','version_num'],{'cat_smooth':50}),
 ('F8 F2 lam0.03',['clone_loo','era','missing_flags'],{'cat_smooth':50,'lam':0.03}),
 ('F9 F2 lam0.003',['clone_loo','era','missing_flags'],{'cat_smooth':50,'lam':0.003}),
 ('F10 F3 lam0.03',['clone_loo','kw8','era','missing_flags'],{'cat_smooth':50,'lam':0.03}),
]
res={}
for name,g,kw in V:
    r=evaluate(g,**kw); res[name]={'groups':g,'kw':kw,**r}
    a,b,pl=r['rank614'],r['all758'],r['placebo']
    print(f"{name:42s} blind {a['blindAUC']:.4f}/{a['blindBrier']:.4f}  WF {a['wfAUC']:.4f}/{a['wfBrier']:.4f} "
          f"(F1 {a['wfFolds'][0]['auc']:.4f} F3 {a['wfFolds'][2]['auc']:.4f})  placebo {pl['meanAUC']:.4f}  "
          f"all758 blind {b['blindAUC']:.4f} WF {b['wfAUC']:.4f}/{b['wfBrier']:.4f}",flush=True)
json.dump(res,open('results3.json','w'),indent=1)

# STRICT placebo for F2/F3: shuffle labels BEFORE ctx (monkeypatch has() via relabelled copies)
import exp as E
orig_has=E.has
for name,g,kw in [V[1],V[2]]:
    per=[]
    for r in BS['repetitions']:
        train=[by[s] for s in r['train'] if s in RANK614]; test=[by[s] for s in r['test'] if s in RANK614]
        y=[orig_has(p) for p in train]; rng=mulberry32(20261210+r['rep'])
        for i in range(len(y)-1,0,-1):
            j=int(rng()*(i+1)); y[i],y[j]=y[j],y[i]
        fake={id(p):y[i] for i,p in enumerate(train)}
        E.has=lambda p,fake=fake: fake.get(id(p),orig_has(p))
        try:
            # raw() uses module-level has via Ctx/raw closures referencing E.has? raw calls has() global in exp module
            m=E.fit(train,g,kw.get('lam',0.01),y=y,cat_smooth=kw.get('cat_smooth',8))
            s=E.predict(m,g,test)
        finally:
            E.has=orig_has
        yt=[orig_has(p) for p in test]; per.append((auc(s,yt),brier(s,yt)))
    print(f"STRICT placebo {name}: meanAUC {np.mean([a for a,_ in per]):.4f} meanBrier {np.mean([b for _,b in per]):.4f} perRep {[round(a,3) for a,_ in per]}")

# Coverage diagnostics: first-token sibling in train
def coverage(train,test,label):
    from collections import Counter,defaultdict
    agg=defaultdict(list)
    for p in train: agg[p['slug'].split('-')[0]].append(has(p))
    cov=[p for p in test if p['slug'].split('-')[0] in agg]
    agree=[1 if (np.mean(agg[p['slug'].split('-')[0]])>=0.5)==bool(has(p)) else 0 for p in cov]
    print(f"{label}: test n={len(test)} first-token-in-train {len(cov)} ({len(cov)/len(test):.1%}) "
          f"sibling-majority agree {np.mean(agree) if agree else float('nan'):.3f} posRate cov {np.mean([has(p) for p in cov]) if cov else 0:.3f} "
          f"noncov {np.mean([has(p) for p in test if p not in cov]):.3f}")
    top=Counter(p['slug'].split('-')[0] for p in cov).most_common(8)
    print('   top covered first-tokens:',top)
r=BS['repetitions'][0]
coverage([by[s] for s in r['train'] if s in RANK614],[by[s] for s in r['test'] if s in RANK614],'blind rep1 rank614')
for name,trf,tef in WF_FOLDS:
    coverage([p for p in P if trf(p) and p['slug'] in RANK614],[p for p in P if tef(p) and p['slug'] in RANK614],f'WF {name} rank614')
# full-data finalist coefficients (train=all rank614) for integration spec
for name,g,kw in [V[1],V[2]]:
    train=[p for p in P if p['slug'] in RANK614]
    ctx,mu,sd,beta=fit(train,g,kw.get('lam',0.01),cat_smooth=kw.get('cat_smooth',8))
    print(name,'nfeat',len(beta)-1,'beta',[round(float(x),4) for x in beta])
    print('  mu',[round(float(x),4) for x in mu]); print('  sd',[round(float(x),4) for x in sd])
