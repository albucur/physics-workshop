ST=_T.get('STAT_TIMES',[])
for j,t0 in enumerate(ST):
  n=int(0.7*SR);tt=np.arange(n)/SR;fq=1760.0*(1+0.06*j)
  w=(np.sin(2*np.pi*fq*tt)+0.35*np.sin(2*np.pi*1.5*fq*tt))*np.exp(-tt/0.16)*np.clip(tt/0.003,0,1)*0.075
  i=int(t0*SR);m=min(n,N-i);fx[i:i+m]+=w[:m,None]
