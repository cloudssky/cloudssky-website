import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
// history.pushState does not update CSS :target; selection must have one visual owner.
const css=fs.readFileSync('assets/site.css','utf8');
assert.ok(!/\.managed-card[^{}]*:target/.test(css),'stale CSS :target can highlight a second service card');
assert.ok(css.includes('.managed-card.is-managed-target{'),'selected card styling missing');
const source=fs.readFileSync('assets/site.js','utf8');
const start=source.indexOf('// Keep the fragment, selected service card');
const end=source.indexOf('const openNavSelector=',start);
assert.ok(start>=0&&end>start,'managed navigation block missing');
const ids=['managed-kubernetes','managed-sovereign-cloud','security-resilience','observability-sre','applications-integration','ai-infrastructure'];
for(const lang of ['de','en']){
 const pathname='/'+lang+'/managed-services/';
 const location={origin:'https://cloudssky.com',pathname,hash:'',href:'https://cloudssky.com'+pathname};
 const handlers={},windowHandlers={};
 const cards=ids.map(id=>({id,selected:false,scrolls:0,focused:false,classList:{toggle(name,value){cards.find(c=>c.id===id).selected=value}},scrollIntoView(){this.scrolls++},focus(){this.focused=true}}));
 const links=Array.from({length:3},()=>['',...ids.slice(1).map(id=>'#'+id)].map(hash=>({href:location.origin+pathname+hash,current:null,setAttribute(name,value){this.current=value},removeAttribute(){this.current=null}}))).flat();
 const menus=[{open:true}];
 const document={querySelectorAll(sel){return sel.includes('[open]')?menus:links},getElementById(id){return cards.find(c=>c.id===id)},addEventListener(name,fn){handlers[name]=fn}};
 const window={location,history:{pushState(a,b,target){const u=new URL(target,location.href);location.hash=u.hash;location.href=u.href}},matchMedia(){return {matches:true}},addEventListener(name,fn){windowHandlers[name]=fn},scrollTo(){this.scrolledTop=true}};
 vm.runInNewContext(source.slice(start,end),{page:'managed-services',managedServiceIds:ids,window,document,URL});
 function click(link){menus[0].open=true;handlers.click({target:{closest(){return link}},button:0,preventDefault(){}})}
 assert.equal(links.filter(l=>l.current==='page').length,3);
 for(const id of ids.slice(1)){
  const link=links.find(l=>l.href.endsWith('#'+id));click(link);
  assert.equal(location.hash,'#'+id);
  assert.deepEqual(cards.filter(c=>c.selected).map(c=>c.id),[id]);
  assert.equal(links.filter(l=>l.current==='location').length,3);
  assert.ok(links.filter(l=>l.current==='location').every(l=>l.href.endsWith('#'+id)));
  assert.equal(links.filter(l=>l.current==='page').length,0);
  assert.ok(cards.find(c=>c.id===id).scrolls>0);
  assert.ok(cards.find(c=>c.id===id).focused);
  assert.equal(menus[0].open,false);
  const previous=cards.find(c=>c.id===id).scrolls;click(link);
  assert.ok(cards.find(c=>c.id===id).scrolls>previous,'repeat click must scroll again');
 }
 location.hash='#security-resilience';windowHandlers.hashchange();
 assert.deepEqual(cards.filter(c=>c.selected).map(c=>c.id),['security-resilience']);
 click(links[0]);assert.equal(location.hash,'');assert.equal(cards.filter(c=>c.selected).length,0);assert.ok(window.scrolledTop);
}
console.log('Managed navigation behavior passed for DE and EN (DOM harness).');
