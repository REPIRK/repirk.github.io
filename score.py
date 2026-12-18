"""Render seamless, stereo spectral ambience. Only NumPy and FFmpeg are needed."""
import numpy as np, subprocess
rng=np.random.default_rng(810)
sr=32000
def render(name,seconds):
 n=sr*seconds
 t=np.arange(n)/sr
 f=np.fft.rfftfreq(n,1/sr)
 def cloud(center,width):
  spectrum=np.exp(-.5*((f-center)/width)**2)
  spectrum[f<35]=0
  a=np.fft.irfft(spectrum*np.exp(2j*np.pi*rng.random(len(f))))
  return a/(np.std(a)+1e-10)
 def breath(phase,cycles):
  return (.5+.5*np.cos(phase+cycles*t*(np.pi*2/seconds)))**2
 audio=[]
 for ear in range(2):
  a=np.zeros(n)
  if name in ('night','embers'):
   # Pitched bands of drifting partials share a root, with slow harmonic changes.
   for k,(freq,amp,phase,cycle) in enumerate([(73.416,.55,.1,2),(110,.27,2,3),(146.83,.31,1.2,1),(220,.14,-1,2),(293.66,.16,3,2),(329.63,.085,-2,1),(440,.05,.8,3),(554.36,.085,2,1),(659.25,.04,1,2)]):
    if name=='night' and k==7:freq=523.25
    if name=='embers' and k<2:amp*=.33
    env=breath(phase+ear*.12,cycle)
    for partial,g in [(1,1),(2,.18),(3.003,.061),(5.01,.016)]:
     a+=cloud(partial*freq,partial*freq*.006+.54)*amp*g*(.07+.93*env)
   a+=.036*cloud(250,175)+.014*cloud(1100,650)*breath(0,4)
  elif name=='tide':
   for k,(freq,width,g) in enumerate([(90,54,.49),(260,160,.29),(600,344,.19),(1610,800,.126),(4700,2300,.074),(8800,2700,.026)]):
    swell=.14+.62*breath(k*.28+ear*.16,4)+.44*breath(1.2+k*.14,3)
    a+=g*cloud(freq,width)*swell*(.86+.14*breath(k,17))
  else:
   for k in range(7):
    offset=(0 if k==0 else rng.uniform(.001,.017))
    u=np.maximum(0,t-offset)
    freq=[493.88,740,986,1374,1733,2404,3002][k]*(1+.002*ear)
    a+=np.sin(2*np.pi*freq*(u-.00017*(1-np.exp(-18*u))))*np.exp(-u*(4+k*1.7))*(1-np.exp(-39*u))/(k+2)
   a+=cloud(1740,1110)*np.exp(-8*t)*(1-np.exp(-33*t))*.048
   ir=rng.normal(size=n)*np.exp(-t*1.96)*(1-np.exp(-t*17))
   a+=np.fft.irfft(np.fft.rfft(a)*np.fft.rfft(ir))/68
   a*=np.minimum(1,t*250)*np.minimum(1,(seconds-t)*2)
  audio.append(a)
 out=np.stack(audio,axis=1)
 out*=.77/np.max(np.abs(out))
 subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ac','2','-ar',str(sr),'-i','-','-b:a','144k','assets/'+name+'.mp3'],input=out.astype('<f4').tobytes(),check=True)
import sys
for name,seconds in [('drop',5),('tide',29),('night',37),('embers',23)]:
 if len(sys.argv)==1 or name in sys.argv:render(name,seconds)
