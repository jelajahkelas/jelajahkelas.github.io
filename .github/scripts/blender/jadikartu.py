# hasil Blender -> kartu game (webp), semua 480x362
from PIL import Image,ImageEnhance,ImageFilter
import glob,os
R='/home/claude/jelajahkelas.github.io/games/'
for f in glob.glob('/tmp/w/kartu/f_*.png'):
    g=os.path.basename(f)[2:-4];im=Image.open(f).convert('RGB')
    luar=g in('katak','ular','pancing','lompat','lari','tembak','basket','balap','adv','pulang')
    im=ImageEnhance.Contrast(ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(1.14 if luar else 1.06)).enhance(1.12 if luar else 1.06)).enhance(1.04)
    im.resize((480,362),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1,45,2)).save(R+g+'.webp',quality=88,method=6)
