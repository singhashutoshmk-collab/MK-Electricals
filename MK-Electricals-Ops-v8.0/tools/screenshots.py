"""Take phone-sized screenshots of the real app (needs: pip install playwright && playwright install chromium).
   python3 tools/screenshots.py   -> screenshots/*.png"""
import json,sys,time
from playwright.sync_api import sync_playwright
import os
APP='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','app','assets','index.html'))
now=int(time.time()*1000);day=86400000
def seed(sess):
    return {"users":[{"id":"owner","name":"Mukesh","role":"owner","title":"Owner","pass":"owner123","mustChange":False,"joined":now-400*day},
      {"id":"MK001","name":"Ravi Sharma","role":"employee","title":"Electrician","pass":"demo123","siteId":"s1","joined":now-200*day,"phone":"9822535401"},
      {"id":"MK002","name":"Asha Kulkarni","role":"employee","title":"Foreman","pass":"demo123","siteId":"s1","joined":now-100*day}],
     "sites":[{"id":"s1","name":"Pundol Residence","address":"Dhole Patil Road, Pune","lat":18.53,"lng":73.87,"radius":150,"supervisor":""},{"id":"s2","name":"Kothrud Flat 4B","address":"Kothrud, Pune","lat":18.50,"lng":73.81,"radius":100}],
     "att":[{"id":"a1","uid":"MK001","siteId":"s1","in":now-3*3600000,"out":None,"far":False,"ver":True},{"id":"a2","uid":"MK002","siteId":"s1","in":now-5*3600000,"out":None,"far":False,"ver":True}],
     "tasks":[{"id":"t1","title":"Fix main panel","uid":"MK001","siteId":"s1","priority":"high","due":"2026-12-01 10:00","details":"bring tester","status":"progress","ts":now-day},{"id":"t2","title":"Run CAT6 to media room","uid":"MK002","siteId":"s1","priority":"medium","due":"2026-12-03","details":"","status":"pending","ts":now-2*day},{"id":"t3","title":"Fit chandelier in dining","uid":"MK001","siteId":"s1","priority":"low","due":"","details":"","status":"done","ts":now-5*day}],
     "mats":[],"tools":[{"id":"tl1","type":"Drill machine","tag":"D-11","uid":"MK001","siteId":"s1","ts":now-day}],
     "surveys":[{"id":"sv1","siteId":"s1","room":"LIVING","c":{"light":23,"fan":1,"sw":5,"sock":8,"ac":2},"x":[{"n":"1SQMM LIGHTING RUNNING","q":720,"u":"Rft"}],"ts":1,"by":"owner"},{"id":"sv2","siteId":"s1","room":"KITCHEN","c":{"light":12,"fan":2},"ts":2,"by":"owner"}],
     "disp":[],"appr":[{"id":"ap1","type":"Tasks","uid":"MK001","siteId":"s1","item":"Fit chandelier in dining","ts":now,"status":"pending","ref":"t3"}],"notifs":[],"pos":{},
     "bills":[{"id":"b1","siteId":"s1","client":"Mr. Pundol Sir,","addr":"Dhole Patil Road, Pune","date":"03-08-2026","title":"Estimation for electrical wiring","sub":"","gstPct":18,"gstBase":200000,"adv":600000,"ts":now,"secs":[{"n":"LIVING","it":[{"n":"LIGHT POINT","q":23,"u":"Nos","r":780},{"n":"FAN POINT","q":1,"u":"Nos","r":1000},{"n":"1SQMM LIGHTING RUNNING","q":720,"u":"Rft","r":33}]},{"n":"KITCHEN & UTILITY","it":[{"n":"LIGHT POINT","q":12,"u":"Nos","r":780}]}]}],
     "rates":[],"cfg":[],"sess":sess,"seq":3}
OUT=os.environ.get('SHOT_DIR','screenshots')
def shoot(shots,prefix,w=390,h=844):
    os.makedirs(OUT,exist_ok=True)
    with sync_playwright() as p:
        b=p.chromium.launch();ctx=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,is_mobile=True,has_touch=True)
        for name,sess,hsh in shots:
            pg=ctx.new_page();pg.add_init_script("localStorage.setItem('mk_ops_v1',%s)"%json.dumps(json.dumps(seed(sess))))
            pg.goto(APP+'#/'+hsh);pg.wait_for_timeout(500)
            full=pg.evaluate("document.querySelector('.body')?document.querySelector('.body').scrollHeight:document.body.scrollHeight")
            pg.screenshot(path=f'{OUT}/{prefix}_{name}.png');print(name,'content height',full);pg.close()
        b.close()
if __name__=='__main__':
    shoot([('owner_home','owner','home'),('more','owner','more'),('tasks','owner','tasks'),('staff','owner','staff'),('boq','owner','boq'),('bill','owner','bill?id=b1'),('emp_home','MK001','home')],'screen')
