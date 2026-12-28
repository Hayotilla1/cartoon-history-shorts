import sys,glob,math
from PIL import Image,ImageDraw
d,o,cols,w=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
fs=sorted(glob.glob(d+'/*.jpg'));h=w*16//9
S=Image.new('RGB',(cols*w,math.ceil(len(fs)/cols)*h))
for i,f in enumerate(fs):
    im=Image.open(f).resize((w,h));ImageDraw.Draw(im).text((6,6),f[-8:-4],fill='white',stroke_width=2,stroke_fill='black');S.paste(im,(i%cols*w,i//cols*h))
S.save(o,quality=88)
