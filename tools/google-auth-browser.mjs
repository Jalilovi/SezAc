/* Real Chromium + the pinned, vendored Supabase SDK. All auth and data responses below are
   synthetic fixture traffic; no Google or production Supabase endpoint is contacted. */
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const require=createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const port=Number(process.env.AUTH_TEST_PORT||4188);
const base='http://127.0.0.1:'+port+'/';
const project='https://fixture.supabase.co';
const key='sb_publishable_fixture_only';
const env={...process.env,PORT:String(port),SUPABASE_URL:project,SUPABASE_PUBLISHABLE_KEY:key};
const server=spawn(process.execPath,['server.mjs'],{cwd:process.cwd(),env,stdio:['ignore','pipe','pipe']});
let b,checks=0;
const check=(condition,label)=>{assert.ok(condition,label);checks++;};
const u={id:'00000000-0000-4000-8000-000000000001',aud:'authenticated',role:'authenticated',email:'student-a@example.invalid',app_metadata:{provider:'google',providers:['google']},user_metadata:{},created_at:'2026-01-01T00:00:00Z',is_anonymous:false};
const now=Math.floor(Date.now()/1000);
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const token=b64({alg:'HS256',typ:'JWT'})+'.'+b64({sub:u.id,aud:'authenticated',iat:now,exp:now+3600})+'.'+Buffer.from('fixture').toString('base64url');
const session={access_token:token,token_type:'bearer',expires_in:3600,expires_at:now+3600,refresh_token:'mock-refresh-not-real',user:u};
const cors={'access-control-allow-origin':'*','access-control-allow-methods':'GET,POST,DELETE,OPTIONS','access-control-allow-headers':'*'};
const json=(r,data,status=200)=>r.fulfill({status,contentType:'application/json',headers:cors,body:JSON.stringify(data)});
const evidence=process.env.AUTH_EVIDENCE_DIR||'tools/auth-evidence';
await mkdir(evidence,{recursive:true});
try {
 await Promise.race([once(server.stdout,'data'),new Promise((_,rej)=>setTimeout(()=>rej(Error('server start timed out')),5000))]);
 b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/tmp/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 for (const width of [320,390,1366]) for(const lang of ['az','ka']){
  const ctx=await b.newContext({viewport:{width,height:850},reducedMotion:'reduce'});let requests=[],unexpected=[],mode='success';
  await ctx.route('**/*',async r=>{
   const req=r.request(),url=new URL(req.url());
   if(url.origin===new URL(base).origin) return r.continue();
   if(url.origin!==project) { unexpected.push(url.origin);return r.abort(); }
   requests.push({method:req.method(),path:url.pathname,search:url.search,post:req.method()==='POST'?req.postDataJSON():null});
   if(req.method()==='OPTIONS')return r.fulfill({status:204,headers:cors});
   if(url.pathname==='/auth/v1/authorize'){
    check(url.searchParams.get('provider')==='google','Google provider');
    check(url.searchParams.get('redirect_to')===base,'exact loopback redirect');
    check(url.searchParams.get('code_challenge_method')?.toLowerCase()==='s256' && Boolean(url.searchParams.get('code_challenge')),'PKCE challenge');
    return r.fulfill({status:302,headers:{location:base+(mode==='cancel'?'?error=access_denied&error_description=fixture-private':'?code=synthetic-code')}});
   }
   if(url.pathname==='/auth/v1/token'){
    check(url.searchParams.get('grant_type')==='pkce','PKCE exchange grant');
    check(req.postDataJSON()?.auth_code==='synthetic-code' && !!req.postDataJSON()?.code_verifier,'code verified using SDK verifier');
    return json(r,session);
   }
   if(url.pathname==='/auth/v1/user')return json(r,u);
   if(url.pathname==='/auth/v1/logout')return r.fulfill({status:204,headers:cors});
   if(url.pathname==='/rest/v1/quiz_attempts'){check(url.searchParams.get('user_id')==='eq.'+u.id,'attempt query owner');return json(r,[]);}
   if(url.pathname==='/rest/v1/saved_programs'){check(url.searchParams.get('user_id')==='eq.'+u.id,'bookmark query owner');return json(r,[]);}
   unexpected.push(url.pathname);return json(r,{error:'unexpected fixture request'},404);
  });
  const p=await ctx.newPage(), errors=[];let vendorLoads=0;
  p.on('pageerror',e=>errors.push(String(e)));
  p.on('request',q=>{if(q.url().includes('/vendor/supabase-'))vendorLoads++});
  await p.goto(base+'#/lessons');
  await p.locator('[data-language="'+lang+'"]').click();
  check(vendorLoads===0 && requests.length===0,'guest browsing does not request SDK or auth');
  await p.goto(base+'#/panel');
  await p.locator('[data-action=sign-in]').waitFor({state:'visible'});
  await p.waitForFunction(()=>!document.querySelector('[data-action=sign-in]').disabled);
  check(await p.locator('[data-action=sign-in]').isVisible(),'Google CTA visible');
  check(await p.locator('a[href="https://ips.sezarlabs.com/IormughanloPS/#/account"]').count()===1,'canonical IPS account link');
  check(await p.locator('.account-card a[href="#/lessons"]').count()===1,'guest link retained');
  check(await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth),'login no overflow');
  check(await p.locator('.account-google').evaluate(e=>e.getBoundingClientRect().height>=44),'login touch target');
  if(width===390 || width===1366)await p.screenshot({path:evidence+'/'+width+'-'+lang+'-login.png'});
  mode='cancel';await p.locator('[data-action=sign-in]').click();
  await p.waitForFunction(()=>document.querySelector('.account-card .notice.error') && !document.querySelector('[data-action=sign-in]').disabled);
  check(new URL(p.url()).search==='' && p.url().endsWith('#/panel'),'cancel callback cleaned');
  check(!(await p.locator('body').innerText()).includes('fixture-private'),'do not echo provider error');
  check(await p.evaluate(()=>sessionStorage.getItem('sezac-oauth-return-v1'))===null,'cancel consumes return marker');
  if(width===390)await p.screenshot({path:evidence+'/'+width+'-'+lang+'-cancel.png'});
  mode='success';await p.locator('[data-action=sign-in]').click();
  await p.getByText('student-a@example.invalid',{exact:true}).waitFor({state:'visible',timeout:15000});
  await p.locator('.panel-grid').waitFor({state:'visible'});
  check(requests.some(q=>q.path==='/auth/v1/user'),'server verified session before data');
  check(new URL(p.url()).search==='' && p.url().endsWith('#/panel'),'success URL sanitized');
  check(await p.evaluate(()=>sessionStorage.getItem('sezac-oauth-return-v1'))===null,'pending consumed');
  check(await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth),'account no overflow');
  if(width===390 || width===1366)await p.screenshot({path:evidence+'/'+width+'-'+lang+'-account.png'});
  await p.reload();await p.getByText('student-a@example.invalid',{exact:true}).waitFor({state:'visible',timeout:15000});
  check(await p.locator('.panel-grid').isVisible()||await p.locator('.panel-bar').isVisible(),'same-origin reload restores verified account');
  await p.locator('[data-action=sign-out]').click();
  await p.locator('[data-action=sign-in]').waitFor({state:'visible'});
  check(!(await p.locator('body').innerText()).includes(u.email),'local logout removes account data');
  check(requests.some(q=>q.path==='/auth/v1/logout'&&q.search.includes('scope=local')),'local-only signout');
  check(errors.length===0,'no page errors '+errors.join(';'));
  check(unexpected.length===0,'no real external request '+unexpected.join(';'));
  console.log('PASS',width,lang,requests.map(q=>q.path).join(','));
  await ctx.close();
 }
 console.log(checks+' browser assertions passed; 6 viewports/languages with live JS SDK and fully synthetic OAuth/data network only.');
}finally{if(b)await b.close();server.kill();}
