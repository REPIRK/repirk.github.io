"""Prepare the field recordings and the original piano cue. See CREDITS.md."""
import numpy as np, subprocess as sp, sys
sr=32000
def decode(path,seconds):
 data=sp.check_output(['ffmpeg','-v','error','-i','../'+path,'-t',str(seconds),'-ac','2','-ar',str(sr),'-f','f32le','-'])
 return np.frombuffer(data,dtype='<f4').copy().reshape(-1,2)
def save(name,data,rms=.104):
 data*=min(.89/abs(data).max(),rms/np.std(data))
 sp.run(['ffmpeg','-y','-v','error','-f','f32le','-ac','2','-ar',str(sr),'-i','-','-b:a','144k','assets/'+name+'.mp3'],input=data.astype('<f4').tobytes(),check=True)
if '--chime-only' not in sys.argv:
 for name in ['birds','stream','wind','waves']:
  d=decode(name+'.ogg',34)
  n=2*sr
  x=np.linspace(0,1,n)[:,None]
  d[n:2*n]=d[n:2*n]*np.sqrt(x)+d[-n:]*np.sqrt(1-x)
  save(name,d[n:-n])
keys=[decode('C%d.wav'%i,10) for i in [3,4,5]]
def note(midi,dur):
 nearest=max(0,min(2,round((midi-48)/12)))
 src=keys[nearest]
 t=np.arange(int(sr*dur))/sr
 sample=t*sr*2**((midi-48-nearest*12)/12)
 a=np.stack([np.interp(sample,np.arange(len(channel)),channel,right=0) for channel in src.T],1)
 return a/max(1e-6,abs(a).max())*(np.minimum(1,t/.055)*np.minimum(1,(dur-t)/2)*np.exp(-.51*t))[:,None]
# The three pitches that open the last chapter, voiced in glassy piano harmonics.
cue=np.zeros((sr*7,2))
for start,key,amp in [(0,74,.42),(.72,81,.32),(2.02,76,.3)]:
 a=note(key,4)
 for step,volume in [(12,.16),(19,.059)]:
  a+=note(key+step,4)*volume
 # A short reversed tail softens the attack.
 a[:5100]+=.34*a[12000:17100][::-1]*np.linspace(0,1,5100)[:,None]
 i=int(sr*start)
 cue[i:i+len(a)]+=amp*a
rng=np.random.default_rng(18)
for c in range(2):
 ir=rng.normal(size=len(cue))*np.exp(-np.arange(len(cue))/(.83*sr))
 ir[:980]=0
 cue[:,c]+=np.fft.irfft(np.fft.rfft(cue[:,c])*np.fft.rfft(ir))/138
cue[-sr:]*=np.linspace(1,0,sr)[:,None]
save('chime',cue,.069)
if '--chime-only' in sys.argv:raise SystemExit
music=np.zeros((sr*36,2))
for start,key,amp in [(0,62,.47),(.89,69,.39),(2.56,64,.43),(5.4,50,.27),(6,57,.22),(8.48,65,.42),(9.22,64,.41),(11,57,.36),(14,46,.22),(14.1,62,.33),(16,69,.32),(18.25,72,.23),(20.25,65,.26),(23,48,.27),(24,55,.15),(25,62,.34),(26.86,60,.3),(28.94,57,.27)]:
 d=note(key,6)
 i=int(sr*start)
 music[i:i+len(d)]+=amp*d
rng=np.random.default_rng(28)
for channel in range(2):
 ir=rng.normal(size=len(music))*np.exp(-np.arange(len(music))/(.79*sr))
 ir[:870]=0
 music[:,channel]+=np.fft.irfft(np.fft.rfft(music[:,channel])*np.fft.rfft(ir))/155
save('memory',music)
save('reach',note(69,4)+np.roll(note(62,4),-350,axis=0)*.63)
