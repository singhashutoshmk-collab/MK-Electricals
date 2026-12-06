#!/usr/bin/env python3
"""Change versionCode / versionName inside app/AndroidManifest.xml (a compiled, binary manifest).

  python3 tools/set_version.py --code 8 --name 2.6

versionName must have the SAME LENGTH as the current one (e.g. 2.5 -> 2.6, not 2.5 -> 2.10)
because the binary file is patched in place. Android only installs a build as an update when
versionCode is higher than the installed one - always raise it."""
import argparse,os,struct,sys
sys.path.insert(0,os.path.dirname(__file__))
from axml import parse
ap=argparse.ArgumentParser();ap.add_argument('--src',default=os.path.join(os.path.dirname(__file__),'..','app'));ap.add_argument('--code',type=int,required=True);ap.add_argument('--name',required=True);a=ap.parse_args()
p=os.path.join(a.src,'AndroidManifest.xml');d,at=parse(p)
vc=[x for x in at if x[1]=='versionCode'][0];vn=[x for x in at if x[1]=='versionName'][0];cur=vn[6]
if len(cur)!=len(a.name):sys.exit(f'versionName must be {len(cur)} characters like "{cur}"')
struct.pack_into('<I',d,vc[4]+16,a.code)
o=cur.encode('utf-16-le');n=a.name.encode('utf-16-le');assert d.count(o)==1;i=d.index(o);d[i:i+len(o)]=n
open(p,'wb').write(d);_,at=parse(p);print('now:',[(x[1],x[3] if x[2]!=3 else x[6]) for x in at if x[1] in('versionCode','versionName')])
