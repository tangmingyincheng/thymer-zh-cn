class Plugin extends AppPlugin {
  onLoad() {
    this.onUnload();
    const d = this.window?.document || document;
    const words = new Map(Object.entries(TRANSLATIONS));
    const key = s => s.trim().replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').replace(/(?:\.\.\.|…|:)$/,'').trim().toLowerCase();
    const translate = value => {
      const s=value.trim(), k=key(s);
      const zh=words.get(k) || (/^[a-z].{3,}\.$/.test(k) ? words.get(k.slice(0,-1)) : null);
      if(!zh)return value;
      const suffix=/[。！？：…]$/.test(zh)?'':/(?:\.\.\.|…)$/.test(s)?'…':s.endsWith(':')?'：':'';
      return value.replace(s,()=>zh+suffix);
    };
    // Only static UI slots. Never translate a whole dialog or a whole document.
    const settingsSlots=[
      '.settings-dialog :is(.settings-dialog-heading,.settings-title,.settings-subtitle,.settings-nav-empty,.settings-dialog-empty > div,.settings-inline-toast,.settings-detail-message,.settings-danger-title,.settings-theme-actions button,.settings-action-button,.settings-action-row button,.settings-theme-option-hint,.settings-action-actions button,.settings-action-row .text-details,.settings-detail-message p,.settings-actions button,.settings-users-role li,.settings-users-role-title,.settings-users-section-title,.settings-users-empty,.settings-user-badge,.settings-users-heading h1,.settings-users-header button,.settings-users-footer button,.settings-users-filter)',
      '.id--settings-desktop-version-line,.id--settings-desktop-version,.id--settings-desktop-update-message,.settings-danger-row p,.settings-danger-row button,.settings-detail-p .form-field label,.settings-detail-p .form-field .text-details,.settings-capture-actions button,.settings-capture-instructions li',
      '.mcp-intro p,.mcp-intro a,.mcp-intro button,.mcp-status span,.mcp-panel button,.mcp-panel .text-details,.mcp-panel .text-details a,.mcp-panel .id--db-label,.id--mode-section .mcp-list-label,.id--connection-section .mcp-status,.mcp-hint',
      '.mirror-dialog-title,.mirror-dialog-subtitle,.mirror-section-label,.mirror-review-title,.mirror-review-subtitle,.mirror-review-actions button,.mirror-settings-intro,.mirror-settings-intro p,.mirror-status-title,.mirror-status-actions button,.mirror-settings-row-title,.mirror-switch-label,.mirror-switch-help,.mirror-field-row button,.mirror-status-detail,.mirror-status-guidance,.mirror-status-howto a,.mirror-how-it-works,.mirror-info-actions a,.mirror-toolbar button,.mirror-callout,.mirror-callout p,.mirror-review-action,.mirror-dialog .modal-tab,.mirror-dialog button,.mirror-dialog .text-details,.mirror-diagnose-intro,.mirror-progress-detail',
      '.modal-p :is(label,.id--self,.id--edit-org-domain,.id--done,.id--loadingmsg,.id--button-label,.id--drop-label,.id--theme-export-help,.id--is-enabled p b,.id--is-disabled p b,.id--is-enabled p,.id--is-disabled p,.id--recovery-password-form p,.id--recovery-password-form label,.id--form > p,.id--form > h1,.id--form .form-field p,.id--form .text-details,.id--markdown-settings p,.id--export-form p,.id--exports h2,.id--exports p,.id--exports h3,.id--step > h1,.id--step > h2,.id--step > p)',
      '.modal-bottom-bar-buttons button,.modal-bottom-bar-buttons button > span,.modal-bottom-bar .error-text,.modal-fullscreen-buttons button,.operation-window-embedded-bottom-bar button,.operation-window-embedded-bottom-bar button > span,.modal-dialog .modal-p > h1,.modal-dialog .modal-p > p,.modal-dialog .modal-p > .text-details,.modal-dialog .modal-p > .form-field p,.modal-dialog .modal-p .form-field > h1,.modal-dialog .id--submitting,.modal-dialog .error-text',
      '.plugin-package-label,.plugin-package .form-field p,.plugin-package .form-field h1,.plugin-package-links a,.plugin-package-scope .bold,.plugin-package-scope .text-details,.plugin-package-warning,.plugin-package .id--review > p,.plugin-package .id--theme-package > p,.plugin-package .id--review .plugin-package-label,.plugins-panel .plugin-badge,.plugins-panel .plugins-status,.plugins-panel .plugin-update,.plugins-panel .plugin-actions button,.plugins-panel .id--plugin-update-check',
      '.property-display-card label,.property-display-card .text-details,.property-display-card .id--property-default-set,.property-display-card .property-style-switch button,.collection-settings-panel .collection-settings-option-copy .text-details,.collection-settings-panel .collection-settings-section-label,.collection-settings-panel .collection-settings-consequence,.collection-settings-panel .collection-settings-property-footer button,.collection-settings-panel .collection-settings-list-empty,.collection-settings-panel .collection-settings-view-tutorial,.collection-settings-panel .collection-settings-view-tutorial p,.id--property-display-settings label,.id--property-display-settings .text-details,.id--fields-info,.property-display-disclosure-summary,.property-display-field-heading > div > label,.id--display-mode-section .text-details,.id--body-pages .text-details'
    ].join(',');
    const pageSlots=[
      '.page-props-empty-value,.page-props-add-link,.page-props-footer-add,.page-props-inline-button,.page-props-view-trigger,.page-props-table-footer button,.page-props-footer-add span,.panel-tab--more-options,.version-heading-row button,.history-list .history-x,.statusbar--kbd-label,.autocomplete-divider-heading > .autocomplete--option-label,.autocomplete-header-action,.link-menu-action,.editor-toolbar .button,.calendar-header-actions button,.calendar-agenda-action,.calendar-mobile-agenda-create,.calendar-mobile-agenda-empty,.calendar-day-sheet-empty,.calendar-day-sheet-create,.calendar-weekday-full,.calendar-weekday-short,.calendar-title,.calendar-agenda-title,.calendar-day-sheet-title',
      '.tasks-view-empty-title,.tasks-view-empty-copy,.tasks-view-fold-link,.tasks-view-save,.tasks-view .id--group-button,.records-view-toolbar-actions .id--save-view,.records-view-toolbar-actions .id--configure-button,.records-view-toolbar-actions .id--group-button,.records-view-toolbar-actions .id--filter-button,.tasks-view-done-boundary,.tasks-view-date-pill-label,.date-group-header,.query-input--warning-icon,.datepicker-header .current-month,.datepicker-weekdays .weekday,.datepicker-time .id--time-toggle > span,.datepicker-time .id--tsep,.datepicker-time .id--add-end,.datepicker-time button,.id--day-start-hour .id--db-label,.id--month-first .id--db-label,.id--week-start .id--db-label,.uploader--drop-label-text,.uploader--drop-label-text span,.toaster .text-details,.toaster button,.toaster .id--msg,.toaster .id--subtitle,.input-widget label,.input-widget--buttons button span,.input-widget--title,.input-widget--description,.statusbar-item .statusbar--kbd-label'
    ].join(',');
    const controls='.settings-dialog,.modal-dialog,.operation-window-embedded-body,.modal-p,.plugins-panel,.modal-bottom-bar,.collection-settings-panel,.tasks-view,.records-view-toolbar-actions,.mirror-dialog,.mcp-panel,.datepicker-wrapper,.editor-toolbar,.cmdpal--inline,.calendar-header,.panel-bar,.page-props-editor,.link-menu,.uploader--drop-label-text,.statusbar-item,.sidebar--top,.page-props-view-trigger,.page-props-inline-button,.link-menu-action,.page-props-footer-add,.records-view-switcher-control,.panel-context-pill,.line-fold-chevron,.references-toggle,.item-drag-handle';
    const fixed = [
      '.table-view-header-cell[data-field-id] .inline-flex-cell,.fields-table-row[data-id] .collection-settings-row-label,.records-view-switcher-button[data-view] > span:not(.ti),.views-table-row[data-id="table"] .collection-settings-row-label',
      '.settings-dialog-back,.id--loadingmsg,.id--submitting > span,.id--done-button,.modal-bottom-bar .id--tertiary-link,.operation-window-embedded-bottom-bar .id--tertiary-link,.settings-dialog .modal-p > p,.settings-dialog .modal-p > .form-field button,.id--md-annotations-label,.id--markdown-settings .text-details,.id--md-download-btn,.uploader--drop-over-label-text,.uploader--camera-label span,.id--done p.text-details,.id--done p.text-details b,.modal-p .id--form .id--other,.modal-p .id--form .id--other b,.settings-dialog .id--submitting,.settings-dialog .id--done-button,.settings-dialog .id--loadingmsg,.settings-dialog .id--cancel-lnk span',
      '.page-details-key,.page-details-title,.references-toggle-label,.id--references-empty,.id--references-error,.id--unlinked-label,.id--unlinked-empty,.id--unlinked-refresh,.id--references-truncated,.references-header-actions button,.property-editor-action,.property-editor-action-done,.property-editor-clear-row,.tasks-view-empty button,.tasks-view-fold-link,.empty-panel--recent-heading,.empty-state-copy,.table-view-empty-row,.records-view-empty-title,.records-view-empty-copy,.calendar-day-sheet-action,.calendar-mobile-agenda-action,.sync-status-lbl,.sync-label,.version-notification,.version-indicator,.toolbar--label,.statusbar-item .statusbar--kbd-label,.journal-day-actions button',
      '.modal-p .id--form .id--is-disabled p,.modal-p .id--form .id--is-disabled b,.modal-p .id--form .id--is-enabled b,.id--recovery-password-form .text-details,.id--mirror-how-it-works,.mirror-status-meta-open,.plugin-package-details .text-details.text-xsmall,.settings-users-header h1,.id--theme-install,.id--theme-save,.id--theme-reset,.id--first-collection-hint,.modal-p .id--self,.id--drop-label,.modal-p .id--button-label,.settings-dialog .id--ok-button span,.modal-dialog .id--ok-button span,.modal-dialog .id--cancel-lnk span,.id--submitting,.id--settings-core-update .text-details,.settings-theme-actions button,.settings-dialog .id--form .form-field .text-details,.settings-dialog .id--form .form-field label,.id--collection:has(+ .id--first-collection-hint) .id--db-label',
      settingsSlots,pageSlots,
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
    const skip='[contenteditable]:not([contenteditable=false]),textarea,pre,code,script,style,.modal-cm-editor,.cm-editor,.CodeMirror,.monaco-editor,.editor-content,.page-content,.item-text,.lineitem-text,.search-result,.user-card-email,.user-card-name,.settings-user-name,.settings-user-email,.recovery-card,.plugin-name,.plugin-description,.plugin-package-details h1,.plugin-package-details p,.mirror-review-path,.mirror-status-path,.mirror-review-item-title,.mirror-pre,.mirror-trace,.mirror-activity-log,.id--colltitle,.tasks-view-title,.tasks-view-location,.autocomplete--option-icon-content,.kbd,[data-var=email],[translate=no],.page-details-value,.page-prop-pill-value,.records-view-switcher-button[data-custom-view]:not([data-custom-view=""]),.settings-danger-row b,.uploader--filename,.mcp-list-label--ellipsis';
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
    const months='jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');
    const days='sun mon tue wed thu fri sat'.split(' ');
    const dayLabel=day=>'周'+'日一二三四五六'[days.indexOf(day.slice(0,3).toLowerCase())];
    function dateText(value){
      const s=value.trim();
      const day=s.match(/^(Sun|Mon|Tue|Wed|Thu|Fri|Sat)\.?$/i);
      if(day)return dayLabel(day[1]);
      const clock=s.match(/^(\d{1,2}:\d\d) (AM|PM)$/);
      if(clock)return (clock[2]==='AM'?'上午 ':'下午 ')+clock[1];
      const date=s.match(/^(?:(Sun|Mon|Tue|Wed|Thu|Fri|Sat)[, ]+)?(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\.?(?: (\d{1,2}))?(?:,? (\d{4}))?$/i);
      if(!date)return translate(value);
      const [,weekday,month,num,year]=date;
      return (year?year+'年':'')+(months.indexOf(month.slice(0,3).toLowerCase())+1)+'月'+(num?num+'日':'')+(weekday?' '+dayLabel(weekday):'');
    }
    function statusText(v){
      const s=v.trim();
      if(/^MCP server active/.test(s))return s.replace(/^MCP server active(?: on port (\d+))?/,(_,port)=>'MCP 服务器运行中'+(port?'，端口 '+port:''));
      if(/^(Current version|Desktop version):\s*\d/i.test(s))return s.replace(/^[^:]+:\s*/,'当前版本：');
      if(/^by .+ · (Global|Collection) plugin/.test(s))return s.replace(/^by (.+) · (Global|Collection) plugin/,(_,author,type)=>`作者：${author} · ${translate(type+' plugin')}`);
      return translate(v);
    }
    // Time and date slots never include editable titles. Preserve the configured week start.
    function weekdaySlot(e){
      const week=e.closest('.datepicker-weekdays');
      if(!week)return;
      const cells=[...week.querySelectorAll('.weekday')];
      const pattern=cells.map(n=>saved.get(n.firstChild)?.get('')?.[0]||n.textContent).join('');
      const offset='SMTWTFS'.repeat(2).indexOf(pattern);
      if(cells.length===7&&pattern.length===7&&offset>=0)cells.forEach((el,i)=>{
        if(el.childNodes.length===1&&el.firstChild.nodeType===3)update(el.firstChild,'',()=> '日一二三四五六'[(i+offset)%7]);
      });
    }
    function systemHint(v){
      if(/^Task due /.test(v))return '任务截止：'+v.slice(9).split(' — ').map(dateText).join(' 至 ');
      return v.replace(/^(Show|Hide) (\d+) backlinks?$/i,(_,a,n)=>(a.toLowerCase()==='show'?'显示 ':'隐藏 ')+n+' 条反向链接')
        .replace(/^(Collection options for )(.+)$/,(_,a,name)=>'集合选项：'+name)
        .replace(/(^|•\s*)(Click to collapse or expand|Hold ALT to zoom)$/i,(_,p,s)=>p+translate(s))
        .replace(/(^|>)([^<>]+)(?=<|$)/g,(_,p,t)=>p+translate(t));
    }
    const fields=new Map(Object.entries({title:'Title',created_at:'Created',updated_at:'Modified',banner:'Banner',parent_page:'Sub-page of',collection:'Collection',icon:'Icon',table:'Table'}));
    function fieldLabel(id,value){
      return fields.get(id)===value.trim()?translate(value):value;
    }
    function paint(e){
      if(e.closest(skip)||e.matches('.id--colltitle,.plugin-name,.user-card-name'))return;
      let allow=e.matches(fixed);
      const text=fn=>{for(const n of e.childNodes)if(n.nodeType===3)update(n,'',fn)};
      if(e.matches('.datepicker-weekdays .weekday')){weekdaySlot(e);return;}
      if(e.matches('.calendar-weekday-short')){
        const full=e.parentElement.querySelector('.calendar-weekday-full')?.textContent.trim();
        if(full&&/^星期[日一二三四五六]$/.test(translate(full)))text(()=>translate(full).slice(-1));
        return;
      }
      if(e.matches('.calendar-title,.calendar-agenda-title,.calendar-day-sheet-title,.datepicker-header .current-month,.calendar-weekday-full,.id--day-start-hour .id--db-label,.tasks-view-date-pill-label'))text(dateText);
      if(e.matches('.mcp-status span,.id--settings-desktop-version,.id--settings-desktop-version-line,.plugin-package-details .text-details.text-xsmall'))text(statusText);
      if(e.matches('.id--collection .id--db-label')){
        if(e.textContent.trim()==='First Collection'&&e.closest('.form-field')?.querySelector('.id--first-collection-hint')?.style.display!=='none')text(translate);
        return;
      }
      if(e.matches('.id--property-default-set')&&!/^(Filled-in|All|All properties)$/i.test(e.textContent.trim()))allow=false;
      if(e.matches('input[placeholder]')&&e.closest(controls))update(e,'placeholder',translate);
      if(e.matches('.id--other')&&e.closest('.id--form'))text(s=>s.trim()==='Enter'?'请输入':s);
      if(e.matches('.id--other b')&&e.textContent.trim()==='your')text(()=> '你自己的');
      if(e.matches('.lineitem-datetime,.link-menu-action,.lineitem-backlink-pill,.calendar-day-sheet-event-options,.page-prop-edit-button,.references-header-actions button,.references-card-open,.id--references-filter-toggle,.id--references-sort,.page-details-popover,.references-card-menu,.journal-day-nav button,.journal-day-actions button,.tasks-view-check,.id--task-open,.id--task-action,.tasks-view-scheduled,.toolbar--btn,.panel-bar--crumbnav-icon-disabled,.page-props-footer-add,.page-props-view-trigger')||e.closest(controls)&&!e.closest('.records-view-switcher-button,.page-prop-pill,.collection-settings-row-main,.sidebar-item-label')){
        for(const attr of ['data-tooltip','data-tooltip-html','aria-label','title'])if(e.hasAttribute(attr)&&!e.matches('.id--create-button'))update(e,attr,systemHint);
      }
      if(e.matches('.records-view-toolbar-actions .id--new-lbl'))text(newLabel);
      if(e.matches('.records-view-switcher-button[data-view] > span:not(.ti)')){
        const icon=e.parentElement.querySelector('.ti');
        const names={'ti-layout-board':'Gallery','ti-layout-kanban':'Board','ti-table':'Table','ti-calendar':'Calendar','ti-list':'List'};
        const type=Object.keys(names).find(c=>icon?.classList.contains(c));
        if(type&&e.textContent.trim()===names[type])text(translate);
        return;
      }
      if(e.matches('.table-view-header-cell .inline-flex-cell,.fields-table-row .collection-settings-row-label,.views-table-row .collection-settings-row-label')){
        const row=e.closest('.table-view-header-cell,.fields-table-row,.views-table-row,.records-view-switcher-button');
        text(s=>fieldLabel(row.dataset.fieldId||row.dataset.id||row.dataset.view,s));
        // The toolbar can be mounted before its sorted column exists.
        if(row.matches('.table-view-header-cell.is-sorted')){
          const label=row.closest('.panel')?.querySelector('.records-view-toolbar-actions .id--sort-field-label');
          for(const n of label?.childNodes||[]){
            const entry=saved.get(n)?.get('');
            if(!entry||entry[1]!==n.data||!entry[0].startsWith('Sort: '))continue;
            const next='排序：'+fieldLabel(row.dataset.fieldId,entry[0].slice(6));
            if(next!==n.data){entry[1]=next;n.data=next;}
          }
        }
        return;
      }
      if(e.matches('.records-view-toolbar-actions .id--sort-field-label'))text(s=>{
        if(!s.startsWith('Sort: '))return translate(s);
        const id=e.closest('.panel')?.querySelector('.table-view-header-cell.is-sorted')?.dataset.fieldId;
        return '排序：'+fieldLabel(id,s.slice(6));
      });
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
        const row=e.parentElement;
        const command=!!row.querySelector('.autocomplete--option-icon-command');
        if(menu?.querySelector('.datepicker-wrapper')&&/^Try: /.test(e.textContent.trim())){text(translate);return;}
        if(row.querySelector('.autocomplete--option-icon-content')&&!command&&mode!=='@')return;
        if(mode!=='@'&&command)allow=true;
        if(row.classList.contains('autocomplete-divider-heading')&&!/^(Create New|Task Queries|Doc Queries|Recent|Common filters|Suggestions|Commands|Actions|Properties Filter|Recents|Pinned searches|People|Search Results)$/i.test(e.textContent.trim()))allow=false;
        if(menu){
          const input=menu.querySelector('input');
          const ph=saved.get(input)?.get('placeholder')?.[0]||input?.placeholder||'';
          const label=e.textContent.trim();
          if(has('.ti-sort-ascending')&&has('.ti-sort-descending')&&/^(rename|freeze column|unfreeze column|wrap text|don't wrap text|edit property|sort ascending|sort descending|hide column)$/.test(key(label)))allow=true;
          if(has('.ti-arrow-back-up')&&has('.ti-arrow-forward-up')&&/^(Undo|Redo|Back|Forward)$/.test(label))allow=true;
          if(/^Sort by property/i.test(ph)&&((icon('grip-vertical')&&label==='Manual')||(icon('clock-edit')&&label==='Modified')||(icon('clock-plus')&&label==='Created')||(icon('abc')&&label==='Title')))allow=true;
          if(has('.ti-sort-a-z')&&has('.ti-clock')&&(has('.ti-eye')||has('.ti-eye-off')))allow=true;
          if(has('.ti-calendar-due')&&has('.ti-file')&&has('.ti-list')&&/^(Date|Page|Person|None)$/.test(label))allow=true;
          if(menu.matches('.tasks-view-person-picker')&&/^(Me or Unassigned|Anyone|Unassigned|Me)$/.test(label)&&!row.querySelector('.tasks-view-menu-avatar'))allow=true;
          if(row.querySelector('.ti')&&/^(Complete task|Reopen task|Assign to me|Unassign me|Unassign everyone|Change assignees|Delete task|Add to collection|Clear carried-over value|Schedule for today|Schedule for tomorrow|Clear value|Edit property|Clear date|Hide backlink filter|Refresh backlink search|Open link|Edit link title|Edit URL|Copy link|Open image|Download image|Resize image|File info|Download file|Link to Line|Link to page|Link to new page|More collections|Edit Properties|Rename view|Delete view|Copy View Link|Show properties|Restore from Trash|Delete permanently|Add column|Insert Column Left|Insert Column Right|Delete Column|Insert Row Above|Insert Row Below|Delete Row|Open Aside)$/i.test(key(label)))allow=true;
          if(/^(Select hour|Select day|Select format)/i.test(ph)){text(dateText);return;}
          if(/^(Select style|Select sort direction|Search view types|Search property types|Search display modes|Search actions|Select grouping|Select number format|Search colors|Search commands?|Search result commands)/i.test(ph))allow=true;
          if(/^(Read Only|Read & Write|Off|Tool Mode|Script Mode)$/i.test(label)&&(/Read Only|只读/.test(menu.textContent)&&/Read & Write|读写/.test(menu.textContent)||/Tool Mode|工具模式/.test(menu.textContent)&&/Script Mode|脚本模式/.test(menu.textContent)))allow=true;
          if(/^(Show compact|Show as table|Property display settings…|Property display settings\.\.\.)$/.test(label)&&has('.ti-settings'))allow=true;
          if(/^(Sort ascending|Sort descending|Manual order \(drag to reorder\)|Hide column|Resort|Edit Properties|Add properties\.\.\.)$/i.test(label)&&/Sort ascending|升序排列|Sort descending|降序排列|Manual order|手动排序/.test(menu.textContent))allow=true;
          if(/^(Show Backlinks|Hide Backlinks|Sort backlinks|Find unlinked mentions|Filter backlinks|Backlink view options|Show All Properties|Show Default Properties|Hide Properties Section|Show Properties Section|Copy View Link|Split this panel|Page details|Show Page Details|Pin Page|Unpin Page|View this panel|Hide Views|Open Panels|Panel Options|Show more|Show fewer|Show icons from|Show compact)$/i.test(key(label))&&row.querySelector('.ti'))allow=true;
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
            if(!prev&&!command&&!row.classList.contains('autocomplete-divider-heading'))allow=false;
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
      if(e.matches('.tasks-view-group-toggle > span'))allow=/^(Today|Tomorrow|Yesterday|Overdue|Later|Earlier|Earlier this week|Upcoming|No date|No due date|This week|Next week|Last week)$/i.test(e.textContent.trim());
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
