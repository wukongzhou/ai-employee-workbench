/* ---- 演示后端:每个函数对应一个接口 ---- */
const MOCK={
 state:()=>S,
 'settings.set':p=>{Object.assign(S.settings,p);return{ok:1}},
 'product.add':p=>{S.products.push({id:uid(),name:p.name,en:p.name,pts:p.pts,pe:p.pts,price:p.price||'面议'});return{ok:1}},
 'content.generate':p=>({draft:mkDraft({...p,tn:{pro:0,warm:1,promo:2}[p.tone]||0})}),
 'content.queue':p=>{p.channels.forEach(c=>S.posts.unshift({id:uid(),draftId:p.id,channelId:c,status:'review',when:'立即'}));return{ok:1}},
 'post.decide':p=>{const q=S.posts.find(x=>x.id===p.id),c=S.channels.find(x=>x.id===q.channelId);q.status=!p.approve?'rejected':c.connected?'published':'blocked';return{ok:1}},
 'site.generate':p=>{Object.assign(S.site,{productId:p.productId,lang:p.lang,generated:true,published:false});return{ok:1}},
 'site.publish':()=>{S.site.published=true;return{ok:1}},
 'inquiry.add':p=>{S.inquiries.unshift({id:uid(),who:p.who,from:'独立站',qty:'—',need:p.need,stage:'新询盘',owner:'未分配',next:'核对需求',missing:[],reply:null});return{ok:1}},
 'inquiry.reply':p=>{const i=S.inquiries.find(x=>x.id===p.id),m=i.missing;
  use(pickModel('crm',S.settings.model));i.reply={zh:`您好,${i.who}:已收到您的需求(${i.qty},${i.need})。请补充${m.join('、')||'必要资料'},我们核价后尽快回复。`,en:`Hello ${i.who}, thanks for your inquiry. Please send ${m.join(', ')||'the missing details'} so we can prepare your quote.`};return{ok:1}},
 'inquiry.update':p=>{Object.assign(S.inquiries.find(x=>x.id===p.id),p.patch);return{ok:1}},
 'channel.connect':p=>{const c=S.channels.find(x=>x.id===p.id);c.connected=!c.connected;return{ok:1}},
 'report.review':()=>({tips:TIPS}),
 'bot.run':p=>{
  const t=p.text,tl=t.toLowerCase();
  const m=/询盘|客户|报价|回复/.test(t)?'crm':/发布|排期|发到/.test(t)?'posts':/网站|独立站|站点/.test(t)?'site':/复盘|数据|周报/.test(t)?'report':'content';
  const pr=S.products.find(x=>t.includes(x.name))||S.products[0],lang=/英文|english|海外/.test(tl)?'en':'zh';
  let steps,r={};
  if(m==='content'){const ty=/视频|短片|分镜/.test(t)?'video':/图|海报/.test(t)?'poster':'copy';r={draft:mkDraft({productId:pr.id,type:ty,lang}).id};steps=['读取产品资料','生成'+lab(ty)+'草稿','加上 AI 生成标识','待你确认']}
  else if(m==='site'){MOCK['site.generate']({productId:pr.id,lang});steps=['读取产品与品牌资料','生成页面草稿','配置询盘入口','待你确认发布']}
  else if(m==='posts'){const d=S.drafts[0]||mkDraft({productId:pr.id,type:'copy',lang}),ch=S.channels.filter(c=>tl.includes(c.name.toLowerCase())).map(c=>c.id);
   MOCK['content.queue']({id:d.id,channels:ch.length?ch:['douyin']});r={draft:d.id};steps=['挑选已有内容','按渠道适配','排入发布队列','待你确认发布']}
  else if(m==='crm'){const i=S.inquiries.find(x=>!x.reply)||S.inquiries[0];MOCK['inquiry.reply']({id:i.id});r={inquiry:i.id};steps=['解析询盘需求','核对资料缺项','生成回复草稿','待你确认发送']}
  else steps=['汇总站点与渠道数据','核对统计口径','整理下一轮建议','待你确认'];
  const k={id:uid(),text:t,module:m,steps,res:r,model:pickModel(m,p.model),status:'awaiting'};S.tasks.unshift(k);use(k.model);return{task:k}},
 'state.reset':()=>{S=JSON.parse(JSON.stringify(SEED));return{ok:1}},
 'usage.clear':()=>{S.usage={openai:0,gemini:0};return{ok:1}},
 'site.set':p=>{Object.assign(S.site,p);return{ok:1}},
 'product.delete':p=>{if(S.products.length>1)S.products=S.products.filter(x=>x.id!==p.id);return{ok:1}},
 'draft.update':p=>{Object.assign(S.drafts.find(x=>x.id===p.id),p.patch);return{ok:1}},
 'draft.delete':p=>{S.drafts=S.drafts.filter(x=>x.id!==p.id);S.posts=S.posts.filter(x=>x.draftId!==p.id);return{ok:1}},
 'draft.regen':p=>{const d=S.drafts.find(x=>x.id===p.id),tn=((d.tn||0)+1)%3,n=mkDraft({productId:d.productId,type:d.type,lang:d.lang,tn});S.drafts=S.drafts.filter(x=>x.id!==n.id);Object.assign(d,{body:n.body,status:'draft',tn});return{ok:1}},
 'post.update':p=>{Object.assign(S.posts.find(x=>x.id===p.id),p.patch);return{ok:1}},
 'post.bulk':p=>{S.posts.filter(q=>q.status==='review').forEach(q=>MOCK['post.decide']({id:q.id,approve:p.approve}));return{ok:1}},
 'post.clear':()=>{S.posts=S.posts.filter(q=>q.status==='review'||q.status==='blocked');return{ok:1}},
 'task.delete':p=>{S.tasks=S.tasks.filter(x=>x.id!==p.id);return{ok:1}},
 'task.regen':p=>{const k=S.tasks.find(x=>x.id===p.id);if(k.module==='content'&&k.res.draft)MOCK['draft.regen']({id:k.res.draft});if(k.res.inquiry)MOCK['inquiry.reply']({id:k.res.inquiry});k.status='awaiting';return{ok:1}},
 'inquiry.new':p=>{S.inquiries.unshift({id:uid(),who:p.who,from:'手动录入',qty:p.qty||'—',need:p.need,stage:'新询盘',owner:'未分配',next:'核对需求',missing:[],reply:null,notes:[]});return{ok:1}},
 'inquiry.note':p=>{const i=S.inquiries.find(x=>x.id===p.id);(i.notes=i.notes||[]).unshift({t:p.text,at:new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})});return{ok:1}},
 'task.decide':p=>{const k=S.tasks.find(x=>x.id===p.id);k.status=p.approve?'done':'rejected';
  const d=S.drafts.find(x=>x.id===k.res.draft);if(d&&k.module==='content')d.status=p.approve?'confirmed':'draft';
  if(k.module==='site'&&p.approve)S.site.published=true;
  if(k.module==='posts')S.posts.filter(q=>q.draftId===k.res.draft&&q.status==='review').forEach(q=>MOCK['post.decide']({id:q.id,approve:p.approve}));
  return{ok:1}}
};
const api={async call(name,p={}){
 if(CONFIG.API_BASE){const r=await fetch(`${CONFIG.API_BASE}/${name.replace('.','/')}`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(p)});if(!r.ok)throw new Error(name+' → '+r.status);return r.json()}
 if(name!=='state')await new Promise(r=>setTimeout(r,250+Math.random()*400));
 const out=MOCK[name](p);save();return out}};
async function act(name,p={},hook){
 try{const r=await api.call(name,p);S=await api.call('state');hook&&hook(r);render();return r}
 catch(e){toast('出错:'+e.message)}}
function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.append(d);setTimeout(()=>d.remove(),1800)}
