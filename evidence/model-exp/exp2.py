from exp import evaluate
import json
V=[
 ('clone_loo',['clone_loo'],{}),
 ('clone_loo_s1',['clone_loo_s1'],{}),('clone_loo_s2',['clone_loo_s2'],{}),
 ('clone_loo_s8',['clone_loo_s8'],{}),('clone_loo_s20',['clone_loo_s20'],{}),
 ('stem_loo only',['stem_loo'],{}),('first_loo only',['first_loo'],{}),
 ('clone_loo lam0.001',['clone_loo'],{'lam':0.001}),
 ('clone_loo lam0.03',['clone_loo'],{'lam':0.03}),
 ('clone_loo lam0.1',['clone_loo'],{'lam':0.1}),
 ('clone_loo+cal platt',['clone_loo'],{'cal':'platt'}),
 ('clone_loo+era+missing',['clone_loo','era','missing_flags'],{}),
 ('clone_loo+kw8',['clone_loo','kw8'],{}),
 ('clone_loo+version_num',['clone_loo','version_num'],{}),
 ('cat_smooth=100',[],{'cat_smooth':100}),('cat_smooth=200',[],{'cat_smooth':200}),
 ('smooth50+lam0.001',[],{'cat_smooth':50,'lam':0.001}),
 ('smooth50+lam0',[],{'cat_smooth':50,'lam':0.0}),
 ('smooth50+era+missing',['era','missing_flags'],{'cat_smooth':50}),
 ('smooth50+clone_loo',['clone_loo'],{'cat_smooth':50}),
 ('smooth50+clone_loo+era+missing',['clone_loo','era','missing_flags'],{'cat_smooth':50}),
 ('smooth50+clone_loo+kw8',['clone_loo','kw8'],{'cat_smooth':50}),
 ('era+missing',['era','missing_flags'],{}),
 ('kw8+era+missing',['kw8','era','missing_flags'],{}),
 ('kw8+smooth50',['kw8'],{'cat_smooth':50}),
 ('kw8+lam0.001',['kw8'],{'lam':0.001}),
]
res={}
for name,g,kw in V:
    r=evaluate(g,**kw); res[name]={'groups':g,'kw':kw,**r}
    a,b,pl=r['rank614'],r['all758'],r['placebo']
    print(f"{name:38s} blind {a['blindAUC']:.4f}/{a['blindBrier']:.4f}  WF {a['wfAUC']:.4f}/{a['wfBrier']:.4f} "
          f"(F1 {a['wfFolds'][0]['auc']:.4f} F3 {a['wfFolds'][2]['auc']:.4f})  placebo {pl['meanAUC']:.4f}  "
          f"all758 blind {b['blindAUC']:.4f} WF {b['wfAUC']:.4f}/{b['wfBrier']:.4f}",flush=True)
json.dump(res,open('results2.json','w'),indent=1)
