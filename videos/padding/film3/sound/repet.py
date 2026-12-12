import soundfile as sf, numpy as np
from scipy.signal import stft, istft
sr=44100; S={n:sf.read(f'sep/htdemucs/ref/{n}.wav')[0] for n in ['drums','other','bass']}
mix=S['drums']+S['other']+S['bass']           # everything except the voice
N=2048; H=512
f,t,Z=stft(mix.T,sr,nperseg=N,noverlap=N-H)    # (2, F, T)
V=np.abs(Z).mean(0); T=V.shape[1]
# REPET-SIM: for each frame, the median of its most similar frames (the repeating music) is the background
Vn=V/ (np.linalg.norm(V,axis=0,keepdims=True)+1e-9); Sim=Vn.T@Vn
k=20; mind=int(.25*sr/H)
W=np.zeros_like(V)
for j in range(T):
    s=Sim[j].copy(); s[max(0,j-mind):j+mind]=-1; idx=np.argsort(s)[-k:]
    W[:,j]=np.median(V[:,idx],axis=1)
W=np.minimum(W,V)
M=(V-W)/(V+1e-9); M=np.clip(M,0,1)**1.5          # foreground soft mask
_,fg=istft(Z*M[None],sr,nperseg=N,noverlap=N-H)
fg=fg.T[:len(mix)]; sf.write('fg.wav',fg,sr,subtype='FLOAT'); print('ok',fg.shape)
