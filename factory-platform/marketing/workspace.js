(() => {
  const groups=[
    ['工作空间',['营销总览','内容创作','图片创作','视频生成','参考内容创作','数字人口播','数字人直播']],
    ['推广运营',['推广中心']],
    ['客户业务',['AI 线索获客','AI 智能客服','客户管理','客户跟进','效果分析']],
    ['工作区设置',['模型与技能','API 接口']]
  ];
  const symbols={
    '营销总览':'M3 3h8v8H3z M13 3h8v5h-8z M13 10h8v11h-8z M3 13h8v8H3z',
    '内容创作':'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5',
    '图片创作':'M3 4h18v16H3z M3 17l6-6 4 4 3-3 5 5 M15 8h2',
    '视频生成':'M3 5h18v14H3z M10 8l6 4-6 4z',
    '国内推广矩阵':'M12 3v6 M4 15v-4h16v4 M2 16h5v5H2z M9 16h6v5H9z M17 16h5v5h-5z',
    'AI 独立站':'M3 4h18v16H3z M3 9h18 M7 6h1',
    '客户管理':'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21v-2a8 8 0 0 1 16 0v2',
    '效果分析':'M3 21h18 M6 17v-5 M12 17V7 M18 17V3',
    'AI SEO':'M10 17a7 7 0 1 1 0-14 7 7 0 0 1 0 14 M15 15l6 6',
    'AI GEO':'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M2 12h20 M12 2c-6 5-6 15 0 20 6-5 6-15 0-20',
    '推广排期':'M4 5h16v16H4z M4 10h16 M8 2v6 M16 2v6',
    'AI 线索获客':'M4 4h16l-6 8v7l-4 2v-9z',
    'AI 智能客服':'M3 4h18v13H9l-5 4v-4H3z M7 9h10 M7 12h6',
    '客户跟进':'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5',
    '模型与技能':'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10',
    'API 接口':'M8 7l-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16',
    '海外推广接口':'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M2 12h20 M12 2c-6 5-6 15 0 20 6-5 6-15 0-20',
    '参考内容创作':'M7 3h13v15H7z M4 6H3v15h13v-1 M10 8h7 M10 12h7',
    '数字人口播':'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21c0-9 16-9 16 0',
    '数字人直播':'M8 8a6 6 0 0 0 0 8 M16 8a6 6 0 0 1 0 8 M5 5a10 10 0 0 0 0 14 M19 5a10 10 0 0 1 0 14 M12 10v4'
  };
  const icon=n=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(symbols[n]||'M12 3l8 5v8l-8 5-8-5V8z M8 12h8')+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function navigation(pages,active){
    const promotion=['推广中心','国内推广矩阵','推广排期','AI 独立站','AI SEO','AI GEO','海外推广接口'];
    const current=promotion.includes(active)?'推广中心':active;
    return '<div class="nav-caption">工作站导航</div>'+groups.map(([group,items])=>'<div class="nav-group"><div class="nav-label">'+group+'</div>'+items.filter(p=>pages.includes(p)).map(p=>'<button class="'+(p===current?'active':'')+'" data-action="page" data-value="'+p+'" aria-current="'+(p===current?'page':'false')+'">'+icon(p==='推广中心'?'国内推广矩阵':p)+'<span>'+p+'</span></button>').join('')+'</div>').join('');
  }
  function cable(){
    let strands='';
    for(let ring=0;ring<4;ring++){
      const count=ring===0?1:ring*6;
      for(let j=0;j<count;j++){
        const a=j*Math.PI*2/count+(ring%2?.15:0),r=ring*22;
        const x=155+Math.cos(a)*r,y=140+Math.sin(a)*r;
        strands+='<circle cx="'+x+'" cy="'+y+'" r="9.1" fill="url(#copper)" stroke="#e8b67a" stroke-width=".7"/>';
      }
    }
    return '<svg class="cable-art" viewBox="0 0 420 280" aria-hidden="true"><defs><linearGradient id="copper" x2="1" y2="1"><stop stop-color="#f4d0a0"/><stop offset=".48" stop-color="#ba7540"/><stop offset="1" stop-color="#754122"/></linearGradient><linearGradient id="sheath"><stop stop-color="#777477"/><stop offset=".45" stop-color="#28262a"/><stop offset="1" stop-color="#151317"/></linearGradient></defs><g transform="translate(17 0) rotate(-19 190 140)"><path d="M155 55L348 55Q391 60 391 140T348 225H155Z" fill="url(#sheath)" stroke="#8c7772"/><ellipse cx="155" cy="140" rx="85" ry="85" fill="#3d2927" stroke="#b59676" stroke-width="5"/><circle cx="155" cy="140" r="75" fill="#4a3026" stroke="#6c4631" stroke-width="4"/>'+strands+'</g></svg>';
  }
  function toolArt(type){
    const art=[
      '<g transform="rotate(-12 42 42)"><rect x="12" y="10" width="51" height="62" rx="7" fill="#ca7980"/><rect x="15" y="7" width="51" height="62" rx="7" fill="url(#g0)" stroke="#e2b4b7"/><path d="M25 23h29M25 31h29M25 39h21M25 47h24" stroke="#a44854" stroke-width="3" stroke-linecap="round"/></g>',
      '<g transform="rotate(10 42 42)"><rect x="9" y="17" width="63" height="49" rx="7" fill="#8a83b9"/><rect x="9" y="13" width="63" height="49" rx="7" fill="url(#g1)" stroke="#bcb5e0"/><circle cx="53" cy="28" r="6" fill="#9b8fce"/><path d="m16 53 15-20 12 14 8-9 15 15Z" fill="#8b7cb9"/></g>',
      '<g transform="rotate(-9 42 42)"><rect x="11" y="15" width="62" height="51" rx="9" fill="#d79369"/><rect x="11" y="11" width="62" height="51" rx="9" fill="url(#g2)" stroke="#e5b38c"/><circle cx="42" cy="36" r="16" fill="#b76b45"/><path d="m38 27 15 9-15 9Z" fill="#fff1db"/></g>',
      '<g transform="rotate(8 42 42)"><rect x="8" y="13" width="67" height="52" rx="7" fill="#6c94ad"/><rect x="8" y="9" width="67" height="52" rx="7" fill="url(#g3)" stroke="#a5c3d5"/><path d="M9 21h65" stroke="#7097b0" stroke-width="2"/><circle cx="16" cy="15" r="2" fill="#6c94ad"/><circle cx="22" cy="15" r="2" fill="#6c94ad"/><path d="M21 33h37M21 41h28M21 49h19" stroke="#7097b0" stroke-width="3" stroke-linecap="round"/></g>'
    ];
    const colors=[['#fff2f1','#eab1b6'],['#f5efff','#bdb0e5'],['#fff3dc','#eab58b'],['#e8f4fa','#a8c9df']];
    const c=colors[type];
    return '<svg class="tool-art" viewBox="0 0 84 80" aria-hidden="true"><defs><linearGradient id="g'+type+'" x2=".8" y2="1"><stop stop-color="'+c[0]+'"/><stop offset="1" stop-color="'+c[1]+'"/></linearGradient></defs>'+art[type]+'</svg>';
  }
  function home(state){
    const tools=[['内容创作','产品文案与渠道草稿'],['图片创作','制作产品宣传示意图'],['视频生成','从草稿创建视频'],['AI 独立站','准备产品站点草稿']];
    const suggestions=['为七类网络线生成短视频','创建英文产品独立站','整理客户询盘并准备回复'];
    const recent=state.drafts.slice(-3).reverse();
    return '<section class="new-hero"><div class="new-hero-copy"><div class="hero-badge"><span>✦</span> 数字员工工作台</div><h1>让产品内容，走向更多渠道</h1><p>从产品资料出发，创作内容、规划推广，管理每一次客户跟进。</p></div><img class="ribbon-art" src="ribbon-art.webp" alt=""></section>'+
      '<section class="task-compose"><div class="compose-heading"><span class="compose-icon">✦</span><div><b>交给数字员工</b><small>描述你的业务目标，进入对应工作区</small></div></div><label class="sr-only" for="botRequest">业务需求</label><textarea id="botRequest" placeholder="例如，为奈施特七类网络线准备一条面向工程采购的短视频"></textarea><div class="compose-footer"><div class="suggestion-list">'+suggestions.map(s=>'<button class="suggestion" data-action="suggest-task" data-value="'+esc(s)+'">'+esc(s)+'</button>').join('')+'</div><button class="primary-action" data-action="bot-task">开始处理 <span>↗</span></button></div></section>'+
      '<section class="tool-section"><div class="section-line"><h2>创作工具</h2><button class="text-action" data-action="page" data-value="国内推广矩阵">推广矩阵 ›</button></div><div class="tool-grid">'+tools.map(([name,desc],i)=>'<button class="tool-card tool-'+i+'" data-action="page" data-value="'+name+'"><div><b>'+name+'</b><small>'+desc+'</small></div>'+toolArt(i)+'</button>').join('')+'</div></section>'+
      '<section class="recent-panel"><div class="section-line"><h2>最近内容</h2><button class="text-action" data-action="page" data-value="内容创作">查看草稿 ›</button></div>'+
      (recent.length?recent.map(d=>'<div class="recent-row"><span class="recent-dot"></span><b>'+esc(d.topic)+'</b><small>'+esc(d.channel)+'</small></div>').join(''):'<div class="empty-recent"><span class="empty-icon">'+icon('内容创作')+'</span><div><b>还没有保存的内容</b><small>创建草稿后，可在这里继续工作。</small></div><button class="secondary" data-action="page" data-value="内容创作">创建草稿</button></div>')+'</section>';
  }
  const definitions={
    'AI 独立站':['准备产品站点草稿','产品名称与卖点','生成站点预览'],
    'AI SEO':['整理搜索优化清单','产品名称、关键词与目标市场','生成 SEO 草稿'],
    'AI GEO':['准备生成式搜索资料','产品问题与已核实资料','生成 GEO 草稿'],
    'AI 线索获客':['整理目标客户线索','目标地区、行业与采购需求','生成获客计划'],
    'AI 智能客服':['准备客户答复','客户问题与已核实产品资料','生成答复草稿'],
    '客户管理':['记录客户档案','公司、地区、联系人及需求','保存客户档案'],
    '客户跟进':['准备跟进内容','客户沟通记录与下一步目标','生成跟进草稿'],
    '图片创作':['生成产品宣传画面','产品名称与画面说明','生成示意海报'],
    '参考内容创作':['参考内容结构','输入有权使用的参考内容和产品资料','生成结构草稿'],
    '数字人口播':['准备口播脚本','产品资料与口播主题','生成口播脚本'],
    '数字人直播':['准备直播流程','直播主题、产品与时长','生成直播流程']
  };
  const key='nessent-workspace-records-v1';
  let records={};try{records=JSON.parse(localStorage.getItem(key)||'{}')}catch{}
  function render(name){
    const d=definitions[name];if(!d)return '';
    const task=sessionStorage.getItem('nessent-bot-task')||'';sessionStorage.removeItem('nessent-bot-task');
    const list=records[name]||[];
    return '<section class="workspace-heading"><h1>'+name+'</h1><p>'+d[0]+' · 本地演示</p></section>'+
      '<section class="panel workspace-form" data-workspace="'+name+'"><h2>'+d[0]+'</h2><label for="workspaceInput">'+d[1]+'</label><textarea id="workspaceInput" placeholder="'+d[1]+'">'+esc(task)+'</textarea>'+
      '<div class="actions"><button data-work-action="generate">'+d[2]+'</button></div><div id="workspaceResult"></div></section>'+
      '<section class="panel workspace-records" data-workspace="'+name+'"><h2>本地记录</h2>'+(list.length?list.map((r,i)=>'<div class="record"><b>'+esc(r.text.slice(0,60))+'</b><small>'+esc(r.date)+'</small><button class="secondary" data-work-action="open" data-index="'+i+'">查看记录</button></div>').join(''):'<p class="muted">生成并保存后可在这里查看。</p>')+'</section>';
  }
  let result='';
  function generate(name,input){
    const templates={
      'AI 独立站':'产品首页\n'+input+'\n产品介绍：请补充正式规格书。\n联系我们：填写询盘表单。\n搜索标题：'+input+' | NESSENT 奈施特',
      'AI SEO':'目标资料：'+input+'\n页面标题：'+input+' | NESSENT 奈施特\n优化清单：核对标题、产品描述、图片说明与内部链接。',
      'AI GEO':'主题：'+input+'\n常见问题：产品适用场景是什么？\n回答：依据正式规格书补充。\n资料来源：待企业审核。',
      'AI 线索获客':'目标：'+input+'\n步骤：确定目标行业，整理公开企业资料，核对采购需求，分配人工跟进。',
      'AI 智能客服':'客户问题：'+input+'\n回复草稿：感谢咨询奈施特产品。请提供具体型号、规格和预计采购数量，我们将核实资料后回复。',
      '客户管理':input,
      '客户跟进':'跟进资料：'+input+'\n回复草稿：感谢您的沟通。我们将核对产品资料并与您确认下一步需求。',
      '图片创作':input,
      '参考内容创作':'参考资料：'+input+'\n创作结构：场景开场、产品特点、资料说明、咨询入口。请核对素材授权。',
      '数字人口播':'口播主题：'+input+'\n开场：欢迎了解 NESSENT 奈施特。\n正文：依据已核实资料介绍产品。\n结尾：欢迎联系我们获取规格资料。',
      '数字人直播':'直播主题：'+input+'\n开场介绍\n产品展示与资料讲解\n观众问题收集\n结束与人工跟进'
    };
    return templates[name]||input;
  }
  function showResult(text){
    result=text;const box=document.getElementById('workspaceResult');if(!box)return;
    box.innerHTML='<div class="result-block"><h3>演示结果</h3><pre>'+esc(text)+'</pre><div class="actions"><button data-work-action="save">保存记录</button><button class="secondary" data-work-action="copy">复制结果</button></div></div>';
  }
  function poster(text){
    const canvas=document.createElement('canvas');canvas.width=900;canvas.height=600;
    const c=canvas.getContext('2d');c.fillStyle='#372326';c.fillRect(0,0,900,600);
    c.strokeStyle='#b99262';c.lineWidth=3;
    for(let r=70;r<220;r+=18){c.beginPath();c.arc(760,300,r,0,Math.PI*2);c.stroke()}
    c.fillStyle='#e2bd89';c.font='bold 28px sans-serif';c.fillText('NESSENT 奈施特',48,65);
    c.fillStyle='#fff';c.font='bold 40px sans-serif';
    let line='',y=215;for(const ch of text.slice(0,70)){if(c.measureText(line+ch).width>490){c.fillText(line,48,y);y+=52;line=ch}else line+=ch}c.fillText(line,48,y);
    const box=document.getElementById('workspaceResult');box.replaceChildren(canvas);
    const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download='nessent-poster.png';a.textContent='下载示意海报';box.append(a);
    result=text;
  }
  document.addEventListener('click',async e=>{
    const b=e.target.closest('[data-work-action]');if(!b)return;
    const container=b.closest('[data-workspace]');if(!container)return;
    const name=container.dataset.workspace,action=b.dataset.workAction,input=document.getElementById('workspaceInput')?.value.trim()||'';
    if(action==='generate'){
      if(!input){document.getElementById('workspaceInput').focus();return}
      if(name==='图片创作')poster(input);else showResult(generate(name,input));
    }
    if(action==='save'&&result){
      (records[name]??=[]).unshift({text:result,date:new Date().toLocaleString('zh-CN')});
      localStorage.setItem(key,JSON.stringify(records));b.textContent='已保存';b.disabled=true;
      const list=document.querySelector('.workspace-records');
      if(list){
        list.querySelectorAll('.record, .muted').forEach(n=>n.remove());
        list.insertAdjacentHTML('beforeend',records[name].map((r,i)=>'<div class="record"><b>'+esc(r.text.slice(0,60))+'</b><small>'+esc(r.date)+'</small><button class="secondary" data-work-action="open" data-index="'+i+'">查看记录</button></div>').join(''));
      }
    }
    if(action==='copy'){try{await navigator.clipboard.writeText(result);b.textContent='已复制'}catch{b.textContent='请手动复制'}}
    if(action==='open'){const r=records[name]?.[Number(b.dataset.index)];if(r)showResult(r.text)}
  });
  function route(task){
    if(/直播/.test(task))return '数字人直播';
    if(/口播|数字人/.test(task))return '数字人口播';
    if(/视频|短片/.test(task))return '视频生成';
    if(/图片|海报/.test(task))return '图片创作';
    if(/独立站|建站|网站/.test(task))return 'AI 独立站';
    if(/GEO/i.test(task))return 'AI GEO';
    if(/SEO|搜索优化/i.test(task))return 'AI SEO';
    if(/客服|答复/.test(task))return 'AI 智能客服';
    if(/客户|询盘|跟进/.test(task))return '客户跟进';
    if(/获客|线索/.test(task))return 'AI 线索获客';
    return '内容创作';
  }
  window.NessentWorkspace={navigation,home,render,route};
  const search=document.getElementById('workspaceSearch'),results=document.getElementById('searchResults');
  const toggle=document.getElementById('mobileNavToggle'),backdrop=document.getElementById('navBackdrop');
  function closeNav(){document.body.classList.remove('nav-open');toggle?.setAttribute('aria-expanded','false');backdrop.hidden=true}
  toggle?.addEventListener('click',()=>{
    if(document.body.classList.contains('nav-open'))return closeNav();
    document.body.classList.add('nav-open');toggle.setAttribute('aria-expanded','true');backdrop.hidden=false;
  });
  backdrop?.addEventListener('click',closeNav);
  function closeSearch(){results.hidden=true}
  search?.addEventListener('input',()=>{
    const q=search.value.trim().toLowerCase();
    if(!q){closeSearch();return}
    const pages=[...new Set([...groups.flatMap(g=>g[1]),'国内推广矩阵','推广排期','AI 独立站','AI SEO','AI GEO','海外推广接口'])].filter(p=>p.toLowerCase().includes(q));
    results.innerHTML=pages.length?pages.map(p=>'<button data-action="page" data-value="'+esc(p)+'">'+esc(p)+'</button>').join(''):'<small>没有匹配的工作区</small>';
    results.hidden=false;
  });
  document.addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus()}
    if(e.key==='Escape'){closeSearch();search.blur();closeNav()}
  });
  document.addEventListener('click',e=>{
    if(e.target.closest('#navigation button, #searchResults button'))closeNav();
    if(!e.target.closest('.search-wrap')||e.target.closest('#searchResults button')){closeSearch();search.value=''}
  });
})();
