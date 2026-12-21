const FORM={
 bot:f=>act('bot.run',{text:f.text,model:S.settings.model},r=>{shown[r.task.id]=0;taskF='all';if(location.hash!=='#bot')location.hash='bot';tick(r.task.id)}),
 content:f=>act('content.generate',f,()=>toast('已生成,带“AI 生成”标识')),
 site:f=>act('site.generate',f),
 inq:f=>act('inquiry.add',f,()=>toast('询盘已进入“询盘与客户”')),
 newinq:f=>act('inquiry.new',f,()=>{addInq=false;toast('已添加询盘')}),
 note:(f,form)=>act('inquiry.note',{id:form.dataset.id,text:f.text}),
 kb:f=>act('product.add',{name:f.name,pts:f.pts.split(/[,，、]/).map(x=>x.trim()).filter(Boolean),price:f.price})};
const ACT={
 go:id=>{if(id==='bot')taskF='wait';location.hash==='#'+id?render():(location.hash=id)},
 theme2:()=>{const e=document.documentElement,c=e.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');e.dataset.theme=c==='dark'?'light':'dark'},
 quick:(i,v)=>FORM.bot({text:v}),
 prof:(i,v)=>act('settings.set',{model:v}),
 tf:(i,v)=>{taskF=v;render()},
 task:(id,v)=>act('task.decide',{id,approve:v==='1'}),
 allok:()=>Promise.all(S.tasks.filter(t=>t.status==='awaiting').map(t=>api.call('task.decide',{id:t.id,approve:true}))).then(()=>act('state')),
 regen:id=>act('task.regen',{id},()=>toast('已重新生成')),
 copyres:id=>copy(resText(S.tasks.find(t=>t.id===id))),
 deltask:id=>act('task.delete',{id}),
 dedit:id=>{editing=id||null;render()},
 dsave:id=>act('draft.update',{id,patch:{body:$('#ed-'+id).value}},()=>{editing=null;toast('已保存')}),
 dcopy:id=>copy(S.drafts.find(d=>d.id===id).body),
 dregen:id=>act('draft.regen',{id},()=>toast('已换一版')),
 dok:id=>act('draft.update',{id,patch:{status:'confirmed'}}),
 ddel:id=>act('draft.delete',{id}),
 queue:id=>act('content.queue',{id,channels:[$('#ch-'+id).value]},()=>toast('已排入发布队列')),
 queueall:id=>act('content.queue',{id,channels:S.channels.filter(c=>c.region==='cn').map(c=>c.id)},()=>toast('已排入全部国内渠道')),
 dev:(i,v)=>{dev=v;render()},
 theme:(i,v)=>act('site.set',{theme:v}),
 pubsite:()=>act('site.publish'),
 unpub:()=>act('site.set',{published:false}),
 copylink:()=>copy('https://store.example.com/'+S.site.productId),
 pf:(i,v)=>{postF=v;render()},
 post:(id,v)=>act('post.decide',{id,approve:v==='1'}),
 pall:(i,v)=>act('post.bulk',{approve:v==='1'}),
 pclr:()=>act('post.clear'),
 cv:(i,v)=>{crmV=v;render()},
 addinq:()=>{addInq=!addInq;render()},
 pick:id=>{selI=id;crmV='list';render()},
 reply:id=>act('inquiry.reply',{id}),
 rl:(i,v)=>{rl=v;render()},
 copyrep:id=>copy(S.inquiries.find(x=>x.id===id).reply[rl]),
 sent:id=>act('inquiry.update',{id,patch:{stage:'已回复',next:'等待客户回复'}},()=>toast('演示:未真实发送')),
 nextstage:id=>{const i=S.inquiries.find(x=>x.id===id);return act('inquiry.update',{id,patch:{stage:FLOW[FLOW.indexOf(i.stage)+1]}})},
 lost:id=>act('inquiry.update',{id,patch:{stage:'已流失',next:'—'}}),
 met:(i,v)=>{met=v;render()},
 rng:(i,v)=>{rng=+v;render()},
 review:()=>act('report.review',{},()=>{tips=true}),
 copyrpt:()=>copy('近 '+rng+' 天'+(met==='visits'?'访问':'询盘')+'合计 '+S.report[met][rng].reduce((a,b)=>a+b,0)+'(示例数据)。建议:'+TIPS.map(t=>t[0]).join(';')),
 mk:(i,v)=>FORM.bot({text:v}),
 usep:id=>{pre=id;location.hash='content'},
 delp:id=>act('product.delete',{id}),
 conn:id=>act('channel.connect',{id}),
 ping:()=>toast('连接正常 · '+(80+Math.floor(Math.random()*220))+' ms(演示)'),
 uclr:()=>act('usage.clear'),
 reset:()=>{if(!askReset){askReset=true;render();setTimeout(()=>{askReset=false;render()},3000);return}askReset=false;act('state.reset',{},()=>toast('已重置'))}};
function tick(id){const t=S.tasks.find(x=>x.id===id);if(!t)return;setTimeout(()=>{shown[id]++;if(shown[id]>=t.steps.length)delete shown[id];render();if(shown[id]!==undefined)tick(id)},520)}
function render(){
 const r=(location.hash||'#home').slice(1);
 $('#app').innerHTML=r==='home'?V.home():`<div class="bench"><nav class="side">${MODS.map(([id,n,i])=>`<a href="#${id}" class="${id===r?'on':''}"><span>${i}</span>${n}${cnt[id]&&cnt[id]()?`<em class="nb">${cnt[id]()}</em>`:''}</a>`).join('')}</nav><main>${(V[r]||V.bot)()}</main></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;if(b.tagName==='A')e.preventDefault();const f=ACT[b.dataset.a];if(f)f(b.dataset.id,b.dataset.v)});
document.addEventListener('submit',e=>{const f=e.target.closest('form[data-f]');if(!f)return;e.preventDefault();FORM[f.dataset.f](Object.fromEntries(new FormData(f)),f)});
document.addEventListener('change',e=>{const s=e.target.closest('[data-c]');if(!s)return;const c=s.dataset.c,id=s.dataset.id;
 if(c==='stage')act('inquiry.update',{id,patch:{stage:s.value}});else if(c==='owner')act('inquiry.update',{id,patch:{owner:s.value}});else if(c==='when')act('post.update',{id,patch:{when:s.value}})});
addEventListener('hashchange',()=>{render();scrollTo(0,0)});
$('#brand').textContent=CONFIG.BRAND;render();
