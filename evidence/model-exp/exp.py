#!/usr/bin/env python3
"""Meguri Token Radar A2 model-exp: baseline reproduction + new-feature variants.
Protocol identical to main.ts oddsLockedA/oddsPlacebo:
 blind locked-(A) 10 reps (frozen blind-splits.json), WF (A)/Lucy 3 folds,
 universes rank614 (gate) + all758 (transparency), placebo shuffled train
 labels mulberry32(20261210+rep), ctx from TRUE train labels (as main.ts).
Model core identical: standardise train mean/pop-std, intercept, GD 1200
 iters lr 0.5, L2 lambda (0.01 baseline; swept in lambda variants).
All context statistics train-only. mcap/gecko/symbol never used as features.
"""
import json, math, re, hashlib
import numpy as np
from datetime import date

BASE='/home/hatch/workspace/makefun'
snap=json.load(open(f'{BASE}/token-radar-01-kit-new/token-radar-01-kit/input/snapshot.json'))
BS=json.load(open(f'{BASE}/token-radar-v6/work/locked-split/blind-splits.json'))
LED=json.load(open(f'{BASE}/token-radar-v6/ledger.json'))
P=snap['protocols']; by={p['slug']:p for p in P}
AS_OF=date.fromisoformat(snap['as_of'])
RANK614=set(LED['ranked'])|set(LED['live_token']); ALL758=set(by)
UNIV={'rank614':RANK614,'all758':ALL758}
has=lambda p: 1 if (p.get('gecko_id') or p.get('symbol')) else 0
clamp=lambda x,lo,hi:min(hi,max(lo,x))
def age_years(p):
    if not p['listed_at']: return None
    return max(0,(AS_OF-date.fromisoformat(p['listed_at'])).days/365.25)
def yrfrac(p):
    if not p['listed_at']: return None
    y,m,d=map(int,p['listed_at'].split('-')); return y+(m-1)/12+(d-1)/365
def auc(s,y):
    s=np.asarray(s,float); y=np.asarray(y)
    pos,neg=s[y==1],s[y==0]
    if len(pos)==0 or len(neg)==0: return float('nan')
    # rank method with ties
    order=np.argsort(s,kind='mergesort'); ranks=np.empty(len(s),float); ss=s[order]
    i=0
    while i<len(s):
        j=i
        while j+1<len(s) and ss[j+1]==ss[i]: j+=1
        ranks[order[i:j+1]]=(i+j)/2+1; i=j+1
    return float((ranks[y==1].sum()-len(pos)*(len(pos)+1)/2)/(len(pos)*len(neg)))
def brier(s,y): return float(np.mean((np.asarray(s,float)-np.asarray(y,float))**2))
def sigmoid(z): return 1/(1+np.exp(-np.clip(z,-30,30)))
def mulberry32(seed):
    a=seed & 0xFFFFFFFF
    def nxt():
        nonlocal a
        a=(a+0x6D2B79F5)&0xFFFFFFFF
        t=((a^(a>>15))*(1|a))&0xFFFFFFFF
        t=((t+(((t^(t>>7))*(61|t))&0xFFFFFFFF))&0xFFFFFFFF)^t
        return ((t^(t>>14))&0xFFFFFFFF)/4294967296
    return nxt

TOPCATS=['Dexs','Lending','Liquid Staking','Bridge','CEX','Risk Curators','Yield','RWA']
KW8=['liquid','dex','sol','bridge','stake','eth','yield','perp']
def stem(slug):
    return re.sub(r'-(protocol|finance|network|labs|dao|defi|app|io|fi)$','',re.sub(r'-v\d+$','',slug))
def pct_left(sorted_arr,v):
    if not sorted_arr: return 0.5
    import bisect; return bisect.bisect_left(sorted_arr,v)/len(sorted_arr)

class Ctx:
    def __init__(self,train,cat_smooth=8):
        self.prior=float(np.mean([has(p) for p in train])); self.cat_smooth=cat_smooth
        def te(keyfn,smooth):
            agg={}
            for p in train:
                for k in keyfn(p):
                    a=agg.setdefault(k,[0,0]); a[0]+=has(p); a[1]+=1
            return {k:(a[0]+smooth*self.prior)/(a[1]+smooth) for k,a in agg.items()}, {k:a[1] for k,a in agg.items()}
        self.cat_te,self.cat_n=te(lambda p:[p['category'] or 'Other'],cat_smooth)
        self.chain_te,self.chain_n=te(lambda p:p['chains'],8)
        self.year_te,_=te(lambda p:[p['listed_at'][:4] if p['listed_at'] else 'null'],8)
        self.stem_te,self.stem_n=te(lambda p:[stem(p['slug'])],4)
        self.first_te,self.first_n=te(lambda p:[p['slug'].split('-')[0]],6)
        def agg(keyfn):
            a={}
            for p in train:
                for k in keyfn(p):
                    v=a.setdefault(k,[0,0]); v[0]+=has(p); v[1]+=1
            return a
        self.stem_agg=agg(lambda p:[stem(p['slug'])]); self.first_agg=agg(lambda p:[p['slug'].split('-')[0]])
        self.train_ids={id(p) for p in train}
        ages=sorted(age_years(p) for p in train if p['listed_at'])
        self.med_age=ages[len(ages)//2] if ages else 0.0
        self.cat_lt={}; self.cat_dates={}; self.cat_chg={}; self.all_lt=[]; self.era_lt={}
        for p in train:
            c=p['category'] or 'Other'; lt=math.log10(max(1,p['tvl_usd']))
            self.cat_lt.setdefault(c,[]).append(lt); self.all_lt.append(lt)
            self.cat_chg.setdefault(c,[]).append(p['change_7d'] or 0)
            y=yrfrac(p)
            if y is not None:
                self.cat_dates.setdefault(c,[]).append(y)
                self.era_lt.setdefault(p['listed_at'][:4],[]).append(lt)
        for d in (self.cat_lt,self.cat_dates,self.cat_chg,self.era_lt):
            for k in d: d[k].sort()
        self.all_lt.sort()
        self.cat_med_lt={c:float(np.median(v)) for c,v in self.cat_lt.items()}
    def age(self,p):
        a=age_years(p); return self.med_age if a is None else a

def raw(p,ctx,groups):
    lt=math.log10(max(1,p['tvl_usd']))
    ch=0.0 if p['change_7d'] is None else clamp(p['change_7d'],-50,100)
    cat=p['category'] or 'Other'
    cr=ctx.cat_te.get(cat,ctx.prior)
    ver=1.0 if re.search(r'-v\d+$',p['slug']) else 0.0
    age=ctx.age(p)
    r=[lt,ch,cr,ver,age,age*age]  # A2 base, always first 6
    for g in groups:
        if g=='inter_lt_age': r+=[lt*age]
        elif g=='inter_ch_age': r+=[ch*age]
        elif g=='inter_lt_cr': r+=[lt*cr]
        elif g=='inter_lt_ch': r+=[lt*ch]
        elif g=='inter_cr_age': r+=[cr*age]
        elif g=='inter_all': r+=[lt*age,ch*age,lt*cr,lt*ch,cr*age]
        elif g=='lt2': r+=[lt*lt]
        elif g=='ch_nonlin': r+=[ch*ch/100,abs(ch)]
        elif g=='ch_buckets': r+=[1.0 if ch>20 else 0,1.0 if ch<-20 else 0,1.0 if -5<=ch<=5 else 0]
        elif g=='logage': r+=[math.log1p(age)]
        elif g=='age_buckets':
            a=age_years(p); r+=[0,0,0,0] if a is None else [1.0 if a<1 else 0,1.0 if 1<=a<2 else 0,1.0 if 2<=a<3 else 0,1.0 if a>=3 else 0]
        elif g=='missing_flags': r+=[1.0 if p['listed_at'] is None else 0,1.0 if p['change_7d'] is None else 0]
        elif g=='nchain': r+=[math.log10(1+len(p['chains']))]
        elif g=='chain_te':
            rs=[ctx.chain_te.get(c,ctx.prior) for c in p['chains']] or [ctx.prior]
            r+=[float(np.mean(rs)),max(rs),min(rs)]
        elif g=='chain_full':
            rs=[ctx.chain_te.get(c,ctx.prior) for c in p['chains']] or [ctx.prior]
            r+=[math.log10(1+len(p['chains'])),float(np.mean(rs)),max(rs),min(rs),float(np.std(rs))]
        elif g=='cat_extra':
            r+=[math.log1p(ctx.cat_n.get(cat,0)), pct_left(ctx.cat_lt.get(cat),lt),
                lt-ctx.cat_med_lt.get(cat,lt), pct_left(ctx.cat_chg.get(cat),p['change_7d'] or 0)]
        elif g=='cat_dummies': r+=[1.0 if cat==c else 0 for c in TOPCATS]
        elif g=='tvl_pct': r+=[pct_left(ctx.all_lt,lt)]
        elif g=='era':
            y=yrfrac(p); r+=[0.0 if y is None else y-2023.5]
        elif g=='era_full':
            y=yrfrac(p)
            r+=[0.0 if y is None else y-2023.5,
                ctx.year_te.get(p['listed_at'][:4] if p['listed_at'] else 'null',ctx.prior),
                0.5 if y is None else pct_left(ctx.cat_dates.get(cat),y),
                (y-ctx.cat_dates[cat][0])/3 if (y is not None and ctx.cat_dates.get(cat)) else 0.0,
                pct_left(ctx.era_lt.get(p['listed_at'][:4]) if p['listed_at'] else None,lt)]
        elif g=='name_shape':
            r+=[len(p['name'])/15,len(p['name'].strip().split())/3,1.0 if re.search(r'\d',p['name']) else 0,len(p['slug'])/20]
        elif g=='version_num':
            m=re.search(r'-v(\d+)$',p['slug']); r+=[float(m.group(1)) if m else 0.0]
        elif g=='clone_te':
            s=stem(p['slug']); f=p['slug'].split('-')[0]
            r+=[ctx.stem_te.get(s,ctx.prior),math.log1p(ctx.stem_n.get(s,0)),
                ctx.first_te.get(f,ctx.prior),math.log1p(ctx.first_n.get(f,0))]
        elif g.startswith('clone_loo') or g in ('stem_loo','first_loo'):
            # LOO target encoding: train rows exclude own label; test rows full-train TE.
            sm={'clone_loo':(4,6),'clone_loo_s2':(2,2),'clone_loo_s8':(8,8),'clone_loo_s20':(20,20),
                'clone_loo_s1':(1,1),'stem_loo':(4,6),'first_loo':(4,6)}[g]
            s_,f_=stem(p['slug']),p['slug'].split('-')[0]
            def loo(aggd,k,smooth):
                a,b=aggd.get(k,[0,0])
                if id(p) in ctx.train_ids: a-=has(p); b-=1
                return (a+smooth*ctx.prior)/(b+smooth) if b+smooth>0 else ctx.prior
            if g!='first_loo': r+=[loo(ctx.stem_agg,s_,sm[0]),math.log1p(ctx.stem_n.get(s_,0))]
            if g!='stem_loo': r+=[loo(ctx.first_agg,f_,sm[1]),math.log1p(ctx.first_n.get(f_,0))]
        elif g=='kw8':  # R0 reference only; breaks A2 no-keyword claim
            nm=p['name'].lower(); r+=[1.0 if kw in nm else 0 for kw in KW8]
        else: raise ValueError(g)
    return r

def fit(train,groups,lam=0.01,y=None,cat_smooth=8,iters=1200,lr=0.5):
    ctx=Ctx(train,cat_smooth)
    X=np.array([raw(p,ctx,groups) for p in train],float)
    mu,sd=X.mean(0),X.std(0)  # population std
    Z=np.where(sd==0,0,(X-mu)/np.where(sd==0,1,sd))
    Z=np.column_stack([np.ones(len(train)),Z])
    yy=np.array([has(p) for p in train],float) if y is None else np.array(y,float)
    beta=np.zeros(Z.shape[1])
    for _ in range(iters):
        grad=Z.T@(sigmoid(Z@beta)-yy)/len(train)+lam*beta
        beta-=lr*grad
    return ctx,mu,sd,beta
def predict(model,groups,rows):
    ctx,mu,sd,beta=model
    X=np.array([raw(p,ctx,groups) for p in rows],float)
    Z=np.where(sd==0,0,(X-mu)/np.where(sd==0,1,sd))
    Z=np.column_stack([np.ones(len(rows)),Z])
    return sigmoid(Z@beta)

# ---- calibration wrappers (train-only, inner 5-fold group-aware OOF, seed 777) ----
def inner_folds(train,k=5,seed=777):
    groups={}
    for i,p in enumerate(train):
        g=re.sub(r'-v\d+$','',p['slug']); groups.setdefault(g,[]).append(i)
    by_lab={0:[],1:[]}
    for g in sorted(groups):
        rows=groups[g]; lab=1 if np.mean([has(train[i]) for i in rows])>=0.5 else 0
        by_lab[lab].append(rows)
    rng=np.random.default_rng(seed); folds=[[] for _ in range(k)]
    for lab in (0,1):
        arr=by_lab[lab][:]
        perm=rng.permutation(len(arr))
        for idx,pi in enumerate(perm): folds[idx%k].extend(arr[pi])
    return folds
def fit_calibrated(train,groups,lam,mode):
    folds=inner_folds(train); oof=np.zeros(len(train))
    for f in folds:
        inset=set(f); inner=[p for i,p in enumerate(train) if i not in inset]
        m=fit(inner,groups,lam); oof[f]=predict(m,groups,[train[i] for i in f])
    y=np.array([has(p) for p in train],float); eps=1e-6
    logit=np.log(np.clip(oof,eps,1-eps)/(1-np.clip(oof,eps,1-eps)))
    if mode=='platt':
        # 2-param logit on OOF logit, same GD
        Z=np.column_stack([np.ones(len(train)),logit]); beta=np.zeros(2)
        for _ in range(1200): beta-=0.5*(Z.T@(sigmoid(Z@beta)-y)/len(train)+0.01*beta)
        cal=lambda s: sigmoid(beta[0]+beta[1]*np.log(np.clip(s,eps,1-eps)/(1-np.clip(s,eps,1-eps))))
    elif mode=='intercept':
        Z=np.ones((len(train),1)); beta=np.zeros(1); off=logit
        for _ in range(1200): beta-=0.5*np.array([np.mean(sigmoid(off+beta[0])-y)+0.01*beta[0]])
        cal=lambda s: sigmoid(np.log(np.clip(s,eps,1-eps)/(1-np.clip(s,eps,1-eps)))+beta[0])
    elif mode=='isotonic':
        order=np.argsort(oof); xs,ys=oof[order],y[order]
        # PAVA
        vals=list(ys); wts=[1.0]*len(ys); starts=list(range(len(ys)))
        i=0
        blocks=[[ys[j],1.0,xs[j]] for j in range(len(ys))]  # mean,w,xmax
        merged=[]
        for b in blocks:
            merged.append(b[:])
            while len(merged)>=2 and merged[-2][0]>=merged[-1][0]:
                b2=merged.pop(); b1=merged.pop()
                merged.append([(b1[0]*b1[1]+b2[0]*b2[1])/(b1[1]+b2[1]),b1[1]+b2[1],b2[2]])
        bx=np.array([b[2] for b in merged]); bv=np.array([b[0] for b in merged])
        cal=lambda s: np.interp(s,bx,bv)
    else: raise ValueError(mode)
    full=fit(train,groups,lam)
    return lambda rows: cal(predict(full,groups,rows))

WF_FOLDS=[
 ('F1',lambda p:p['listed_at'] and p['listed_at']<='2023-12-31',lambda p:p['listed_at'] and '2024-01-01'<=p['listed_at']<='2024-12-31'),
 ('F2',lambda p:p['listed_at'] and p['listed_at']<='2024-12-31',lambda p:p['listed_at'] and '2025-01-11'<=p['listed_at']<='2025-01-13'),
 ('F3',lambda p:p['listed_at'] and p['listed_at']<='2025-01-13',lambda p:p['listed_at'] and p['listed_at']>='2025-01-23'),
]
def evaluate(groups,lam=0.01,cat_smooth=8,cal=None,placebo=True):
    out={}
    for uname,uset in UNIV.items():
        per=[]
        for r in BS['repetitions']:
            train=[by[s] for s in r['train'] if s in uset]; test=[by[s] for s in r['test'] if s in uset]
            if cal: s=fit_calibrated(train,groups,lam,cal)(test)
            else: s=predict(fit(train,groups,lam,cat_smooth=cat_smooth),groups,test)
            y=[has(p) for p in test]; per.append((auc(s,y),brier(s,y)))
        folds=[]; ps=[]; py=[]
        for name,trf,tef in WF_FOLDS:
            train=[p for p in P if trf(p) and p['slug'] in uset]; test=[p for p in P if tef(p) and p['slug'] in uset]
            if cal: s=fit_calibrated(train,groups,lam,cal)(test)
            else: s=predict(fit(train,groups,lam,cat_smooth=cat_smooth),groups,test)
            y=[has(p) for p in test]; folds.append({'name':name,'auc':auc(s,y),'brier':brier(s,y),'n':len(test),'nTrain':len(train)})
            ps.extend(np.asarray(s).tolist()); py.extend(y)
        out[uname]={'blindAUC':float(np.mean([a for a,_ in per])),'blindBrier':float(np.mean([b for _,b in per])),
                    'blindPerRep':[a for a,_ in per],'wfAUC':auc(ps,py),'wfBrier':brier(ps,py),'wfFolds':folds}
    if placebo:
        per=[]
        for r in BS['repetitions']:
            train=[by[s] for s in r['train'] if s in RANK614]; test=[by[s] for s in r['test'] if s in RANK614]
            y=[has(p) for p in train]; rng=mulberry32(20261210+r['rep'])
            for i in range(len(y)-1,0,-1):
                j=int(rng()*(i+1)); y[i],y[j]=y[j],y[i]
            # calibrated variants: placebo on uncalibrated core (calibration is monotone-ish, AUC same for platt/intercept)
            s=predict(fit(train,groups,lam,y=y,cat_smooth=cat_smooth),groups,test)
            yt=[has(p) for p in test]; per.append((auc(s,yt),brier(s,yt)))
        out['placebo']={'meanAUC':float(np.mean([a for a,_ in per])),'meanBrier':float(np.mean([b for _,b in per])),
                        'perRep':[a for a,_ in per]}
    return out

VARIANTS=[
 # name, groups, kwargs
 ('V0 baseline A2',[],{}),
 ('lam=0',[],{'lam':0.0}),('lam=0.001',[],{'lam':0.001}),('lam=0.003',[],{'lam':0.003}),
 ('lam=0.03',[],{'lam':0.03}),('lam=0.1',[],{'lam':0.1}),('lam=0.3',[],{'lam':0.3}),('lam=1',[],{'lam':1.0}),
 ('cat_smooth=2',[],{'cat_smooth':2}),('cat_smooth=20',[],{'cat_smooth':20}),('cat_smooth=50',[],{'cat_smooth':50}),
 ('+inter lt×age',['inter_lt_age'],{}),('+inter ch×age',['inter_ch_age'],{}),
 ('+inter lt×cr',['inter_lt_cr'],{}),('+inter lt×ch',['inter_lt_ch'],{}),
 ('+inter cr×age',['inter_cr_age'],{}),('+inter all5',['inter_all'],{}),
 ('+lt²',['lt2'],{}),('+ch nonlin',['ch_nonlin'],{}),('+ch buckets',['ch_buckets'],{}),
 ('+logage',['logage'],{}),('+age buckets',['age_buckets'],{}),('+missing flags',['missing_flags'],{}),
 ('+nchain',['nchain'],{}),('+chain_te mean/max/min',['chain_te'],{}),('+chain full',['chain_full'],{}),
 ('+cat_extra',['cat_extra'],{}),('+cat dummies top8',['cat_dummies'],{}),('+tvl pct',['tvl_pct'],{}),
 ('+era',['era'],{}),('+era_full cohort',['era_full'],{}),
 ('+name_shape',['name_shape'],{}),('+version_num',['version_num'],{}),('+clone_te',['clone_te'],{}),
 ('+kw8 (R0 ref)',['kw8'],{}),
 ('cal platt (OOF)',[],{'cal':'platt'}),('cal intercept (OOF)',[],{'cal':'intercept'}),
 ('cal isotonic (OOF)',[],{'cal':'isotonic'}),
 ('combo chain+era+cat',['chain_full','era_full','cat_extra'],{}),
 ('combo chain+era+inter',['chain_full','era_full','inter_all'],{}),
 ('combo all-nonname',['chain_full','era_full','cat_extra','inter_all','ch_nonlin','logage','missing_flags','tvl_pct'],{}),
 ('combo all+clone',['chain_full','era_full','cat_extra','inter_all','clone_te'],{}),
 ('combo all-nonname lam0.1',['chain_full','era_full','cat_extra','inter_all','ch_nonlin','logage','missing_flags','tvl_pct'],{'lam':0.1}),
 ('combo all-nonname lam0.3',['chain_full','era_full','cat_extra','inter_all','ch_nonlin','logage','missing_flags','tvl_pct'],{'lam':0.3}),
]
if __name__=='__main__':
    results={}
    for name,groups,kw in VARIANTS:
        r=evaluate(groups,**kw); results[name]={'groups':groups,'kw':kw,**r}
        a,b,pl=r['rank614'],r['all758'],r['placebo']
        print(f"{name:34s} blind {a['blindAUC']:.4f}/{a['blindBrier']:.4f}  WF {a['wfAUC']:.4f}/{a['wfBrier']:.4f} "
              f"(F1 {a['wfFolds'][0]['auc']:.4f} F3 {a['wfFolds'][2]['auc']:.4f})  placebo {pl['meanAUC']:.4f}  "
              f"all758 blind {b['blindAUC']:.4f} WF {b['wfAUC']:.4f}/{b['wfBrier']:.4f}",flush=True)
    json.dump(results,open('/home/hatch/workspace/makefun/token-radar-v6/work/rebuild-a2-coverfix-v3/work/model-exp/results.json','w'),indent=1)
    print('written results.json')
