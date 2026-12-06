"""Open every screen in a real phone-sized browser as owner and as staff, click through the main tabs and the bill editor,
   and fail on any JavaScript error. Needs: pip install playwright && playwright install chromium.
   python3 tests/browser_smoke.py"""
import json,os,sys,time
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','tools'))
from screenshots import seed,APP
from playwright.sync_api import sync_playwright
errs=[];ok=0
OWNER=['home','more','tasks','assign','assign?id=t1','bills','bill?id=b1','rates','staff','newemp','newemp?id=MK001','track','sites','boq','room?site=s1','mats','tools','dispatch','issuemat','approvals','reports','notifs','me','att','idcard']
EMP=['home','tasks','update','att','mats','tools','boq','room?site=s1','issuemat','me','notifs','idcard']
with sync_playwright() as p:
    b=p.chromium.launch()
    for who,sess,routes in (('owner','owner',OWNER),('staff','MK001',EMP)):
        ctx=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
        for r in routes:
            pg=ctx.new_page();pg.on('pageerror',lambda e,r=r,who=who:errs.append((who,r,str(e)[:140])))
            pg.add_init_script("localStorage.setItem('mk_ops_v1',%s)"%json.dumps(json.dumps(seed(sess))))
            pg.goto(APP+'#/'+r);pg.wait_for_timeout(250)
            n=pg.evaluate("document.querySelectorAll('.scr').length+':'+(document.querySelector('.body')?document.querySelector('.body').innerText.length:0)")
            if not n.startswith('1:') or n.endswith(':0'):errs.append((who,r,'blank screen '+n))
            else:ok+=1
            pg.close()
    # ---- interactive walk-through as owner
    ctx=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True);pg=ctx.new_page();pg.on('pageerror',lambda e:errs.append(('walk','',str(e)[:140])))
    pg.add_init_script("localStorage.setItem('mk_ops_v1',%s)"%json.dumps(json.dumps(seed('owner'))))
    pg.goto(APP+'#/home');pg.wait_for_timeout(300)
    def tab(label):pg.click(f'.nav button[aria-label="{label}"]');pg.wait_for_timeout(250)
    steps=[]
    for t,exp in (('Tasks','Tasks'),('Bills','Bills'),('Staff','Staff'),('More','More'),('Home','What do you want to do')):
        tab(t);txt=pg.inner_text('.scr').lower();steps.append((t,exp.lower() in txt))
    cur=pg.evaluate("document.querySelector('.nav button.on').getAttribute('aria-label')");steps.append(('Home tab highlighted',cur=='Home'))
    tab('Bills');pg.click('text=Mr. Pundol Sir');pg.wait_for_timeout(300)
    steps.append(('bill opens with labels','Client name' in pg.inner_text('.scr')))
    tot0=pg.inner_text('#topTot');qty=pg.locator('input[data-f="q"]').first;qty.fill('30');pg.wait_for_timeout(200)
    tot1=pg.inner_text('#topTot');steps.append(('typing a quantity updates the total (%s → %s)'%(tot0,tot1),tot0!=tot1))
    n0=pg.locator('.ihd').count();pg.click('button[data-a="togSec"][data-v="0"]');pg.wait_for_timeout(250);n1=pg.locator('.ihd').count();steps.append(('tapping a section header collapses it (%d open -> %d)'%(n0,n1),n1==n0-1));pg.click('button[data-a="togSec"][data-v="0"]');pg.wait_for_timeout(250);steps.append(('and opens it again',pg.locator('.ihd').count()==n0))
    pg.click('button[data-v="hdr"]');pg.wait_for_timeout(200);steps.append(('date/heading row expands','Heading on the bill' in pg.inner_text('.scr')))
    pg.click('button[data-a="delBill"]');pg.wait_for_timeout(250);steps.append(('delete asks first','Delete this bill?' in pg.inner_text('body')))
    pg.click('text=Cancel') if pg.locator('text=Cancel').count() else None
    for s_,ok_ in steps:print(('PASS ' if ok_ else 'FAIL ')+s_)
    errs+= [('walk',s_,'failed') for s_,ok_ in steps if not ok_]
    b.close()
print(f'\n{ok} screens opened without errors;',len(errs),'problems')
for e in errs:print('PROBLEM',e)
