import { useEffect, useState } from 'react'

const portalUrl = 'https://supplier.yanwenexpress.com/'
const mapHelpUrl = 'https://yw-helper.yanwenexpress.com/maphelp.html?lang=zh'

const languageOptions = [
  { id: 'zh', label: '中文', htmlLang: 'zh-CN' },
  { id: 'en', label: 'English', htmlLang: 'en' },
  { id: 'es', label: 'Español', htmlLang: 'es' },
]

const uiCopy = {
  zh: {
    guide: '操作指南', openMenu: '打开教程目录', closeMenu: '关闭教程目录', navLabel: '教程目录', navAria: '供应商门户教程目录',
    version: '版本', vendor: '供应商端', expand: '放大', viewLarge: '放大查看', closeImage: '关闭大图', currentLanguage: '当前语言',
    modules: { delivery: '派送管理', labor: '劳务管理', finance: '财务管理', merchant: '商户管理' },
  },
  en: {
    guide: 'Operation Guide', openMenu: 'Open guide menu', closeMenu: 'Close guide menu', navLabel: 'GUIDE MENU', navAria: 'Supplier portal guide menu',
    version: 'VERSION', vendor: 'SUPPLIER PORTAL', expand: 'Enlarge', viewLarge: 'Enlarge image', closeImage: 'Close image', currentLanguage: 'Current language',
    modules: { delivery: 'Delivery Management', labor: 'Labor Management', finance: 'Financial Management', merchant: 'Merchant Management' },
  },
  es: {
    guide: 'Guía de uso', openMenu: 'Abrir menú de la guía', closeMenu: 'Cerrar menú de la guía', navLabel: 'MENÚ DE LA GUÍA', navAria: 'Menú de la guía del portal de proveedores',
    version: 'VERSIÓN', vendor: 'PORTAL DE PROVEEDORES', expand: 'Ampliar', viewLarge: 'Ampliar imagen', closeImage: 'Cerrar imagen', currentLanguage: 'Idioma actual',
    modules: { delivery: 'Gestión de entregas', labor: 'Gestión laboral', finance: 'Gestión financiera', merchant: 'Gestión de comerciantes' },
  },
}

const chapterSets = {
  zh: [
    { id: 'login', number: '01', title: '网站登陆' },
    { id: 'quotation', number: '02', title: '报价管理', status: '暂停' },
    { id: 'forecast', number: '03', title: '货量预测' },
    { id: 'sorting', number: '04', title: '分箱管理', subitems: [
      { id: 'sorting-archive', label: '4.1　分箱档案' },
      { id: 'sorting-split', label: '4.1.1　拆分', nested: true, featured: true, icon: 'split' },
      { id: 'sorting-split-point', label: '按点拆分', deep: true },
      { id: 'sorting-split-map', label: '按地图拆分', deep: true },
      { id: 'sorting-route', label: '4.1.2　路线规划', nested: true, featured: true, icon: 'route' },
      { id: 'sorting-route-direction', label: '更改起始结束方位', deep: true },
      { id: 'sorting-route-order', label: '重新画区块派送', deep: true },
      { id: 'sorting-route-save', label: '保存方案', deep: true },
      { id: 'sorting-route-fence', label: '围栏具体操作指导', deep: true },
      { id: 'sorting-statistics', label: '4.2　子分箱配送统计' },
    ] },
    { id: 'drivers', number: '05', title: '司机管理', subitems: [
      { id: 'driver-add', label: '5.1　如何添加司机' },
      { id: 'driver-edit', label: '5.2　如何编辑司机' },
    ] },
    { id: 'shipments', number: '06', title: '运单统计', subitems: [
      { id: 'return-orders', label: '6.1　待反仓运单查询' },
    ] },
    { id: 'tickets', number: '07', title: '工单管理', subitems: [
      { id: 'pod-orders', label: '7.1　POD工单' },
      { id: 'tracking-orders', label: '7.2　查件工单' },
      { id: 'complaint-orders', label: '7.3　客诉工单' },
    ] },
  ],
  en: [
    { id: 'login', number: '01', title: 'Website Login' },
    { id: 'quotation', number: '02', title: 'Quotation Management' },
    { id: 'forecast', number: '03', title: 'Forecast' },
    { id: 'sorting', number: '04', title: 'Block Management' },
    { id: 'drivers', number: '05', title: 'Driver Management' },
    { id: 'shipments', number: '06', title: 'Waybill Statistics' },
    { id: 'tickets', number: '07', title: 'Work Order Management', subitems: [
      { id: 'pod-orders', label: '7.1　POD Work Order' },
      { id: 'tracking-orders', label: '7.2　Inquiry Ticket' },
      { id: 'complaint-orders', label: '7.3　Complaint Order' },
    ] },
  ],
  es: [
    { id: 'login', number: '01', title: 'Inicio de sesión' },
    { id: 'quotation', number: '02', title: 'Cotizaciones' },
    { id: 'forecast', number: '03', title: 'Pronóstico' },
    { id: 'sorting', number: '04', title: 'Gestión de bloques' },
    { id: 'drivers', number: '05', title: 'Gestión de conductores' },
    { id: 'shipments', number: '06', title: 'Estadísticas de envíos' },
    { id: 'tickets', number: '07', title: 'Gestión de órdenes de trabajo', subitems: [
      { id: 'pod-orders', label: '7.1　Orden de trabajo POD' },
      { id: 'tracking-orders', label: '7.2　Consulta de paquetes' },
      { id: 'complaint-orders', label: '7.3　Orden de queja' },
    ] },
  ],
}

const workOrderContent = {
  zh: {
    pod: 'POD工单',
    inquiry: {
      title: '查件工单', badge: '7 天倒计时', notice: '若未在 7 天内处理或处理未通过，将进入客诉工单罚款；若在 7 天内处理完成且通过审核，可以减免扣罚。',
      sections: [
        { title: '查件工单入口', image: 'inquiry-entry.png' },
        { title: '如何处理查件工单', image: 'inquiry-process.png' },
        { title: '如何批量处理查件工单', image: 'inquiry-batch.png' },
      ],
    },
    complaint: {
      title: '客诉工单', badge: '3 天倒计时', notice: '3 天内未处理或处理不通过，将直接执行罚款。',
      sections: [
        { title: '客诉工单入口', image: 'complaint-entry.png' },
        { title: '如何处理客诉工单', image: 'complaint-process.png' },
        { title: '如何批量处理客诉工单', image: 'complaint-batch.png' },
      ],
    },
  },
  en: {
    pod: 'POD Work Order',
    inquiry: {
      title: 'Inquiry Ticket', badge: '7-day deadline', notice: 'Inquiry tickets have a 7-day deadline. Unresolved tickets will become complaint tickets subject to penalties. Penalties may be waived if resolved and approved within 7 days.',
      sections: [
        { title: 'How to Access Inquiry Tickets', image: 'inquiry-en-entry.png' },
        { title: 'How to Process Inquiry Tickets', image: 'inquiry-en-process.png' },
        { title: 'How to Process Inquiry Tickets in Bulk', image: 'inquiry-en-batch.png' },
      ],
    },
    complaint: {
      title: 'Complaint Order', badge: '3-day deadline', notice: 'Complaint orders have a 3-day deadline. Penalties will be applied directly if tickets are not resolved within 3 days or fail review.',
      sections: [
        { title: 'How to Access Complaint Order', image: 'complaint-en-entry.png' },
        { title: 'How to Appeal Complaint Order', image: 'complaint-en-process.png' },
        { title: 'How to Appeal Complaint Order in Bulk', image: 'complaint-en-batch.png' },
      ],
    },
  },
  es: {
    pod: 'Orden de trabajo POD',
    inquiry: {
      title: 'Consulta de paquetes', badge: 'Plazo de 7 días', notice: 'Las consultas de paquetes tienen un plazo de 7 días. Si no se resuelven a tiempo, pasarán a ser quejas sujetas a multas. Las multas podrán eximirse si se resuelven y aprueban dentro de los 7 días.',
      sections: [
        { title: 'Cómo acceder a los tickets de consulta de paquetes', image: 'inquiry-es-entry.png' },
        { title: 'Cómo procesar consultas de paquetes', image: 'inquiry-es-process.png' },
        { title: 'Cómo procesar múltiples consultas de paquetes a la vez', image: 'inquiry-es-batch.png' },
      ],
    },
    complaint: {
      title: 'Orden de queja', badge: 'Plazo de 3 días', notice: 'Las órdenes de queja tienen un plazo de 3 días. Si no se resuelven dentro de este plazo o no son aprobadas, se aplicará una multa directamente.',
      sections: [
        { title: 'Cómo acceder a los tickets de Orden de queja', image: 'complaint-es-entry.png' },
        { title: 'Cómo procesar Orden de queja', image: 'complaint-es-process.png' },
        { title: 'Cómo procesar múltiples Orden de queja a la vez', image: 'complaint-es-batch.png' },
      ],
    },
  },
}

const merchantContent = {
  zh: { sections: [
    { id: 'merchant-create', index: '1.1', title: '新建用户', images: ['merchant-zh-users.png', 'merchant-zh-create.png'] },
    { id: 'merchant-edit', index: '1.2', title: '编辑或删除用户', images: ['merchant-zh-edit.png'] },
  ] },
  en: { sections: [
    { id: 'merchant-create', index: '1.1', title: 'Create User', images: ['merchant-en-users.png', 'merchant-en-create.png'] },
    { id: 'merchant-edit', index: '1.2', title: 'Edit or Delete User', images: ['merchant-en-edit.png'] },
  ] },
  es: { sections: [
    { id: 'merchant-create', index: '1.1', title: 'Crear usuario', images: ['merchant-es-users.png', 'merchant-es-create.png'] },
    { id: 'merchant-edit', index: '1.2', title: 'Editar o eliminar usuario', images: ['merchant-es-edit.png'] },
  ] },
}

const laborContent = {
  zh: {
    quotation: { badge: '暂停', notice: '报价管理功能暂时关闭，开启时间另行通知！' },
    hours: { id: 'labor-hours', index: '2.1', title: '工时填报', images: ['labor-zh-entry.png', 'labor-zh-form.png'] },
  },
  en: {
    quotation: { badge: 'Paused', notice: 'The quotation management function is temporarily closed. The opening time will be announced separately.' },
    hours: { id: 'labor-hours', index: '2.1', title: 'Work Hours Entry', images: ['labor-en-entry.png', 'labor-en-form.png'] },
  },
  es: {
    quotation: { badge: 'Pausado', notice: 'La función de gestión de presupuestos está temporalmente desactivada. El horario de reapertura se anunciará próximamente.' },
    hours: { id: 'labor-hours', index: '2.1', title: 'Registro de horas', images: ['labor-es-entry.png', 'labor-es-form.png'] },
  },
}

const laborChapterSets = {
  zh: [
    { id: 'labor-quotation', number: '01', title: '报价管理', status: '暂停' },
    { id: 'labor-management', number: '02', title: '劳务管理', subitems: [{ id: 'labor-hours', label: '2.1　工时填报' }] },
  ],
  en: [
    { id: 'labor-quotation', number: '01', title: 'Quotation Management', status: 'Paused' },
    { id: 'labor-management', number: '02', title: 'Labor Management', subitems: [{ id: 'labor-hours', label: '2.1　Work Hours Entry' }] },
  ],
  es: [
    { id: 'labor-quotation', number: '01', title: 'Cotizaciones', status: 'Pausado' },
    { id: 'labor-management', number: '02', title: 'Gestión laboral', subitems: [{ id: 'labor-hours', label: '2.1　Registro de horas' }] },
  ],
}

function Icon({ name, size = 20 }) {
  const icons = {
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    chevron: <path d="m7 10 5 5 5-5"/>,
    modules: <><rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/></>,
    languageMark: <><path d="M4 4.5h8.5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-3.5 2v-2H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z"/><path d="M6 8h5M8.5 6.5V8M6.5 12c1.7-.7 2.8-2 3.5-4"/><path d="M13.5 10H20a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1l-2.5 1.5V20h-3a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z"/><path d="m14 17 2-4 2 4M15 15.5h2"/></>,
    split: <><path d="M6 3v5a4 4 0 0 0 4 4h8"/><path d="M10 12a4 4 0 0 0-4 4v5"/><path d="m15 9 3 3-3 3"/></>,
    route: <><circle cx="5" cy="18" r="2"/><circle cx="18" cy="5" r="2"/><path d="M7 18h3a3 3 0 0 0 3-3V9a4 4 0 0 1 4-4"/></>,
    expand: <><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/></>,
    external: <><path d="M15 4h5v5M13 11l7-7"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
}

function Topbar({ activeModule, setActiveModule, language, onLanguageChange, ui, onOpenMenu }) {
  const [languageOpen, setLanguageOpen] = useState(false)
  const [moduleOpen, setModuleOpen] = useState(false)
  const currentLanguage = languageOptions.find((item) => item.id === language)
  const modules = Object.entries(ui.modules)
  const activeModuleIndex = modules.findIndex(([id]) => id === activeModule)
  return <header className="topbar">
    <div className="topbar__brand">
      <button className="menu-button" onClick={onOpenMenu} aria-label={ui.openMenu}><Icon name="menu"/></button>
      <span className="logo-mark">YW</span>
      <span><strong>Supplier Portal</strong><small>{ui.guide}</small></span>
    </div>
    <div className="mode-switch" aria-label={ui.navAria} style={{ '--active-index': activeModuleIndex }}>
      <span className="mode-switch__indicator" aria-hidden="true"/>
      {modules.map(([id, label]) => <button key={id} className={activeModule === id ? 'is-active' : ''} onClick={() => setActiveModule(id)}>{label}</button>)}
    </div>
    <div className="mobile-module-picker">
      <button className="mobile-module-button" aria-haspopup="menu" aria-expanded={moduleOpen} onClick={() => { setLanguageOpen(false); setModuleOpen((value) => !value) }}>
        <span className="mobile-module-button__mark"><Icon name="modules" size={18}/></span>
        <span>{ui.modules[activeModule]}</span>
        <Icon name="chevron" size={15}/>
      </button>
      {moduleOpen && <div className="mobile-module-menu" role="menu">
        {modules.map(([id, label]) => <button key={id} role="menuitemradio" aria-checked={activeModule === id} className={activeModule === id ? 'is-active' : ''} onClick={() => { setActiveModule(id); setModuleOpen(false) }}><span>{label}</span>{activeModule === id && <strong>✓</strong>}</button>)}
      </div>}
    </div>
    <div className="language-picker">
      <button className="language-button" aria-haspopup="menu" aria-expanded={languageOpen} aria-label={`${ui.currentLanguage}：${currentLanguage.label}`} onClick={() => { setModuleOpen(false); setLanguageOpen((value) => !value) }}>
        <span className="custom-language-icon"><Icon name="languageMark" size={22}/></span><span>{currentLanguage.label}</span><Icon name="chevron" size={15}/>
      </button>
      {languageOpen && <div className="language-menu" role="menu">
        {languageOptions.map((option) => <button key={option.id} role="menuitemradio" aria-checked={language === option.id} className={language === option.id ? 'is-active' : ''} onClick={() => { onLanguageChange(option.id); setLanguageOpen(false) }}><span>{option.label}</span>{language === option.id && <strong>✓</strong>}</button>)}
      </div>}
    </div>
  </header>
}

function Sidebar({ open, onClose, activeModule, activeId, activeSectionId, setActiveId, setActiveSectionId, navigationChapters, moduleSections, ui }) {
  function selectChapter(id) {
    setActiveId(id)
    setActiveSectionId(null)
    onClose()
    window.requestAnimationFrame(() => document.getElementById(`chapter-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }
  function selectSection(chapterId, sectionId) {
    setActiveId(chapterId)
    setActiveSectionId(sectionId)
    onClose()
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })))
  }
  function selectModule() {
    setActiveSectionId(null)
    onClose()
    window.requestAnimationFrame(() => document.getElementById(`module-${activeModule}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }
  function selectModuleSection(sectionId) {
    setActiveSectionId(sectionId)
    onClose()
    window.requestAnimationFrame(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }
  return <>
    <aside className={`sidebar ${open ? 'sidebar--open' : ''}`}>
      <button className="sidebar__close" onClick={onClose} aria-label={ui.closeMenu}><Icon name="close"/></button>
      <p className="nav-label">{ui.navLabel}</p>
      <nav className="chapter-list" aria-label={ui.navAria}>
        {navigationChapters ? navigationChapters.map((chapter) => <div key={chapter.id}>
          <button className={`chapter-item ${activeId === chapter.id && !activeSectionId ? 'chapter-item--active' : ''}`} onClick={() => selectChapter(chapter.id)}>
            <span>{chapter.number}</span><strong>{chapter.title}</strong>{chapter.status && <em>{chapter.status}</em>}
          </button>
          {chapter.subitems && <div className="chapter-subitems">
            {chapter.subitems.map((item) => <button className={`${item.nested ? 'is-nested ' : ''}${item.deep ? 'is-deep ' : ''}${item.featured ? 'is-featured ' : ''}${activeSectionId === item.id ? 'is-active' : ''}`} aria-current={activeSectionId === item.id ? 'location' : undefined} key={item.id} onClick={() => selectSection(chapter.id, item.id)}>{item.icon && <span className="chapter-subitem__icon"><Icon name={item.icon} size={16}/></span>}<span>{item.label}</span></button>)}
          </div>}
        </div>) : <div>
          <button className={`chapter-item ${!activeSectionId ? 'chapter-item--active' : ''}`} onClick={selectModule}><span>01</span><strong>{ui.modules[activeModule]}</strong></button>
          {moduleSections.length > 0 && <div className="chapter-subitems">
            {moduleSections.map((section) => <button className={activeSectionId === section.id ? 'is-active' : ''} aria-current={activeSectionId === section.id ? 'location' : undefined} key={section.id} onClick={() => selectModuleSection(section.id)}><span>{section.index}　{section.title}</span></button>)}
          </div>}
        </div>}
      </nav>
      <div className="sidebar__version"><span>{ui.version}</span><strong>2026.12</strong></div>
    </aside>
    {open && <button className="overlay" onClick={onClose} aria-label={ui.closeMenu}/>} 
  </>
}

function PageHeading({ chapter, ui }) {
  return <header className="page-heading"><span className="chapter-circle">{Number(chapter.number)}</span><div><small>{ui.vendor}</small><h1>{chapter.title}</h1></div></header>
}

function Screenshot({ src, alt, ui, number = '01' }) {
  const [open, setOpen] = useState(false)
  return <>
    <button className="screenshot-card" onClick={() => setOpen(true)} aria-label={`${ui.viewLarge}：${alt}`}><span className="screenshot-card__number">{number}</span><img src={src} alt={alt}/><span className="screenshot-card__expand"><Icon name="expand" size={16}/>{ui.expand}</span></button>
    {open && <div className="lightbox" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(false)}><button className="lightbox__close" onClick={() => setOpen(false)} aria-label={ui.closeImage}><Icon name="close"/></button><img src={src} alt={alt} onClick={(event) => event.stopPropagation()}/></div>}
  </>
}

function SubsectionHeading({ index, children }) {
  return <div className="subsection-heading"><span>{index}</span><h2>{children}</h2></div>
}

function LoginChapter({ ui }) {
  return <section className="guide-section guide-section--first"><div className="portal-entry"><span className="portal-entry__icon"><Icon name="external" size={21}/></span><span className="portal-entry__text"><small>供应商门户</small><strong>supplier.yanwenexpress.com</strong></span><a href={portalUrl} target="_blank" rel="noreferrer">进入网站<Icon name="external" size={15}/></a></div><Screenshot src="/guides/login.png" alt="供应商门户登录页面操作说明" ui={ui}/></section>
}

function QuotationChapter() {
  return <section className="guide-section guide-section--first"><div className="status-notice"><span>暂停</span><strong>报价管理功能暂时关闭，开启时间另行通知！</strong></div></section>
}

function ForecastChapter({ ui }) {
  return <section className="guide-section guide-section--first"><Screenshot src="/guides/volume-forecast.png" alt="货量预测页面" ui={ui}/></section>
}

function SortingChapter({ ui }) {
  return <>
    <section className="guide-section guide-section--first anchor-section" id="sorting-archive">
      <SubsectionHeading index="4.1">分箱档案</SubsectionHeading>
      <div id="sorting-split" className="task-section anchor-section">
        <SubsectionHeading index="4.1.1">拆分</SubsectionHeading>
        <div className="video-tutorial anchor-section" id="sorting-split-point"><h3>按点拆分</h3><div className="video-card"><video className="guide-video" controls preload="metadata" playsInline aria-label="按点拆分操作视频"><source src="/guides/split-by-point.m4v" type="video/mp4"/></video></div></div>
        <div className="video-tutorial anchor-section" id="sorting-split-map"><h3>按地图拆分</h3><div className="video-card"><video className="guide-video" controls preload="metadata" playsInline aria-label="按地图拆分操作视频"><source src="/guides/split-tutorial.m4v" type="video/mp4"/></video></div></div>
      </div>
      <div id="sorting-route" className="task-section anchor-section">
        <SubsectionHeading index="4.1.2">路线规划</SubsectionHeading>
        <div className="video-tutorial anchor-section" id="sorting-route-direction"><h3>如何更改派送路线的起始结束方位</h3><div className="video-card"><video className="guide-video" controls preload="metadata" playsInline aria-label="如何更改派送路线的起始结束方位操作视频"><source src="/guides/route-planning-tutorial.m4v" type="video/mp4"/></video></div></div>
        <div className="video-tutorial anchor-section" id="sorting-route-order"><h3>重新画区块派送</h3><div className="video-card"><video className="guide-video" controls preload="metadata" playsInline aria-label="重新画区块派送操作视频"><source src="/guides/route-planning-blocks.m4v" type="video/mp4"/></video></div></div>
        <div className="video-tutorial anchor-section" id="sorting-route-save"><h3>如何保存方案</h3><div className="video-card"><video className="guide-video" controls preload="metadata" playsInline aria-label="如何保存方案操作视频"><source src="/guides/route-planning-save.m4v" type="video/mp4"/></video></div></div>
        <div className="video-tutorial anchor-section" id="sorting-route-fence"><h3>围栏具体操作指导</h3><a className="external-guide-card" href={mapHelpUrl} target="_blank" rel="noreferrer"><span className="external-guide-card__icon"><Icon name="external" size={24}/></span><span className="external-guide-card__copy"><small>在线操作指导</small><strong>打开围栏具体操作指导</strong></span><span className="external-guide-card__action">查看指导<Icon name="external" size={16}/></span></a></div>
      </div>
    </section>
    <section className="guide-section anchor-section" id="sorting-statistics"><SubsectionHeading index="4.2">子分箱配送统计</SubsectionHeading><Screenshot src="/guides/sorting-subbox-statistics.png" alt="子分箱配送统计页面" number="01" ui={ui}/></section>
  </>
}

function DriversChapter({ ui }) {
  return <><section className="guide-section guide-section--first"><Screenshot src="/guides/driver-list.png" alt="司机档案列表" number="01" ui={ui}/></section><section className="guide-section anchor-section" id="driver-add"><SubsectionHeading index="5.1">如何添加司机</SubsectionHeading><Screenshot src="/guides/driver-add.png" alt="添加司机操作步骤" number="02" ui={ui}/></section><section className="guide-section anchor-section" id="driver-edit"><SubsectionHeading index="5.2">如何编辑司机</SubsectionHeading><Screenshot src="/guides/driver-edit.png" alt="编辑司机操作步骤" number="03" ui={ui}/></section></>
}

function ShipmentsChapter({ ui }) {
  return <section className="guide-section guide-section--first anchor-section" id="return-orders"><SubsectionHeading index="6.1">待反仓运单查询</SubsectionHeading><Screenshot src="/guides/return-orders.png" alt="待反仓运单查询页面" number="01" ui={ui}/></section>
}

function WorkOrderGroup({ type, data, ui }) {
  const ids = type === 'inquiry' ? ['inquiry-entry', 'inquiry-process', 'inquiry-batch'] : ['complaint-entry', 'complaint-process', 'complaint-batch']
  const parentId = type === 'inquiry' ? 'tracking-orders' : 'complaint-orders'
  const baseIndex = type === 'inquiry' ? '7.2' : '7.3'
  return <section className="guide-section anchor-section" id={parentId}><SubsectionHeading index={baseIndex}>{data.title}</SubsectionHeading><div className={`deadline-notice ${type === 'complaint' ? 'deadline-notice--urgent' : ''}`}><strong>{data.badge}</strong><span>{data.notice}</span></div>{data.sections.map((section, index) => <div className="task-section anchor-section" id={ids[index]} key={section.image}><SubsectionHeading index={`${baseIndex}.${index + 1}`}>{section.title}</SubsectionHeading><Screenshot src={`/guides/${section.image}`} alt={section.title} number={`0${index + 1}`} ui={ui}/></div>)}</section>
}

function TicketsChapter({ language, ui }) {
  const data = workOrderContent[language]
  return <><section className={`guide-section guide-section--first anchor-section ${language === 'zh' ? '' : 'title-only-section'}`} id="pod-orders"><SubsectionHeading index="7.1">{data.pod}</SubsectionHeading>{language === 'zh' && <div className="screenshot-stack"><Screenshot src="/guides/pod-orders.png" alt="POD工单页面" number="01" ui={ui}/><Screenshot src="/guides/pod-appeal.png" alt="POD工单申诉页面" number="02" ui={ui}/></div>}</section><WorkOrderGroup type="inquiry" data={data.inquiry} ui={ui}/><WorkOrderGroup type="complaint" data={data.complaint} ui={ui}/></>
}

function MerchantChapter({ language, ui }) {
  const sections = merchantContent[language].sections
  return <>{sections.map((section, sectionIndex) => {
    const numberOffset = sections.slice(0, sectionIndex).reduce((total, item) => total + item.images.length, 0)
    return <section className={`guide-section anchor-section ${sectionIndex === 0 ? 'guide-section--first' : ''}`} id={section.id} key={section.id}><SubsectionHeading index={section.index}>{section.title}</SubsectionHeading><div className="screenshot-stack">{section.images.map((image, imageIndex) => <Screenshot src={`/guides/${image}`} alt={section.title} number={`0${numberOffset + imageIndex + 1}`} ui={ui} key={image}/>)}</div></section>
  })}</>
}

function LaborChapter({ language, ui }) {
  const section = laborContent[language].hours
  return <section className="guide-section guide-section--first anchor-section" id={section.id}><SubsectionHeading index={section.index}>{section.title}</SubsectionHeading><div className="screenshot-stack">{section.images.map((image, imageIndex) => <Screenshot src={`/guides/${image}`} alt={section.title} number={`0${imageIndex + 1}`} ui={ui} key={image}/>)}</div></section>
}

function LaborQuotationChapter({ language }) {
  const quotation = laborContent[language].quotation
  return <section className="guide-section guide-section--first"><div className="status-notice"><span>{quotation.badge}</span><strong>{quotation.notice}</strong></div></section>
}

function ChapterContent({ id, language, ui }) {
  if (id === 'tickets') return <TicketsChapter language={language} ui={ui}/>
  if (language !== 'zh') return <div className="empty-section" aria-hidden="true"/>
  if (id === 'login') return <LoginChapter ui={ui}/>
  if (id === 'quotation') return <QuotationChapter/>
  if (id === 'forecast') return <ForecastChapter ui={ui}/>
  if (id === 'sorting') return <SortingChapter ui={ui}/>
  if (id === 'drivers') return <DriversChapter ui={ui}/>
  return <ShipmentsChapter ui={ui}/>
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeModule, setActiveModule] = useState('delivery')
  const [activeId, setActiveId] = useState('login')
  const [activeSectionId, setActiveSectionId] = useState(null)
  const [language, setLanguage] = useState('zh')
  const ui = uiCopy[language]
  const chapters = chapterSets[language]
  const laborChapters = laborChapterSets[language]
  const merchantSections = merchantContent[language].sections
  const navigationChapters = activeModule === 'delivery' ? chapters : activeModule === 'labor' ? laborChapters : null
  const moduleSections = activeModule === 'merchant' ? merchantSections : []
  const laborDisplayChapters = [laborChapters.find((chapter) => chapter.id === 'labor-management'), laborChapters.find((chapter) => chapter.id === 'labor-quotation')].filter(Boolean)

  useEffect(() => {
    document.documentElement.lang = languageOptions.find((item) => item.id === language).htmlLang
  }, [language])

  useEffect(() => {
    const moduleIds = ['delivery', 'labor', 'finance', 'merchant']

    function syncScrollPosition() {
      const trackingLine = window.innerWidth <= 900 ? 168 : 118
      let currentModule = moduleIds[0]
      for (const moduleId of moduleIds) {
        const module = document.getElementById(`module-${moduleId}`)
        if (module && module.getBoundingClientRect().top <= trackingLine) currentModule = moduleId
      }

      const currentChapters = currentModule === 'delivery' ? chapters : currentModule === 'labor' ? laborDisplayChapters : []
      let currentChapterId = currentChapters[0]?.id ?? null
      for (const chapter of currentChapters) {
        const chapterElement = document.getElementById(`chapter-${chapter.id}`)
        if (chapterElement && chapterElement.getBoundingClientRect().top <= trackingLine) currentChapterId = chapter.id
      }

      let currentSectionId = null
      const sectionIds = currentModule === 'merchant'
        ? merchantSections.map((section) => section.id)
        : currentChapters.find((chapter) => chapter.id === currentChapterId)?.subitems?.map((item) => item.id) ?? []
      for (const sectionId of sectionIds) {
        const section = document.getElementById(sectionId)
        if (section && section.getBoundingClientRect().top <= trackingLine) currentSectionId = sectionId
      }

      setActiveModule((current) => current === currentModule ? current : currentModule)
      if (currentChapterId) setActiveId((current) => current === currentChapterId ? current : currentChapterId)
      setActiveSectionId((current) => current === currentSectionId ? current : currentSectionId)
    }

    const frame = window.requestAnimationFrame(syncScrollPosition)
    window.addEventListener('scroll', syncScrollPosition, { passive: true })
    window.addEventListener('resize', syncScrollPosition)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', syncScrollPosition)
      window.removeEventListener('resize', syncScrollPosition)
    }
  }, [language])

  function changeLanguage(nextLanguage) {
    setLanguage(nextLanguage)
    if (activeModule === 'delivery') setActiveId(nextLanguage === 'zh' ? 'login' : 'tickets')
    setActiveSectionId(null)
    setSidebarOpen(false)
    const targetId = activeModule === 'delivery' && nextLanguage !== 'zh' ? 'chapter-tickets' : `module-${activeModule}`
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })))
  }

  function changeModule(nextModule) {
    setActiveModule(nextModule)
    if (nextModule === 'labor') setActiveId('labor-management')
    if (nextModule === 'delivery' && activeId.startsWith('labor-')) setActiveId(language === 'zh' ? 'login' : 'tickets')
    setActiveSectionId(null)
    window.requestAnimationFrame(() => document.getElementById(`module-${nextModule}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  return <div className="app-shell"><Topbar activeModule={activeModule} setActiveModule={changeModule} language={language} onLanguageChange={changeLanguage} ui={ui} onOpenMenu={() => setSidebarOpen(true)}/><Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeModule={activeModule} activeId={activeId} activeSectionId={activeSectionId} setActiveId={setActiveId} setActiveSectionId={setActiveSectionId} navigationChapters={navigationChapters} moduleSections={moduleSections} ui={ui}/><main className="main-content" id="main-content"><div className="content-wrap">
    <section className="continuous-module" id="module-delivery">
      {chapters.map((chapter) => <article className="continuous-chapter" id={`chapter-${chapter.id}`} key={chapter.id}><PageHeading chapter={chapter} ui={ui}/><ChapterContent id={chapter.id} language={language} ui={ui}/></article>)}
    </section>
    <section className="continuous-module" id="module-labor">
      {laborDisplayChapters.map((chapter) => <article className="continuous-chapter" id={`chapter-${chapter.id}`} key={chapter.id}><PageHeading chapter={chapter} ui={ui}/>{chapter.id === 'labor-management' ? <LaborChapter language={language} ui={ui}/> : <LaborQuotationChapter language={language}/>}</article>)}
    </section>
    <section className="continuous-module" id="module-finance"><article className="continuous-chapter"><PageHeading chapter={{ number: '01', title: ui.modules.finance }} ui={ui}/><div className="empty-section" aria-hidden="true"/></article></section>
    <section className="continuous-module" id="module-merchant"><article className="continuous-chapter"><PageHeading chapter={{ number: '01', title: ui.modules.merchant }} ui={ui}/><MerchantChapter language={language} ui={ui}/></article></section>
  </div></main></div>
}
