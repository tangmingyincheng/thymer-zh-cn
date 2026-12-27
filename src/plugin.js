class Plugin extends AppPlugin {
  onLoad() {
    this.onUnload();
    const d = this.window?.document || document;
    const words = new Map(Object.entries(TRANSLATIONS));
    const key = s => s.trim().replace(/\s+/g,' ').replace(/(?:\.\.\.|…|:)$/,'').trim().toLowerCase();
    const translate = value => {
      const s=value.trim(), zh=words.get(key(s));
      return zh ? value.replace(s,()=>zh+(/(?:\.\.\.|…)$/.test(s)?'…':s.endsWith(':')?'：':'')) : value;
    };
    const fixed = [
      '.collection-settings-list-heading > span.button-none',
      '.collection-settings-panel .id--code-btn,.id--move-to-trash-label,.id--views-info .text-details,.id--fields-info,.collection-settings-list-heading,.collection-settings-list-heading button,.collection-settings-option-copy > :not(input),.collection-settings-option-copy,.collection-settings-option-control > .id--type,.collection-settings-list-actions button,.collection-settings-list-actions .id--add-btn,.collection-settings-delete-row .id--delete-property-btn',
      '.property-display-disclosure-summary > span,.property-display-field-heading button,.property-display-field-heading label,.collection-settings-panel .form-field .text-details,.collection-settings-panel .property-set-members-button,.collection-settings-panel .id--lbl-related,.id--display-mode-section .id--db-label,.id--gallery-style .id--db-label,.panel-context-pill[aria-label^="Collection options for"] > span:not(.ti)',
      '.shortcuts-help-pane-title','.shortcuts-help-back','.shortcuts-help-close','.shortcuts-help-content h2','.shortcuts-help-content h3','.shortcuts-help-line','.shortcuts-help-bullet',
      '.mcp-section-title h3','.mcp-section-title .text-details','.mcp-section-status','.mcp-card h3','.mcp-card p','.mcp-card-actions a','.mcp-card-actions button','.mcp-hint','.mcp-panel .id--db-label',
      '.modal-p-embedded > h1','.mirror-info-text','.mirror-info-box-title','.mirror-info-sync','.mirror-info-heading','.modal-p-embedded:has(.mirror-info-text) a','.id--choice:has(.export-option) > h1','.id--choice:has(.export-option) > p','.export-option strong','.export-option p','.modal-p-embedded .id--form .button-primary','.operation-window-embedded-body .id--loadingmsg','.cmdpal--inline span:has(> .ti-crown)',
      '.plugins-panel .id--add-plugin > span','.plugins-panel .id--plugin-sort .id--db-label','.plugins-panel .plugin-actions .text-xsmall',
      '.input-widget--buttons button','.toaster-title','.toaster .id--message','.toaster .id--body','.toaster .toaster-message','.toaster .toaster-text',
      '.settings-action-title','.settings-detail-p > h1','.settings-theme-option > span','.settings-detail-p .id--theme-create','.modal-p-embedded .id--form','.modal-p-embedded .id--form > h1','.modal-p-embedded .id--form > p','.modal-p-embedded .form-field p','.modal-p-embedded .id--week-start .id--db-label','.modal-p-embedded .id--hour12 .id--db-label','.operation-window-embedded-body .id--ok-button span','section .id--ok-button > span',
      '.tasks-view [data-task-view^="scope:"][data-custom-view=""] > span','.tasks-view-group-toggle > span:not(.tasks-view-group-count)',
      '.sidebar--top .sidebar-item-search .sidebar-item-label','.sidebar--top .sidebar-item-option .sidebar-item-label','.sidebar-item-heading > .sidebar-item-label',
      '.statusbar--kbd-label','.statusbar--safe-mode','.modal-tab:not(.id--extra)','.modal-h1','.form-field > label','.id--panel-buttons button','.id--buttons-container .id--banner','.id--draft-status','.id--trash-btn',
      '.settings-dialog-nav-title','.settings-nav-section','.settings-nav-label','.settings-page-title','.settings-section-heading','.settings-theme-segment-button','.settings-detail-p p','.settings-detail-p .text-details','.settings-detail-p a','.settings-detail-p button','.settings-detail-p .button-link-hover','.shortcuts-editor-actions button',
      '.search-panel-controls button','.search-panel .id--tooltip-upcoming','.cmdpal--dialog button','.modal-footer button','.modal-buttons button','.dialog-buttons button','.toast-title','.toast-message','.calendar-toolbar button','.tasks-panel-controls button','.editor-toolbar button','.formatting-toolbar button','.view-toolbar button'
    ].join(',');
    const skip='[contenteditable]:not([contenteditable=false]),textarea,pre,code,script,style,.modal-cm-editor,.cm-editor,.CodeMirror,.monaco-editor,.editor-content,.page-content,.item-text,.search-result,.user-card-email,.kbd,[translate=no]';
    const hints='.sidebar-item-search,.sidebar-item-option,.sidebar-item-heading,.statusbar-item,.panel-icon-button,.panel-bar--icons,.settings-dialog-nav-title,.search-panel-controls,.id--buttons-container,.editor-toolbar,.formatting-toolbar,.view-toolbar,.modal-tabs,.tasks-panel-controls,.calendar-toolbar,.cmdpal--dialog';
    const attrs=['placeholder','aria-label','title','data-tooltip','data-tooltip-html'];
    const targets = fixed+',.autocomplete--description,.collection-settings-row-type,.id--cover-image-dropdown .id--db-label,.id--tablesort-dropdown .id--db-label,.records-view-toolbar-actions .id--sort-field-label,.records-view-toolbar-actions .id--new-lbl,.autocomplete--option-label,.id--panel-title .id--h1,.panel-tab--title,.settings-detail-p,.settings-page-title,button[aria-label],input[placeholder],'+attrs.slice(1).map(a=>'['+a+']').join(',');
    const fontStyle=d.createElement('style');
    fontStyle.dataset.thymerZh='typography';
    fontStyle.textContent=TYPOGRAPHY;
    const saved=new Map();
    function update(node,attr,fn){
      const before=attr?node.getAttribute(attr):node.data;
      if(saved.get(node)?.get(attr)?.[1]===before)return;
      if(!before || !/[a-z]/i.test(before))return;
      const after=fn(before); if(before===after)return;
      if(!saved.has(node))saved.set(node,new Map());
      saved.get(node).set(attr,[before,after]);
      if(attr)node.setAttribute(attr,after);else node.data=after;
    }
    const newLabel=s=>s.replace(/^New (.+)$/,(_,name)=>'新建'+(/^(Page|Task|Collection)$/i.test(name)?translate(name):' '+name));
    function systemHint(v){
      return v.replace(/^(Show|Hide) (\d+) backlinks?$/i,(_,a,n)=>(a.toLowerCase()==='show'?'显示':'隐藏')+n+' 条反向链接')
        .replace(/^(Collection options for )(.+)$/,(_,a,name)=>'集合选项：'+name)
        .replace(/(^|•\s*)(Click to collapse or expand|Hold ALT to zoom)$/i,(_,p,s)=>p+translate(s))
        .replace(/(^|>)([^<>]+)(?=<|$)/g,(_,p,t)=>p+translate(t));
    }
    function paint(e){
      if(e.closest(skip)||e.matches('.id--colltitle,.collection-settings-row-label,.plugin-name,.user-card-name'))return;
      let allow=e.matches(fixed);
      const text=fn=>{for(const n of e.childNodes)if(n.nodeType===3)update(n,'',fn)};
      if(e.matches('.records-view-toolbar-actions .id--new-lbl'))text(newLabel);
      if(e.matches('.records-view-toolbar-actions .id--sort-field-label'))text(s=>s.startsWith('Sort: ')?'排序：'+s.slice(6):translate(s));
      if(e.matches('.collection-settings-row-type'))text(s=>s.replace(/^(\s*·\s*)(.+)$/,(_,p,t)=>p+translate(t)));
      if(e.matches('.id--tablesort-dropdown .id--db-label')&&e.textContent.trim()==='Manual')text(translate);
      if(e.matches('.id--cover-image-dropdown .id--db-label')&&e.textContent.trim()==='Banner (default)')text(translate);
      if(e.matches('.panel-context-pill,.panel-context-pill-settings,.panel-tab--more-options,.panel-bar--crumbnav-icon,.records-view-toolbar-actions button,.records-view-switcher,.page-props-inline-button,.page-props-view-trigger,.line-fold-chevron,.references-toggle,.block-nstype-button,.item-drag-handle')){
        for(const a of attrs.slice(1))update(e,a,v=>e.matches('.id--create-button')?v.replace(/^[^<]+/,newLabel):systemHint(v));
      }
      if(e.matches('.autocomplete--description')&&e.parentElement.querySelector('.autocomplete--option-icon-command'))text(translate);
      if(e.closest('.shortcuts-help-content')&&allow){
        for(const n of e.childNodes)if(n.nodeType===3)update(n,'',s=>s.replace(/^(\s*—\s*)?([\s\S]+)$/,(_,prefix='',body)=>prefix+translate(body)));
        return;
      }
      if(e.matches('.cmdpal--inline-input')){
        const m=e.closest('.cmdpal--inline');
        if(/^(Common search options|Select day|Search options|Search or create property)/.test(e.placeholder)||m?.textContent.includes('Name: A–Z')&&m.textContent.includes('Name: Z–A'))update(e,'placeholder',translate);
      }
      if(e.matches('.autocomplete--option-label')){
        const dlg=e.closest('.cmdpal--dialog');
        const menu=e.closest('.cmdpal--inline');
        const has=s=>!!menu?.querySelector(s);
        const day=has('input[placeholder="Select day"],input[placeholder="选择星期"]');
        const mode=dlg?.querySelector('.cmdpal--searchtype')?.textContent.trim();
        const icon=s=>!!e.parentElement.querySelector('.ti-'+s);
        if(menu){
          const ph=menu.querySelector('input')?.placeholder||'';
          const label=e.textContent.trim();
          if(/^(Search options|搜索选项)/.test(ph)&&(e.parentElement.querySelector('.autocomplete--option-icon-command')||/^(Zoom in|Zoom out|Open Aside|← Back)$/.test(label)))allow=true;
          if(has('.ti-cursor-text')&&has('.ti-history')&&has('.ti-trash')){
            allow=true;
            if(icon('clock'))text(s=>s.replace(/^Edited (\d+) (second|minute|hour|day|week|month|year)s? ago(?: by (.+))?$/,(_,count,u,name)=>`${name?name+' 于 ':''}${count} ${{second:'秒',minute:'分钟',hour:'小时',day:'天',week:'周',month:'个月',year:'年'}[u]}前编辑`).replace(/^Edited just now by (.+)$/,'$1 刚刚编辑'));
          }
          if(has('.ti-settings')&&has('.ti-file-plus')&&has('.ti-layout-list')){if(icon('file-plus'))text(newLabel);else allow=true;}
          if(has('.ti-settings')&&/^(Show as table|Show as pills|Show as compact row|Property display settings)/.test(label))allow=true;
          if(/^(Search or create property|搜索或创建属性)/.test(ph)){
            const row=e.parentElement;
            if(row.classList.contains('autocomplete-divider-heading')&&label==='Create New')allow=true;
            let prev=row.previousElementSibling;
            while(prev&&!prev.classList.contains('autocomplete-divider-heading'))prev=prev.previousElementSibling;
            if(prev&&/^(Create New|新建)$/.test(prev.textContent.trim())&&row.querySelector('.ti'))allow=true;
          }
          if(/^(Copy|Paste) (\(Default\)|Markdown|HTML|Text|Reference|Transclusion)$/.test(label)&&/(Copy|Paste) \(Default\)|复制（默认）|粘贴（默认）/.test(menu.textContent)&&/Markdown/.test(menu.textContent)&&/HTML/.test(menu.textContent))allow=true;
        }
        if(mode==='@'){
          const q=dlg.querySelector('.cmdpal--input')?.value;
          for(const n of e.childNodes)if(n.nodeType===3)update(n,'',s=>{
            if(icon('terminal')&&s.startsWith('Press > to filter commands only'))return translate(s);
            if(!q||!e.parentElement.classList.contains('autocomplete--option'))return s;
            if(icon('search')&&s===`Search for '${q}' in all text`)return `在全文中搜索“${q}”`;
            const prefix=`Create '${q}' in`;
            if(icon('plus')&&s===prefix+'…')return `选择位置创建“${q}”…`;
            if(icon('plus')&&s.startsWith(prefix+' '))return `在“${s.slice(prefix.length+1)}”中创建“${q}”`;
            return s;
          });
          return;
        }
        if(mode==='>')for(const n of e.childNodes)if(n.nodeType===3)update(n,'',s=>s.replace(/^Go to Panel (\d+)$/,'转到面板 $1').replace(/^Workspace (\(.+\))$/,'工作区 $1'));
        if(has('input[placeholder^="Common search options"],input[placeholder^="常用搜索选项"]')){
          for(const n of e.childNodes)if(n.nodeType===3)update(n,'',s=>s.startsWith('All tasks in ')?`“${s.slice(13)}”中的所有任务`:translate(s));
          return;
        }
        if(has('.ti-code')&&has('.ti-external-link')&&has('.ti-link')&&/^(Create a plugin|Install from URL|Explore Plugins)/i.test(e.textContent.trim()))allow=true;
        if(menu&&/^(Name: A–Z|Name: Z–A)$/.test(e.textContent.trim())&&/Name: A–Z|名称：A–Z/.test(menu.textContent)&&/Name: Z–A|名称：Z–A/.test(menu.textContent))allow=true;
        if(has('.ti-code')&&has('.ti-trash')&&/^(Edit code|Remove plugin)/i.test(e.textContent.trim()))allow=true;
        allow=allow || dlg?.querySelector('.cmdpal--searchtype')?.textContent.trim()==='>' || has('.user-card-email') || (day&&/^(Sunday|Monday|Saturday)$/.test(e.textContent.trim())) || (has('.ti-cut')&&has('.ti-copy')&&has('.ti-clipboard')) || (has('.ti-cursor-text')&&has('.ti-arrow-up-right')&&(has('.ti-history')||has('.ti-settings')));
      }
      if(e.matches('.tasks-view-group-toggle > span'))allow=/^(Today|Tomorrow|Yesterday|Overdue|Later|Earlier|No date|No due date|This week|Next week|Last week)$/i.test(e.textContent.trim());
      if(e.closest('[data-task-view="scope:done"]')&&e.textContent.trim()==='Done'){
        for(const n of e.childNodes)if(n.nodeType===3)update(n,'',()=> '已完成');return;
      }
      if(e.matches('.id--panel-title .id--h1,.panel-tab--title')){
        const panel=e.closest('.panel');
        if(e.textContent==='Plugins'&&panel?.querySelector('.plugins-panel')){for(const n of e.childNodes)if(n.nodeType===3)update(n,'',translate);return;}
        allow=(e.textContent==='Settings' && !!panel?.querySelector('.collection-settings-panel')) || (e.textContent==='Search' && !!panel?.querySelector('.search-panel')) || (e.textContent==='Tasks' && !!panel?.querySelector('.tasks-view'));
      }
      if(allow)for(const n of e.childNodes)if(n.nodeType===3&&key(n.data)!=='notes')update(n,'',translate);
      if(e.matches('.plugins-panel .id--plugin-search'))update(e,'placeholder',translate);
      if(e.matches('input[name=settings-search],.cmdpal--input,.query-input--field,.input-widget--input,.cmdpal--inline input[placeholder="Select day"]'))update(e,'placeholder',translate);
      if(e.closest(hints)||e.matches('button[aria-label="Close settings"],.records-view-switcher-control,.tasks-view .id--group-button,.tasks-view .id--person-button,.query-input--clear-btn,.query-input--refresh-btn')){
        for(const a of attrs.slice(1))update(e,a,v=>a==='data-tooltip-html'?v.replace(/^[^<]+/,translate):translate(v));
      }
    }
    const scan=root=>{
      if(!root?.isConnected||root.nodeType!==1||root.closest(skip))return;
      if(root.matches(targets))paint(root);
      for(const e of root.querySelectorAll(targets))paint(e);
    };
    const observer=new (d.defaultView.MutationObserver)(events=>{
      const roots=new Set(), dirty=new Set();let removed=false;
      for(const m of events){
        const e=m.target.nodeType===3?m.target.parentElement:m.target;
        if(!e||e.closest(skip))continue;
        dirty.add(e);
        for(const n of m.addedNodes)if(n.nodeType===1)roots.add(n);
        if(m.removedNodes.length)removed=true;
      }
      if(removed)for(const n of saved.keys())if(!n.isConnected)saved.delete(n);
      for(const e of roots)scan(e);
      for(const e of dirty)if(e.isConnected&&e.matches(targets))paint(e);
    });
    this.stopZh=()=>{
      observer.disconnect();
      fontStyle.remove();
      for(const [n,map] of saved)for(const [a,[before,after]] of map){
        if((a?n.getAttribute(a):n.data)!==after)continue;
        if(a)n.setAttribute(a,before);else n.data=before;
      }
      saved.clear();
    };
    (d.head||d.documentElement).appendChild(fontStyle);
    scan(d.body);
    observer.observe(d.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:attrs});
  }
  onUnload(){this.stopZh?.();this.stopZh=null;}
}
