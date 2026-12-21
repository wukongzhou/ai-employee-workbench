// Shared local demonstration records and interaction helpers.
(() => {
  const mobile = location.pathname.includes('/mobile/');
  const key = 'nessent-workspace-demo-v1';
  const empty = () => ({ products: [], leads: [], publications: [] });
  function read() {
    try { return { ...empty(), ...JSON.parse(localStorage.getItem(key) || '{}') }; }
    catch { return empty(); }
  }
  function save(state) {
    try { localStorage.setItem(key, JSON.stringify(state)); return true; }
    catch { toast('浏览器无法保存本地演示数据'); return false; }
  }
  const value = id => document.getElementById(id)?.value.trim() || '';
  function element(tag, text, cls) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  }
  function appendRecords() {
    const state = read();
    const productBox = document.getElementById(mobile ? 'productList' : 'demoProducts');
    const leadBox = document.getElementById(mobile ? 'leadList' : 'leads');
    function prepend(box, title, description) {
      if (!box) return;
      const row = element('div', '', 'listitem');
      row.dataset.localRecord = 'true';
      const body = element('div', '', 'grow');
      body.append(element('b', title), element('small', description));
      row.append(body, element('span', '本地演示', 'pill'));
      box.prepend(row);
    }
    if (productBox) state.products.forEach(p => prepend(productBox, p.name + ' · ' + p.sku, p.market));
    if (leadBox) state.leads.forEach(p => prepend(leadBox, p.name, [p.email, p.need].filter(Boolean).join(' · ')));
  }
  function clear(ids) { ids.forEach(id => { const input = document.getElementById(id); if (input) input.value = ''; }); }
  function enhancePublication(container) {
    if (!container) return;
    const create = [...container.querySelectorAll('button')].find(b => b.textContent === '新建发布任务');
    if (!create) return;
    create.onclick = createPublication;
    container.querySelectorAll('[data-draft-list]').forEach(n => n.remove());
    const drafts = element('div', '', 'list');
    drafts.dataset.draftList = 'true';
    read().publications.forEach(p => drafts.append(element('p', p.title + ' · ' + p.channel + ' · 待审核（本地演示）')));
    create.after(drafts);
  }
  window.addProduct = function () {
    const name = value('pname');
    if (!name) { document.getElementById('pname')?.focus(); return toast('请填写产品名称'); }
    const state = read();
    state.products.push({ name, sku: value('psku') || '待补充型号', market: value('pmarket') || '待补充市场' });
    if (!save(state)) return;
    const box = document.getElementById(mobile ? 'productList' : 'demoProducts');
    if (box) box.querySelectorAll('[data-local-record]').forEach(n => n.remove());
    appendRecords();
    clear(['pname','psku','pmarket']);
    toast('产品已保存到本地演示目录');
  };
  window.addLead = function () {
    const name = value('cname'), email = value('cemail');
    if (!name) { document.getElementById('cname')?.focus(); return toast('请填写客户名称'); }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById('cemail')?.focus(); return toast('请填写有效的邮箱地址');
    }
    const state = read();
    state.leads.push({ name, email: email || '待补充邮箱', need: value('cneed') || '待补充需求' });
    if (!save(state)) return;
    refreshRecords();
    clear(['cname','cemail','cneed']);
    toast('询盘已保存到本地演示 CRM');
  };
  // Rebuild only the locally inserted rows when a form is saved.
  function refreshRecords() {
    document.querySelectorAll('[data-local-record]').forEach(n => n.remove());
    appendRecords();
  }
  // Local rows are marked by the helper below before insertion.
  if (!mobile) {
    const originalRender = render;
    render = function () {
      originalRender();
      const title = [...document.querySelectorAll('#app h3')].find(h => h.textContent === '产品目录');
      if (title) { const box = element('div', '', 'list'); box.id = 'demoProducts'; title.parentElement.append(box); }
      document.querySelectorAll('#app .modulegrid .module').forEach(card => {
        const title = card.querySelector('b')?.textContent;
        if (!title) return;
        card.tabIndex = 0;
        card.setAttribute('role','button');
        card.addEventListener('click', () => {
          if (['电线电缆','智控系统','低压开关','灯具照明'].includes(title)) {
            go('产品与报价'); toast('已打开产品中心 · ' + title + '，分类资料待补充');
          } else showInfo(title, card.querySelector('p')?.textContent || '数字员工岗位演示');
        });
        card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); } });
      });
      document.querySelectorAll('#app .table td').forEach(td => {
        const label = td.textContent.trim();
        if (!['预览 / 编辑','查看','审批'].includes(label)) return;
        const button = element('button', label, 'btn alt');
        button.type = 'button';
        button.onclick = () => showInfo(label + ' · ' + active, td.parentElement.cells[0].textContent + ' · 演示记录，真实业务需接入后端。');
        td.replaceChildren(button);
      });
      enhancePublication(document.getElementById('app'));
      refreshRecords();
    };
    window.resetDemo = function () {
      if (!confirm('清除本浏览器新增的演示产品、询盘和发布草稿？')) return;
      if (!save(empty())) return;
      active = '总览'; render(); toast('本地演示数据已重置');
    };
    render();
  } else {
    refreshRecords();
    const originalShowModule = showModule;
    showModule = function (...args) {
      originalShowModule(...args);
      const container = document.getElementById('moduleContent');
      enhancePublication(container);
      container.querySelectorAll('td').forEach(td => {
        const label = td.textContent.trim();
        if (!['预览 / 编辑','查看','审批'].includes(label)) return;
        const button = element('button', label, 'btn soft');
        button.onclick = () => showInfo(label, td.parentElement.cells[0].textContent + ' · 演示记录');
        td.replaceChildren(button);
      });
    };
  }
  function showInfo(title, description) {
    const dialog = element('dialog');
    const heading = element('h3', title);
    const text = element('p', description);
    const close = element('button', '关闭', 'btn');
    close.onclick = () => dialog.close();
    dialog.append(heading, text, close);
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    document.body.append(dialog); dialog.showModal();
  }
  function createPublication() {
    const dialog = element('dialog');
    const form = element('form');
    const title = element('input'); title.placeholder = '发布主题'; title.required = true;
    const channel = element('select');
    ['LinkedIn','Facebook','YouTube'].forEach(v => channel.append(element('option',v)));
    const submit = element('button','保存演示草稿','btn'); submit.type = 'submit';
    const cancel = element('button','取消','btn alt'); cancel.type = 'button'; cancel.onclick = () => dialog.close();
    form.append(element('h3','新建发布草稿'),title,channel,submit,cancel);
    form.onsubmit = e => {
      e.preventDefault();
      const state = read(); state.publications.push({ title: title.value.trim(), channel: channel.value });
      if (save(state)) {
        dialog.close();
        if (!mobile) render();
        else {
          const container = document.getElementById('moduleContent');
          enhancePublication(container);
        }
        toast('发布草稿已保存在本地');
        showInfo('发布草稿', title.value + ' · ' + channel.value + ' · 待审核');
      }
    };
    dialog.append(form); dialog.addEventListener('close', () => dialog.remove(), { once: true });
    document.body.append(dialog); dialog.showModal();
  }
})();
