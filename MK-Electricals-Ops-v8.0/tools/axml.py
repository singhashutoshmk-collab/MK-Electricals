import struct,sys
def parse(path):
    d=bytearray(open(path,'rb').read())
    # string pool
    assert struct.unpack_from('<H',d,0)[0]==3
    off=8
    t,hs,sz=struct.unpack_from('<HHI',d,off)
    assert t==0x1
    sc,stc,flags,ss,sty=struct.unpack_from('<IIIII',d,off+8)
    utf8=flags&0x100
    offs=struct.unpack_from('<%dI'%sc,d,off+28)
    strs=[]
    for o in offs:
        p=off+ss+o
        if utf8:
            l=d[p]; p+=1
            if l&0x80: l=((l&0x7f)<<8)|d[p]; p+=1
            l2=d[p]; p+=1
            if l2&0x80: l2=((l2&0x7f)<<8)|d[p]; p+=1
            strs.append(bytes(d[p:p+l2]).decode('utf8','replace'))
        else:
            l=struct.unpack_from('<H',d,p)[0]; strs.append(bytes(d[p+2:p+2+l*2]).decode('utf16','replace'))
    off+=sz
    attrs=[]
    while off<len(d):
        t,hs,sz=struct.unpack_from('<HHI',d,off)
        if t==0x102:
            ac=struct.unpack_from('<H',d,off+28)[0]
            ab=off+16+struct.unpack_from('<H',d,off+24)[0]
            name=strs[struct.unpack_from('<i',d,off+20)[0]]
            for i in range(ac):
                a=ab+i*20
                ns,nm,raw,sz2,r0,dt,data=struct.unpack_from('<iiiHBBI',d,a)
                attrs.append((name,strs[nm],dt,data,a, strs[raw] if raw>=0 else None, strs[data] if dt==3 else None))
        off+=sz
    return d,attrs
if __name__=='__main__':
    d,at=parse(sys.argv[1])
    for x in at:
        if x[0] in('manifest','uses-sdk','application'): print(x[0],x[1],'type',hex(x[2]),'data',x[3],x[6])
