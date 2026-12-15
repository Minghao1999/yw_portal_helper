import { useEffect, useState } from 'react'

const portalUrl = 'https://supplier.yanwenexpress.com/'
const mapHelpUrls = {
  zh: 'https://yw-helper.yanwenexpress.com/maphelp.html?lang=zh',
  en: 'https://yw-helper.yanwenexpress.com/maphelp.html?lang=en',
  es: 'https://yw-helper.yanwenexpress.com/maphelp.html?lang=es',
}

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
    { id: 'sorting', number: '04', title: 'Block Management', subitems: [
      { id: 'sorting-archive', label: '4.1　Sorting Profiles' },
      { id: 'sorting-split', label: '4.1.1　Split', nested: true, featured: true, icon: 'split' },
      { id: 'sorting-split-point', label: 'Split by Point', deep: true },
      { id: 'sorting-split-map', label: 'Split on Map', deep: true },
      { id: 'sorting-route', label: '4.1.2　Route Planning', nested: true, featured: true, icon: 'route' },
      { id: 'sorting-route-direction', label: 'Change Start/End Direction', deep: true },
      { id: 'sorting-route-order', label: 'Redraw Delivery Blocks', deep: true },
      { id: 'sorting-route-save', label: 'Save Plan', deep: true },
      { id: 'sorting-route-fence', label: 'Fence Operation Guide', deep: true },
      { id: 'sorting-statistics', label: '4.2　Sub-box Delivery Statistics' },
    ] },
    { id: 'drivers', number: '05', title: 'Driver Management', subitems: [
      { id: 'driver-add', label: '5.1　How to Add a Driver' },
      { id: 'driver-edit', label: '5.2　How to Edit a Driver' },
    ] },
    { id: 'shipments', number: '06', title: 'Waybill Statistics', subitems: [
      { id: 'return-orders', label: '6.1　Return-to-Warehouse Waybill Search' },
    ] },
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
    { id: 'sorting', number: '04', title: 'Gestión de bloques', subitems: [
      { id: 'sorting-archive', label: '4.1　Perfiles de clasificación' },
      { id: 'sorting-split', label: '4.1.1　División', nested: true, featured: true, icon: 'split' },
      { id: 'sorting-split-point', label: 'Dividir por punto', deep: true },
      { id: 'sorting-split-map', label: 'Dividir en el mapa', deep: true },
      { id: 'sorting-route', label: '4.1.2　Planificación de rutas', nested: true, featured: true, icon: 'route' },
      { id: 'sorting-route-direction', label: 'Cambiar dirección de inicio y fin', deep: true },
      { id: 'sorting-route-order', label: 'Redibujar zonas de reparto', deep: true },
      { id: 'sorting-route-save', label: 'Guardar plan', deep: true },
      { id: 'sorting-route-fence', label: 'Guía de operación de cercas', deep: true },
      { id: 'sorting-statistics', label: '4.2　Estadísticas de reparto por subcaja' },
    ] },
    { id: 'drivers', number: '05', title: 'Gestión de conductores', subitems: [
      { id: 'driver-add', label: '5.1　Cómo añadir un conductor' },
      { id: 'driver-edit', label: '5.2　Cómo editar un conductor' },
    ] },
    { id: 'shipments', number: '06', title: 'Estadísticas de envíos', subitems: [
      { id: 'return-orders', label: '6.1　Consulta de envíos para devolución al almacén' },
    ] },
    { id: 'tickets', number: '07', title: 'Gestión de órdenes de trabajo', subitems: [
      { id: 'pod-orders', label: '7.1　Orden de trabajo POD' },
      { id: 'tracking-orders', label: '7.2　Consulta de paquetes' },
      { id: 'complaint-orders', label: '7.3　Orden de queja' },
    ] },
  ],
}

const deliveryContent = {
  zh: {
    portal: '供应商门户', enterWebsite: '进入网站', loginAlt: '供应商门户登录页面操作说明',
    loginNotice: '注意：如果是第一次登录，则必须使用【验证码登录】。第一次登录后，使用供应商提供给 YWE 的手机号或者邮箱注册用户名和密码。',
    quotationBadge: '暂停', quotationNotice: '报价管理功能暂时关闭，开启时间另行通知！', forecastAlt: '货量预测页面',
    forecastDescription: '可查看供应商选择的车队管理网格下次提货的预测货量，可提前安排司机人数等。',
    sorting: {
      archive: '分箱档案', split: '拆分', splitPoint: '按点拆分', splitMap: '按地图拆分', route: '路线规划',
      routeDirection: '如何更改派送路线的起始结束方位', routeOrder: '重新画区块派送', routeSave: '如何保存方案',
      fence: '围栏具体操作指导', guideEyebrow: '在线操作指导', guideOpen: '打开围栏具体操作指导', guideAction: '查看指导',
      statistics: '子分箱配送统计', statisticsDescription: '如果分箱被车队长拆分，可以在此处查看被拆分的“子分箱”信息。', statisticsAlt: '子分箱配送统计页面', videoSuffix: '操作视频',
    },
    drivers: {
      listAlt: '司机档案列表', add: '如何添加司机', addAlt: '添加司机操作步骤', edit: '如何编辑司机', editAlt: '编辑司机操作步骤',
      addSteps: ['点击【添加司机】', '填写司机信息', '点击【确定】'],
      editSteps: ['点击【编辑】', '修改司机【密码】或者【状态】', '点击【确定】'],
    },
    shipments: { returnOrders: '待反仓运单查询', returnOrdersDescription: '可查询被管理的司机需要反仓的所有运单。', returnOrdersAlt: '待反仓运单查询页面' },
    podPageAlt: 'POD工单页面', podAppealAlt: 'POD工单申诉页面',
  },
  en: {
    portal: 'Supplier Portal', enterWebsite: 'Visit Website', loginAlt: 'Supplier portal login instructions',
    loginNotice: 'Note: For your first login, you must use 【Verification Code Login】. After the first login, use the phone number or email address the supplier provided to YWE to register a username and password.',
    quotationBadge: 'Paused', quotationNotice: 'Quotation management is temporarily unavailable. The reopening time will be announced separately.', forecastAlt: 'Volume forecast page',
    forecastDescription: "View the forecast volume for the supplier's selected fleet-management grids at the next pickup, so driver staffing and other arrangements can be planned in advance.",
    sorting: {
      archive: 'Sorting Profiles', split: 'Split', splitPoint: 'Split by Point', splitMap: 'Split on Map', route: 'Route Planning',
      routeDirection: 'How to Change the Start and End Direction of a Delivery Route', routeOrder: 'Redraw Delivery Blocks', routeSave: 'How to Save a Plan',
      fence: 'Fence Operation Guide', guideEyebrow: 'Online Guide', guideOpen: 'Open the Fence Operation Guide', guideAction: 'View Guide',
      statistics: 'Sub-box Delivery Statistics', statisticsDescription: 'If a sorting box is split by the fleet manager, you can view information about the resulting “sub-boxes” here.', statisticsAlt: 'Sub-box delivery statistics page', videoSuffix: 'tutorial video',
    },
    drivers: {
      listAlt: 'Driver profile list', add: 'How to Add a Driver', addAlt: 'Steps to add a driver', edit: 'How to Edit a Driver', editAlt: 'Steps to edit a driver',
      addSteps: ['Click 【Add Driver】', 'Enter the driver information', 'Click 【Confirm】'],
      editSteps: ['Click 【Edit】', "Update the driver's 【Password】 or 【Status】", 'Click 【Confirm】'],
    },
    shipments: { returnOrders: 'Return-to-Warehouse Waybill Search', returnOrdersDescription: 'You can search all waybills that drivers under your management need to return to the warehouse.', returnOrdersAlt: 'Return-to-warehouse waybill search page' },
    podPageAlt: 'POD work order page', podAppealAlt: 'POD work order appeal page',
  },
  es: {
    portal: 'Portal de proveedores', enterWebsite: 'Entrar al sitio web', loginAlt: 'Instrucciones de inicio de sesión del portal de proveedores',
    loginNotice: 'Nota: Para el primer inicio de sesión, debe utilizar 【Inicio de sesión con código de verificación】. Después del primer inicio de sesión, utilice el número de teléfono o el correo electrónico facilitado por el proveedor a YWE para registrar un nombre de usuario y una contraseña.',
    quotationBadge: 'Pausado', quotationNotice: 'La gestión de cotizaciones está temporalmente desactivada. La fecha de reapertura se anunciará por separado.', forecastAlt: 'Página de pronóstico de volumen',
    forecastDescription: 'Permite consultar el volumen previsto para la próxima recogida en las cuadrículas de gestión de flota seleccionadas por el proveedor, a fin de planificar con antelación el número de conductores y otros recursos.',
    sorting: {
      archive: 'Perfiles de clasificación', split: 'División', splitPoint: 'Dividir por punto', splitMap: 'Dividir en el mapa', route: 'Planificación de rutas',
      routeDirection: 'Cómo cambiar la dirección inicial y final de la ruta de reparto', routeOrder: 'Redibujar zonas de reparto', routeSave: 'Cómo guardar el plan',
      fence: 'Guía de operación de cercas', guideEyebrow: 'Guía en línea', guideOpen: 'Abrir la guía de operación de cercas', guideAction: 'Ver guía',
      statistics: 'Estadísticas de reparto por subcaja', statisticsDescription: 'Si el jefe de flota divide una caja de clasificación, aquí puede consultar la información de las «subcajas» resultantes.', statisticsAlt: 'Página de estadísticas de reparto por subcaja', videoSuffix: 'vídeo tutorial',
    },
    drivers: {
      listAlt: 'Lista de perfiles de conductores', add: 'Cómo añadir un conductor', addAlt: 'Pasos para añadir un conductor', edit: 'Cómo editar un conductor', editAlt: 'Pasos para editar un conductor',
      addSteps: ['Haga clic en 【Añadir conductor】', 'Complete la información del conductor', 'Haga clic en 【Confirmar】'],
      editSteps: ['Haga clic en 【Editar】', 'Modifique la 【Contraseña】 o el 【Estado】 del conductor', 'Haga clic en 【Confirmar】'],
    },
    shipments: { returnOrders: 'Consulta de envíos para devolución al almacén', returnOrdersDescription: 'Puede consultar todos los envíos que los conductores bajo su gestión deben devolver al almacén.', returnOrdersAlt: 'Página de consulta de envíos para devolución al almacén' },
    podPageAlt: 'Página de órdenes de trabajo POD', podAppealAlt: 'Página de reclamación de órdenes POD',
  },
}

// 派送管理的文字和图片分开配置；各语言可覆盖自己的图片资源。
const chineseDeliveryImages = {
  login: '/guides/login.png',
  forecast: '/guides/volume-forecast.png',
  sortingStatistics: '/guides/sorting-subbox-statistics.png',
  driverList: '/guides/driver-list.png',
  driverAdd: '/guides/driver-add.png',
  driverEdit: '/guides/driver-edit.png',
  returnOrders: '/guides/return-orders.png',
  podOrders: '/guides/pod-orders.png',
  podAppeal: '/guides/pod-appeal.png',
  inquiry: ['/guides/inquiry-entry.png', '/guides/inquiry-process.png', '/guides/inquiry-batch.png'],
  complaint: ['/guides/complaint-entry.png', '/guides/complaint-process.png', '/guides/complaint-batch.png'],
}

const deliveryImagesByLanguage = {
  zh: { ...chineseDeliveryImages },
  en: {
    ...chineseDeliveryImages,
    inquiry: ['/guides/inquiry-en-entry.png', '/guides/inquiry-en-process.png', '/guides/inquiry-en-batch.png'],
    complaint: ['/guides/complaint-en-entry.png', '/guides/complaint-en-process.png', '/guides/complaint-en-batch.png'],
  },
  es: {
    ...chineseDeliveryImages,
    inquiry: ['/guides/inquiry-es-entry.png', '/guides/inquiry-es-process.png', '/guides/inquiry-es-batch.png'],
    complaint: ['/guides/complaint-es-entry.png', '/guides/complaint-es-process.png', '/guides/complaint-es-batch.png'],
  },
}

const workOrderContent = {
  zh: {
    pod: {
      title: 'POD工单',
      description: '可对POD上传错误导致客服审核失败的运单申诉。',
      notice: '注意：YWE不再处理妥投失败的POD错误，只需查询已妥投的运单。',
      stepsLabel: '申诉步骤',
      steps: ['点击【申诉】', '填写申诉信息', '点击【提交申诉】'],
    },
    inquiry: {
      title: '查件工单', badge: '7 天倒计时', notice: '若未在 7 天内处理或处理未通过，将进入客诉工单罚款；若在 7 天内处理完成且通过审核，可以减免扣罚。',
      sections: [
        { title: '查件工单入口' },
        { title: '如何处理查件工单' },
        { title: '如何批量处理查件工单' },
      ],
    },
    complaint: {
      title: '客诉工单', badge: '3 天倒计时', notice: '3 天内未处理或处理不通过，将直接执行罚款。',
      sections: [
        { title: '客诉工单入口' },
        { title: '如何处理客诉工单' },
        { title: '如何批量处理客诉工单' },
      ],
    },
  },
  en: {
    pod: {
      title: 'POD Work Order',
      description: 'Appeal waybills that failed customer service review because the POD was uploaded incorrectly.',
      notice: 'Note: YWE no longer processes POD errors for failed deliveries. Only search for waybills that have already been delivered.',
      stepsLabel: 'Appeal steps',
      steps: ['Click 【Appeal】', 'Enter the appeal information', 'Click 【Submit Appeal】'],
    },
    inquiry: {
      title: 'Inquiry Ticket', badge: '7-day deadline', notice: 'Inquiry tickets have a 7-day deadline. Unresolved tickets will become complaint tickets subject to penalties. Penalties may be waived if resolved and approved within 7 days.',
      sections: [
        { title: 'How to Access Inquiry Tickets' },
        { title: 'How to Process Inquiry Tickets' },
        { title: 'How to Process Inquiry Tickets in Bulk' },
      ],
    },
    complaint: {
      title: 'Complaint Order', badge: '3-day deadline', notice: 'Complaint orders have a 3-day deadline. Penalties will be applied directly if tickets are not resolved within 3 days or fail review.',
      sections: [
        { title: 'How to Access Complaint Order' },
        { title: 'How to Appeal Complaint Order' },
        { title: 'How to Appeal Complaint Order in Bulk' },
      ],
    },
  },
  es: {
    pod: {
      title: 'Orden de trabajo POD',
      description: 'Apele los envíos que no superaron la revisión de atención al cliente debido a una carga incorrecta del POD.',
      notice: 'Nota: YWE ya no procesa errores de POD de entregas fallidas. Consulte únicamente los envíos que ya hayan sido entregados.',
      stepsLabel: 'Pasos para apelar',
      steps: ['Haga clic en 【Apelar】', 'Complete la información de la apelación', 'Haga clic en 【Enviar apelación】'],
    },
    inquiry: {
      title: 'Consulta de paquetes', badge: 'Plazo de 7 días', notice: 'Las consultas de paquetes tienen un plazo de 7 días. Si no se resuelven a tiempo, pasarán a ser quejas sujetas a multas. Las multas podrán eximirse si se resuelven y aprueban dentro de los 7 días.',
      sections: [
        { title: 'Cómo acceder a los tickets de consulta de paquetes' },
        { title: 'Cómo procesar consultas de paquetes' },
        { title: 'Cómo procesar múltiples consultas de paquetes a la vez' },
      ],
    },
    complaint: {
      title: 'Orden de queja', badge: 'Plazo de 3 días', notice: 'Las órdenes de queja tienen un plazo de 3 días. Si no se resuelven dentro de este plazo o no son aprobadas, se aplicará una multa directamente.',
      sections: [
        { title: 'Cómo acceder a los tickets de Orden de queja' },
        { title: 'Cómo procesar Orden de queja' },
        { title: 'Cómo procesar múltiples Orden de queja a la vez' },
      ],
    },
  },
}

const merchantContent = {
  zh: { sections: [
    { id: 'merchant-create', index: '1.1', title: '新建用户', description: '权限设置中的子管理员拥有除【财务管理】外所有权限，具体详情请看下方图片。', images: ['merchant-zh-users.png', 'merchant-zh-create.png'] },
    { id: 'merchant-edit', index: '1.2', title: '编辑或删除用户', images: ['merchant-zh-edit.png'] },
  ] },
  en: { sections: [
    { id: 'merchant-create', index: '1.1', title: 'Create User', description: 'In permission settings, a sub-administrator has all permissions except 【Financial Management】. See the images below for details.', images: ['merchant-en-users.png', 'merchant-en-create.png'] },
    { id: 'merchant-edit', index: '1.2', title: 'Edit or Delete User', images: ['merchant-en-edit.png'] },
  ] },
  es: { sections: [
    { id: 'merchant-create', index: '1.1', title: 'Crear usuario', description: 'En la configuración de permisos, un subadministrador tiene todos los permisos excepto 【Gestión financiera】. Consulte las imágenes siguientes para obtener más información.', images: ['merchant-es-users.png', 'merchant-es-create.png'] },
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

const financeChapterSets = {
  zh: [
    { id: 'finance-delivery', number: '01', title: '派送账单', subitems: [
      { id: 'finance-status', label: '1.1　账单状态' },
      { id: 'finance-detail', label: '1.2　账单详情' },
      { id: 'finance-export', label: '1.3　账单导出' },
      { id: 'finance-confirm', label: '1.4　账单确认及发票上传' },
      { id: 'finance-payment', label: '1.5　付款状态及凭证查询' },
    ] },
    { id: 'finance-labor', number: '02', title: '劳务账单' },
  ],
  en: [
    { id: 'finance-delivery', number: '01', title: 'Delivery Bills', subitems: [
      { id: 'finance-status', label: '1.1　Bill Status' },
      { id: 'finance-detail', label: '1.2　Bill Details' },
      { id: 'finance-export', label: '1.3　Bill Export' },
      { id: 'finance-confirm', label: '1.4　Confirmation & Invoice Upload' },
      { id: 'finance-payment', label: '1.5　Payment Status & Receipt' },
    ] },
    { id: 'finance-labor', number: '02', title: 'Labor Bills' },
  ],
  es: [
    { id: 'finance-delivery', number: '01', title: 'Facturas de reparto', subitems: [
      { id: 'finance-status', label: '1.1　Estado de la factura' },
      { id: 'finance-detail', label: '1.2　Detalle de la factura' },
      { id: 'finance-export', label: '1.3　Exportación de facturas' },
      { id: 'finance-confirm', label: '1.4　Confirmación y carga de factura' },
      { id: 'finance-payment', label: '1.5　Estado y comprobante de pago' },
    ] },
    { id: 'finance-labor', number: '02', title: 'Facturas laborales' },
  ],
}

const financeContent = {
  zh: [
    { id: 'finance-status', index: '1.1', title: '账单状态', paragraphs: ['注意：【账单确认（Bill Confirmation）】主界面仅展示账单日期及各项费用的汇总金额，点击【详情（Detail）】查看完整账单明细。'], bullets: ['【待确认（Pending）】新账单已生成，但车队尚未完成账单确认。', '【审核中（Under Review）】车队已确认账单并上传发票（目前暂不支持在线更新发票，如需更新，请线下联系相关人员）。', '【已确认（Confirmed）】付款申请已审批通过，可通过“支付状态”字段查看付款进度及付款凭证。'], image: 'finance-bill-status.png' },
    { id: 'finance-detail', index: '1.2', title: '账单详情', paragraphs: ['账单详情页面顶部展示各项费用汇总，支持按指定车队编号筛选账单及账单明细。'], bullets: ['【账单明细（Box Bill）】按分箱号展示，包括网格、预计提货日期、包裹数量、妥投率及派送费用等信息。', '【违规金明细（Parcel Bill）】按运单号展示违规罚款明细，包括罚款类型及罚款金额等。', '【账单调整项（Adjustments）】展示各类特殊场景下人工调整账单金额的明细。', '【子分箱明细（Sub-Route Detail）】不参与账单金额计算，仅供车队对账参考。'], image: 'finance-bill-detail.png' },
    { id: 'finance-export', index: '1.3', title: '账单导出', bullets: ['主界面导出：目前仅支持按单个账期逐条导出账单数据。', '详情页面导出：账单详情页面也支持导出当前账单明细。'] },
    { id: 'finance-confirm', index: '1.4', title: '账单确认及发票上传', steps: ['在主界面找到对应账期，点击【确认（Confirm）】。', '页面弹出【上传发票】窗口。', '选择需要上传的发票文件（提交后不支持在线修改，请在上传前核对信息）。', '上传完成后，点击【确认并提交（Confirm & Submit）】，完成账单确认。', '提交后，该账期账单状态更新为【审核中】，可在对应页面查看。'], note: '注意：在详情页面也可点击【确认账单】，系统将自动返回主界面并弹出发票上传窗口，其余操作流程一致。', image: 'finance-confirm-invoice.png' },
    { id: 'finance-payment', index: '1.5', title: '账单付款状态及付款凭证查询', paragraphs: ['进入【已确认（Confirmed）】页面，通过【付款状态（Payment Status）】字段查看账单付款情况。', '点击【已付款（Paid）】，系统将弹出窗口，可查看并下载对应账期的付款凭证。'], image: 'finance-payment-status.png' },
  ],
  en: [
    { id: 'finance-status', index: '1.1', title: 'Bill Status', paragraphs: ['Note: The 【Bill Confirmation】 home page shows only the billing period and summarized amounts for each charge. Click 【Detail】 to view the complete bill breakdown.'], bullets: ['【Pending】: A new bill has been generated, but the fleet has not yet confirmed it.', '【Under Review】: The fleet has confirmed the bill and uploaded an invoice. Online invoice replacement is not currently supported; contact the relevant team offline if an update is needed.', '【Confirmed】: The payment request has been approved. Check the 【Payment Status】 field for payment progress and the payment receipt.'], image: 'finance-bill-status.png' },
    { id: 'finance-detail', index: '1.2', title: 'Bill Details', paragraphs: ['The top of the bill details page summarizes all charges and allows bills and line items to be filtered by a specific fleet number.'], bullets: ['【Box Bill】: Displays records by box number, including zone, expected pickup date, package count, delivery success rate, and delivery fee.', '【Parcel Bill】: Displays penalty details by waybill number, including the penalty type and amount.', '【Adjustments】: Displays manual bill adjustments made for special scenarios.', '【Sub-Route Detail】: Does not affect the bill amount and is provided only for fleet reconciliation.'], image: 'finance-bill-detail.png' },
    { id: 'finance-export', index: '1.3', title: 'Bill Export', bullets: ['Home page export: Bill data can currently be exported one billing period at a time.', 'Details page export: The current bill breakdown can also be exported from the bill details page.'] },
    { id: 'finance-confirm', index: '1.4', title: 'Bill Confirmation and Invoice Upload', steps: ['Find the applicable billing period on the home page and click 【Confirm】.', 'The 【Upload Invoice】 window appears.', 'Select the invoice file to upload. Submitted files cannot be changed online, so verify the information before uploading.', 'After the upload is complete, click 【Confirm & Submit】 to confirm the bill.', 'After submission, the bill status changes to 【Under Review】 and can be viewed on the corresponding page.'], note: 'Note: You can also click 【Confirm Bill】 on the details page. The system returns to the home page and opens the invoice upload window; the remaining steps are the same.', image: 'finance-confirm-invoice.png' },
    { id: 'finance-payment', index: '1.5', title: 'Payment Status and Payment Receipt', paragraphs: ['Open the 【Confirmed】 page and use the 【Payment Status】 field to check the bill payment status.', 'Click 【Paid】 to open a window where you can view and download the payment receipt for that billing period.'], image: 'finance-payment-status.png' },
  ],
  es: [
    { id: 'finance-status', index: '1.1', title: 'Estado de la factura', paragraphs: ['Nota: La página principal de 【Bill Confirmation】 solo muestra el período de facturación y los importes resumidos de cada cargo. Haga clic en 【Detail】 para consultar el desglose completo.'], bullets: ['【Pendiente】: Se ha generado una nueva factura, pero la flota todavía no la ha confirmado.', '【En revisión】: La flota confirmó la factura y cargó una factura comercial. Actualmente no se permite reemplazarla en línea; si necesita actualizarla, póngase en contacto con el equipo correspondiente por otro medio.', '【Confirmada】: La solicitud de pago fue aprobada. Consulte el campo 【Payment Status】 para ver el avance del pago y el comprobante.'], image: 'finance-bill-status.png' },
    { id: 'finance-detail', index: '1.2', title: 'Detalle de la factura', paragraphs: ['La parte superior de la página resume todos los cargos y permite filtrar la factura y sus partidas por un número de flota específico.'], bullets: ['【Box Bill】: Muestra los registros por número de caja, incluida la zona, la fecha prevista de recogida, la cantidad de paquetes, la tasa de entrega y la tarifa de reparto.', '【Parcel Bill】: Muestra las penalizaciones por número de guía, incluido el tipo y el importe de la penalización.', '【Adjustments】: Muestra los ajustes manuales del importe realizados en situaciones especiales.', '【Sub-Route Detail】: No interviene en el cálculo del importe y se ofrece únicamente como referencia para la conciliación de la flota.'], image: 'finance-bill-detail.png' },
    { id: 'finance-export', index: '1.3', title: 'Exportación de facturas', bullets: ['Exportación desde la página principal: Actualmente los datos solo pueden exportarse período por período.', 'Exportación desde la página de detalles: El desglose de la factura actual también puede exportarse desde esta página.'] },
    { id: 'finance-confirm', index: '1.4', title: 'Confirmación de la factura y carga del comprobante', steps: ['Busque el período correspondiente en la página principal y haga clic en 【Confirm】.', 'Se abrirá la ventana 【Upload Invoice】.', 'Seleccione el archivo que desea cargar. Después del envío no podrá modificarlo en línea; verifique la información antes de cargarlo.', 'Cuando termine la carga, haga clic en 【Confirm & Submit】 para confirmar la factura.', 'Después del envío, el estado cambia a 【En revisión】 y puede consultarse en la página correspondiente.'], note: 'Nota: También puede hacer clic en 【Confirm Bill】 desde la página de detalles. El sistema volverá a la página principal y abrirá la ventana de carga; el resto del proceso es el mismo.', image: 'finance-confirm-invoice.png' },
    { id: 'finance-payment', index: '1.5', title: 'Estado de pago y comprobante', paragraphs: ['Abra la página 【Confirmed】 y consulte el campo 【Payment Status】 para comprobar el estado de pago.', 'Haga clic en 【Paid】 para abrir una ventana donde podrá ver y descargar el comprobante del período correspondiente.'], image: 'finance-payment-status.png' },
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

function LoginChapter({ language, ui }) {
  const copy = deliveryContent[language]
  const images = deliveryImagesByLanguage[language]
  return <section className="guide-section guide-section--first"><div className="portal-entry"><span className="portal-entry__icon"><Icon name="external" size={21}/></span><span className="portal-entry__text"><small>{copy.portal}</small><strong>supplier.yanwenexpress.com</strong></span><a href={portalUrl} target="_blank" rel="noreferrer">{copy.enterWebsite}<Icon name="external" size={15}/></a></div><p className="content-note">{copy.loginNotice}</p><Screenshot src={images.login} alt={copy.loginAlt} ui={ui}/></section>
}

function QuotationChapter({ language }) {
  const copy = deliveryContent[language]
  return <section className="guide-section guide-section--first"><div className="status-notice"><span>{copy.quotationBadge}</span><strong>{copy.quotationNotice}</strong></div></section>
}

function ForecastChapter({ language, ui }) {
  const copy = deliveryContent[language]
  return <section className="guide-section guide-section--first"><p className="content-note">{copy.forecastDescription}</p><Screenshot src={deliveryImagesByLanguage[language].forecast} alt={copy.forecastAlt} ui={ui}/></section>
}

function SortingChapter({ language, ui }) {
  const copy = deliveryContent[language].sorting
  const images = deliveryImagesByLanguage[language]
  return <>
    <section className="guide-section guide-section--first anchor-section" id="sorting-archive">
      <SubsectionHeading index="4.1">{copy.archive}</SubsectionHeading>
      <div id="sorting-split" className="task-section anchor-section">
        <SubsectionHeading index="4.1.1">{copy.split}</SubsectionHeading>
        <div className="video-tutorial anchor-section" id="sorting-split-point"><h3>{copy.splitPoint}</h3><div className="video-card"><video className="guide-video" controls preload="metadata" playsInline aria-label={`${copy.splitPoint} ${copy.videoSuffix}`}><source src="/guides/split-by-point.m4v" type="video/mp4"/></video></div></div>
        <div className="video-tutorial anchor-section" id="sorting-split-map"><h3>{copy.splitMap}</h3><div className="video-card"><video className="guide-video" controls preload="metadata" playsInline aria-label={`${copy.splitMap} ${copy.videoSuffix}`}><source src="/guides/split-tutorial.m4v" type="video/mp4"/></video></div></div>
      </div>
      <div id="sorting-route" className="task-section anchor-section">
        <SubsectionHeading index="4.1.2">{copy.route}</SubsectionHeading>
        <div className="video-tutorial anchor-section" id="sorting-route-direction"><h3>{copy.routeDirection}</h3><div className="video-card"><video className="guide-video" controls preload="metadata" playsInline aria-label={`${copy.routeDirection} ${copy.videoSuffix}`}><source src="/guides/route-planning-tutorial.m4v" type="video/mp4"/></video></div></div>
        <div className="video-tutorial anchor-section" id="sorting-route-order"><h3>{copy.routeOrder}</h3><div className="video-card"><video className="guide-video" controls preload="metadata" playsInline aria-label={`${copy.routeOrder} ${copy.videoSuffix}`}><source src="/guides/route-planning-blocks.m4v" type="video/mp4"/></video></div></div>
        <div className="video-tutorial anchor-section" id="sorting-route-save"><h3>{copy.routeSave}</h3><div className="video-card"><video className="guide-video" controls preload="metadata" playsInline aria-label={`${copy.routeSave} ${copy.videoSuffix}`}><source src="/guides/route-planning-save.m4v" type="video/mp4"/></video></div></div>
        <div className="video-tutorial anchor-section" id="sorting-route-fence"><h3>{copy.fence}</h3><a className="external-guide-card" href={mapHelpUrls[language]} target="_blank" rel="noreferrer"><span className="external-guide-card__icon"><Icon name="external" size={24}/></span><span className="external-guide-card__copy"><small>{copy.guideEyebrow}</small><strong>{copy.guideOpen}</strong></span><span className="external-guide-card__action">{copy.guideAction}<Icon name="external" size={16}/></span></a></div>
      </div>
    </section>
    <section className="guide-section anchor-section" id="sorting-statistics"><SubsectionHeading index="4.2">{copy.statistics}</SubsectionHeading><p className="content-note">{copy.statisticsDescription}</p><Screenshot src={images.sortingStatistics} alt={copy.statisticsAlt} number="01" ui={ui}/></section>
  </>
}

function DriversChapter({ language, ui }) {
  const copy = deliveryContent[language].drivers
  const images = deliveryImagesByLanguage[language]
  return <><section className="guide-section guide-section--first"><Screenshot src={images.driverList} alt={copy.listAlt} number="01" ui={ui}/></section><section className="guide-section anchor-section" id="driver-add"><SubsectionHeading index="5.1">{copy.add}</SubsectionHeading><div className="content-note"><ol className="procedure-list">{copy.addSteps.map(step => <li key={step}>{step}</li>)}</ol></div><Screenshot src={images.driverAdd} alt={copy.addAlt} number="02" ui={ui}/></section><section className="guide-section anchor-section" id="driver-edit"><SubsectionHeading index="5.2">{copy.edit}</SubsectionHeading><div className="content-note"><ol className="procedure-list">{copy.editSteps.map(step => <li key={step}>{step}</li>)}</ol></div><Screenshot src={images.driverEdit} alt={copy.editAlt} number="03" ui={ui}/></section></>
}

function ShipmentsChapter({ language, ui }) {
  const copy = deliveryContent[language].shipments
  const images = deliveryImagesByLanguage[language]
  return <section className="guide-section guide-section--first anchor-section" id="return-orders"><SubsectionHeading index="6.1">{copy.returnOrders}</SubsectionHeading><p className="content-note">{copy.returnOrdersDescription}</p><Screenshot src={images.returnOrders} alt={copy.returnOrdersAlt} number="01" ui={ui}/></section>
}

function WorkOrderGroup({ type, data, imageSources, ui }) {
  const ids = type === 'inquiry' ? ['inquiry-entry', 'inquiry-process', 'inquiry-batch'] : ['complaint-entry', 'complaint-process', 'complaint-batch']
  const parentId = type === 'inquiry' ? 'tracking-orders' : 'complaint-orders'
  const baseIndex = type === 'inquiry' ? '7.2' : '7.3'
  return <section className="guide-section anchor-section" id={parentId}><SubsectionHeading index={baseIndex}>{data.title}</SubsectionHeading><div className={`deadline-notice ${type === 'complaint' ? 'deadline-notice--urgent' : ''}`}><strong>{data.badge}</strong><span>{data.notice}</span></div>{data.sections.map((section, index) => <div className="task-section anchor-section" id={ids[index]} key={section.title}><SubsectionHeading index={`${baseIndex}.${index + 1}`}>{section.title}</SubsectionHeading><Screenshot src={imageSources[index]} alt={section.title} number={`0${index + 1}`} ui={ui}/></div>)}</section>
}

function TicketsChapter({ language, ui }) {
  const data = workOrderContent[language]
  const copy = deliveryContent[language]
  const images = deliveryImagesByLanguage[language]
  return <><section className="guide-section guide-section--first anchor-section" id="pod-orders"><SubsectionHeading index="7.1">{data.pod.title}</SubsectionHeading><div className="content-note pod-guide"><p>{data.pod.description}</p><p className="pod-guide__notice">{data.pod.notice}</p><div className="pod-guide__steps"><strong>{data.pod.stepsLabel}</strong><ol>{data.pod.steps.map(step => <li key={step}>{step}</li>)}</ol></div></div><div className="screenshot-stack"><Screenshot src={images.podOrders} alt={copy.podPageAlt} number="01" ui={ui}/><Screenshot src={images.podAppeal} alt={copy.podAppealAlt} number="02" ui={ui}/></div></section><WorkOrderGroup type="inquiry" data={data.inquiry} imageSources={images.inquiry} ui={ui}/><WorkOrderGroup type="complaint" data={data.complaint} imageSources={images.complaint} ui={ui}/></>
}

function MerchantChapter({ language, ui }) {
  const sections = merchantContent[language].sections
  return <>{sections.map((section, sectionIndex) => {
    const numberOffset = sections.slice(0, sectionIndex).reduce((total, item) => total + item.images.length, 0)
    return <section className={`guide-section anchor-section ${sectionIndex === 0 ? 'guide-section--first' : ''}`} id={section.id} key={section.id}><SubsectionHeading index={section.index}>{section.title}</SubsectionHeading>{section.description && <p className="content-note">{section.description}</p>}<div className="screenshot-stack">{section.images.map((image, imageIndex) => <Screenshot src={`/guides/${image}`} alt={section.title} number={`0${numberOffset + imageIndex + 1}`} ui={ui} key={image}/>)}</div></section>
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

function FinanceDeliveryChapter({ language, ui }) {
  const sections = financeContent[language]
  let imageNumber = 0
  return <>{sections.map((section, sectionIndex) => {
    if (section.image) imageNumber += 1
    const currentImageNumber = imageNumber
    return <section className={`guide-section anchor-section ${sectionIndex === 0 ? 'guide-section--first' : ''}`} id={section.id} key={section.id}>
      <SubsectionHeading index={section.index}>{section.title}</SubsectionHeading>
      <div className="guide-copy">
        {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
        {section.steps && <ol className="guide-steps">{section.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
        {section.note && <p className="guide-copy__note">{section.note}</p>}
      </div>
      {section.image && <Screenshot src={`/guides/${section.image}`} alt={section.title} number={`0${currentImageNumber}`} ui={ui}/>}
    </section>
  })}</>
}

function ChapterContent({ id, language, ui }) {
  if (id === 'tickets') return <TicketsChapter language={language} ui={ui}/>
  if (id === 'login') return <LoginChapter language={language} ui={ui}/>
  if (id === 'quotation') return <QuotationChapter language={language}/>
  if (id === 'forecast') return <ForecastChapter language={language} ui={ui}/>
  if (id === 'sorting') return <SortingChapter language={language} ui={ui}/>
  if (id === 'drivers') return <DriversChapter language={language} ui={ui}/>
  return <ShipmentsChapter language={language} ui={ui}/>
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
  const financeChapters = financeChapterSets[language]
  const merchantSections = merchantContent[language].sections
  const navigationChapters = activeModule === 'delivery' ? chapters : activeModule === 'labor' ? laborChapters : activeModule === 'finance' ? financeChapters : null
  const moduleSections = activeModule === 'merchant' ? merchantSections : []
  const laborDisplayChapters = laborChapters

  useEffect(() => {
    document.documentElement.lang = languageOptions.find((item) => item.id === language).htmlLang
  }, [language])

  useEffect(() => {
    function syncScrollPosition() {
      const trackingLine = window.innerWidth <= 900 ? 168 : 118
      const currentChapters = activeModule === 'delivery' ? chapters : activeModule === 'labor' ? laborDisplayChapters : activeModule === 'finance' ? financeChapters : []
      let currentChapterId = currentChapters[0]?.id ?? null
      for (const chapter of currentChapters) {
        const chapterElement = document.getElementById(`chapter-${chapter.id}`)
        if (chapterElement && chapterElement.getBoundingClientRect().top <= trackingLine) currentChapterId = chapter.id
      }

      let currentSectionId = null
      const sectionIds = activeModule === 'merchant'
        ? merchantSections.map((section) => section.id)
        : currentChapters.find((chapter) => chapter.id === currentChapterId)?.subitems?.map((item) => item.id) ?? []
      for (const sectionId of sectionIds) {
        const section = document.getElementById(sectionId)
        if (section && section.getBoundingClientRect().top <= trackingLine) currentSectionId = sectionId
      }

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
  }, [activeModule, language])

  function changeLanguage(nextLanguage) {
    if (nextLanguage === language) return

    const trackingLine = window.innerWidth <= 900 ? 168 : 118
    const visibleAnchors = [...document.querySelectorAll('#main-content [id]')]
      .map((element) => ({ id: element.id, top: element.getBoundingClientRect().top }))
      .filter((item) => item.top <= trackingLine)
    const readingAnchor = visibleAnchors.reduce((closest, item) => !closest || item.top > closest.top ? item : closest, null)
    const previousScrollTop = window.scrollY

    setLanguage(nextLanguage)
    setSidebarOpen(false)
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
      const nextAnchor = readingAnchor ? document.getElementById(readingAnchor.id) : null
      if (nextAnchor) {
        window.scrollBy({ top: nextAnchor.getBoundingClientRect().top - readingAnchor.top, behavior: 'auto' })
      } else {
        window.scrollTo({ top: previousScrollTop, behavior: 'auto' })
      }
    }))
  }

  function changeModule(nextModule) {
    setActiveModule(nextModule)
    if (nextModule === 'labor') setActiveId('labor-management')
    if (nextModule === 'finance') setActiveId('finance-delivery')
    if (nextModule === 'delivery') setActiveId('login')
    setActiveSectionId(null)
    const targetId = nextModule === 'labor' ? 'chapter-labor-management' : `module-${nextModule}`
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })))
  }

  return <div className="app-shell"><Topbar activeModule={activeModule} setActiveModule={changeModule} language={language} onLanguageChange={changeLanguage} ui={ui} onOpenMenu={() => setSidebarOpen(true)}/><Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} activeModule={activeModule} activeId={activeId} activeSectionId={activeSectionId} setActiveId={setActiveId} setActiveSectionId={setActiveSectionId} navigationChapters={navigationChapters} moduleSections={moduleSections} ui={ui}/><main className="main-content" id="main-content"><div className="content-wrap">
    {activeModule === 'delivery' && <section className="continuous-module" id="module-delivery">
      {chapters.map((chapter) => <article className="continuous-chapter" id={`chapter-${chapter.id}`} key={chapter.id}><PageHeading chapter={chapter} ui={ui}/><ChapterContent id={chapter.id} language={language} ui={ui}/></article>)}
    </section>}
    {activeModule === 'labor' && <section className="continuous-module" id="module-labor">
      {laborDisplayChapters.map((chapter) => <article className="continuous-chapter" id={`chapter-${chapter.id}`} key={chapter.id}><PageHeading chapter={chapter} ui={ui}/>{chapter.id === 'labor-management' ? <LaborChapter language={language} ui={ui}/> : <LaborQuotationChapter language={language}/>}</article>)}
    </section>}
    {activeModule === 'finance' && <section className="continuous-module" id="module-finance">
      {financeChapters.map((chapter) => <article className="continuous-chapter" id={`chapter-${chapter.id}`} key={chapter.id}><PageHeading chapter={chapter} ui={ui}/>{chapter.id === 'finance-delivery' ? <FinanceDeliveryChapter language={language} ui={ui}/> : <div className="empty-section" aria-hidden="true"/>}</article>)}
    </section>}
    {activeModule === 'merchant' && <section className="continuous-module" id="module-merchant"><article className="continuous-chapter"><PageHeading chapter={{ number: '01', title: ui.modules.merchant }} ui={ui}/><MerchantChapter language={language} ui={ui}/></article></section>}
  </div></main></div>
}
