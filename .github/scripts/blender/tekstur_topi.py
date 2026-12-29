import sys,os,numpy as np;from PIL import Image
for n in('topi','kupluk','peci','sorban'):
    Z=np.load(f'/tmp/bl/o/tx_{n}.npz');Image.fromarray(Z['n']).save(f'{sys.argv[1]}/n_t_{n}.webp',quality=82,method=6);a=Z['a'];Image.fromarray(np.dstack([a]*3)).save(f'{sys.argv[1]}/t_{n}.webp',quality=70,method=6);print(n,[os.path.getsize(f'{sys.argv[1]}/{p}t_{n}.webp')//1024 for p in('','n_')])
