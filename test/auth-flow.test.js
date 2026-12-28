import test from 'node:test';
import assert from 'node:assert/strict';
import { accountMayExist, callbackPresent, canonicalRedirect, consumeCallback, returnKey, safeReturnPath, saveReturn, validAuthorizeUrl, validRedirect } from '../public/auth-flow.js';
import { ipsAccountDestination } from '../public/product-links.js';
const config={supabaseUrl:'https://fixture.supabase.co',supabaseKey:'sb_publishable_fixture',authRedirect:canonicalRedirect};
const memory=()=>{const map=new Map;return { getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k) }};
test('only same-origin canonical or explicitly configured loopback callbacks are accepted',()=>{
 assert.equal(validRedirect(config,new URL(canonicalRedirect)),true);
 assert.equal(validRedirect(config,new URL('https://sezac.sezarlabs.com/other/')),false);
 assert.equal(validRedirect(config,new URL('https://ips.sezarlabs.com/IormughanloPS/')),false);
 assert.equal(validRedirect({...config,authRedirect:'https://sezac.sezarlabs.com/public/?next=x'},new URL(canonicalRedirect)),false);
 assert.equal(validRedirect({...config,authRedirect:'http://127.0.0.1:4188/'},new URL('http://127.0.0.1:4188/')),true);
 assert.equal(validRedirect({...config,authRedirect:'http://example.com/'},new URL('http://example.com/')),false);
 assert.equal(ipsAccountDestination,'https://ips.sezarlabs.com/IormughanloPS/#/account');
});
test('return route supports only actual local views and safe identifiers',()=>{
 for(const p of ['#/panel','#/','#/universities/u_001','#/quiz/linear-equations','#/lessons','#/dictionary'])assert.equal(safeReturnPath(p),p);
 for(const p of ['https://evil.example','//evil.example','#//evil.example','#/universities/../../panel','#/foo','#/quiz/a?token=bad','#/quiz/%2f','#/quiz/a#x',null])assert.equal(safeReturnPath(p),'#/panel');
});
test('one-use PKCE code callback scrubs secrets and returns to valid same-site route',()=>{
 const s=memory(); saveReturn(s,'#/universities/u_001',100);
 const result=consumeCallback(canonicalRedirect+'?code=synthetic-code&state=foo&keep=yes',s,config,200);
 assert.equal(result.failed,false);assert.equal(result.code,'synthetic-code');
 assert.equal(result.clean.href,canonicalRedirect+'?keep=yes#/universities/u_001');assert.equal(s.getItem(returnKey),null);
 assert.equal(consumeCallback(canonicalRedirect+'?code=replay',s,config,200).failed,true);
});
test('missing timestamp, stale marker, forged foreign route, duplicate code and cancellation fail closed',()=>{
 for(const suffix of ['?code=a&code=b','?code=actual&error=access_denied&error_description=do-not-render','#access_token=raw&refresh_token=secret','?error=access_denied&error_uri=x','?provider_token=bad']){
  const s=memory();saveReturn(s,'#/quiz/a',100);let result=consumeCallback(canonicalRedirect+suffix,s,config,200);
  assert.equal(result.failed,true);assert.equal(result.code,null);assert.equal(result.clean.href,canonicalRedirect+'#/panel');assert.equal(s.getItem(returnKey),null);
 }
 const s=memory();saveReturn(s,'#/panel',100);assert.equal(consumeCallback(canonicalRedirect+'?code=x',s,config,100+900001).failed,true);
 assert.equal(consumeCallback(canonicalRedirect+'?code=x',memory(),config,100).failed,true);
 const t=memory();saveReturn(t,'https://attacker.invalid/',100);assert.equal(consumeCallback(canonicalRedirect+'?code=x',t,config,200).clean.hash,'#/panel');
 assert.equal(callbackPresent(canonicalRedirect+'#/panel'),false);
});
test('OAuth navigation cannot leave the configured provider entrypoint or weaken PKCE',()=>{
 const u=new URL(config.supabaseUrl+'/auth/v1/authorize');
 for(const [key,value] of Object.entries({provider:'google',redirect_to:canonicalRedirect,code_challenge:'mock-hash',code_challenge_method:'s256'}))u.searchParams.set(key,value);
 assert.equal(validAuthorizeUrl(u.href,config),true);
 for(const [k,v] of [['provider','github'],['redirect_to','https://ips.sezarlabs.com/'],['code_challenge',''],['code_challenge_method','plain']]){
  const x=new URL(u);x.searchParams.set(k,v);assert.equal(validAuthorizeUrl(x.href,config),false);
 }
 const x=new URL(u);x.hostname='attacker.invalid';assert.equal(validAuthorizeUrl(x.href,config),false);
 x.hostname='fixture.supabase.co';x.pathname='/other';assert.equal(validAuthorizeUrl(x.href,config),false);
 assert.equal(accountMayExist(config,{getItem:key=>key==='sb-fixture-auth-token'?'present':null}),true);
 assert.equal(accountMayExist(config,{getItem:()=>null}),false);
});
