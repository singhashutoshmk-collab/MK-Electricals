#!/usr/bin/env python3
"""Pack the ../app folder into a signed APK (v1 signature, what this app's targetSdk 29 needs).

  python3 tools/build_apk.py --out MK-Electricals-Ops.apk --keystore /path/to/mk-new-release.p12

The keystore password is read from the MK_KS_PASS environment variable, or asked for.
Needs: Python 3 and `pip install cryptography`."""
import argparse,base64,getpass,hashlib,os,struct,sys,zipfile
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.serialization import Encoding,pkcs12,pkcs7
ap=argparse.ArgumentParser();ap.add_argument('--src',default=os.path.join(os.path.dirname(__file__),'..','app'));ap.add_argument('--out',required=True);ap.add_argument('--keystore',required=True)
a=ap.parse_args();pw=os.environ.get('MK_KS_PASS') or getpass.getpass('Keystore password: ')
key,cert,_=pkcs12.load_key_and_certificates(open(a.keystore,'rb').read(),pw.encode())
names=sorted(os.path.relpath(os.path.join(r,f),a.src).replace(os.sep,'/') for r,_,fs in os.walk(a.src) for f in fs if not f.startswith('.'))
names=[n for n in names if not n.startswith('META-INF/')]
files={n:open(os.path.join(a.src,n),'rb').read() for n in names}
def wrap(line):                      # jar manifest lines are limited to 72 bytes
    b=line.encode();o=[];first=True
    while len(b)>(70 if first else 69):
        k=70 if first else 69;o.append(b[:k]);b=b[k:];first=False
    o.append(b);return b'\r\n '.join(o)+b'\r\n'
b64=lambda x:base64.b64encode(x).decode()
mf=b'Manifest-Version: 1.0\r\nCreated-By: 1.0 (Android)\r\n\r\n';sec={}
for n in names:
    sec[n]=wrap('Name: '+n)+wrap('SHA-256-Digest: '+b64(hashlib.sha256(files[n]).digest()))+b'\r\n';mf+=sec[n]
sf=b'Signature-Version: 1.0\r\nCreated-By: 1.0 (Android)\r\n'+wrap('SHA-256-Digest-Manifest: '+b64(hashlib.sha256(mf).digest()))+b'\r\n'
for n in names:sf+=wrap('Name: '+n)+wrap('SHA-256-Digest: '+b64(hashlib.sha256(sec[n]).digest()))+b'\r\n'
rsa=pkcs7.PKCS7SignatureBuilder().set_data(sf).add_signer(cert,key,hashes.SHA256()).sign(Encoding.DER,[pkcs7.PKCS7Options.DetachedSignature,pkcs7.PKCS7Options.Binary,pkcs7.PKCS7Options.NoCapabilities])
f=open(a.out,'wb');zo=zipfile.ZipFile(f,'w')
def add(n,data,stored=False):
    zi=zipfile.ZipInfo(n,date_time=(2026,11,21,12,0,0));zi.external_attr=0o644<<16
    if stored:                       # resources.arsc must be uncompressed and 4-byte aligned
        zi.compress_type=0;pad=(-(f.tell()+30+len(n.encode())))%4
        if pad:k=pad if pad>=4 else pad+4;zi.extra=struct.pack('<HH',0xD935,k-4)+b'\0'*(k-4)
    else:zi.compress_type=8
    zo.writestr(zi,data)
add('META-INF/MANIFEST.MF',mf);add('META-INF/MK.SF',sf);add('META-INF/MK.RSA',rsa)
for n in names:add(n,files[n],n=='resources.arsc')
zo.close();f.close();print('built',a.out,len(names),'files')
