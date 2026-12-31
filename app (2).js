/* Al Mashreq Trading — sales & orders system (vanilla JS, no build step) */
const STR = {
  ar: {
    company: 'شركة المشرق التجارية', companySub: 'AL MASHREQ TRADING', role: 'مدير النظام', user: 'خالد المشرق',
    dash: 'لوحة التحكم', sales: 'المبيعات', orders: 'الطلبات', customers: 'العملاء', invoices: 'الفواتير', reports: 'التقارير', settings: 'الإعدادات',
    search: 'ابحث عن طلب، عميل أو فاتورة…', period: 'كانون الأول 2026',
    monthSales: 'مبيعات الشهر', repDaily: 'المبيعات اليومية', repMonthly: 'المبيعات الشهرية', genReport: 'إنشاء تقرير',
    repTitle: 'تقرير المبيعات', dayCol: 'اليوم', share: 'النسبة', avgOrder: 'متوسط الطلب', bestDay: 'أفضل يوم',
    noData: 'لا توجد بيانات لهذه الفترة', repSummary: 'ملخص الفترة', repDailyTbl: 'تفصيل المبيعات اليومية',
    repTopTbl: 'أفضل العملاء في الفترة', repIssued: 'تاريخ الإصدار', repOrders: 'عدد الطلبات',
    totalSales: 'إجمالي المبيعات', ordersCount: 'إجمالي الطلبات', pending: 'قيد التنفيذ', completed: 'مكتملة', unpaidInv: 'فواتير غير مدفوعة',
    revenueYear: 'إيرادات السنة', byStatus: 'توزيع الطلبات', topCust: 'أفضل العملاء', recentOrders: 'أحدث الطلبات', viewAll: 'عرض الكل',
    no: 'رقم الطلب', customer: 'العميل', date: 'التاريخ', amount: 'المبلغ', payment: 'الدفع', status: 'الحالة', items: 'القطع', actions: 'إجراءات',
    stNew: 'جديد', stPrep: 'قيد التنفيذ', stDone: 'مكتمل', stCancel: 'ملغي',
    payCod: 'عند الاستلام', payBank: 'تحويل بنكي', payCard: 'بطاقة',
    pPaid: 'مدفوع', pUnpaid: 'غير مدفوع', pLate: 'متأخر',
    all: 'الكل', newOrder: 'طلب جديد', newCustomer: 'عميل جديد', newInvoice: 'فاتورة جديدة',
    phone: 'الهاتف', city: 'المدينة', ordersLbl: 'الطلبات', spent: 'إجمالي الشراء', lastBuy: 'آخر شراء', since: 'عميل من',
    invoiceNo: 'رقم الفاتورة', orderRef: 'الطلب', collected: 'محصّل', outstanding: 'مستحق', overdue: 'متأخرة',
    save: 'حفظ', cancel: 'إلغاء', delete: 'حذف', edit: 'تعديل', close: 'إغلاق', markPaid: 'تحديد كمدفوعة', print: 'عرض للطباعة',
    addItem: '+ إضافة صنف', itemName: 'الصنف', qty: 'الكمية', price: 'السعر', total: 'الإجمالي',
    saved: 'تم الحفظ', deleted: 'تم الحذف', confirmDelete: 'تأكيد الحذف؟', noResults: 'لا يوجد نتائج.',
    reportNote: 'تقرير مبني على البيانات المسجّلة.', monthly: 'المبيعات الشهرية', bestMonth: 'أفضل شهر',
    settingsTitle: 'إعدادات النظام', companyName: 'اسم الشركة', language: 'اللغة', reset: 'إعادة البيانات التجريبية', resetHint: 'يمسح ما أضفتِه ويعيد البيانات الأصلية.',
    storage: 'مكان الحفظ', serverMode: 'سيرفر (تُحفظ في قاعدة البيانات)', localMode: 'هذا المتصفح', memoryMode: 'مؤقت (بدون حفظ)',
    exportData: 'نسخة من البيانات', printTitle: 'فاتورة', billTo: 'إلى', from: 'من', invoiceDate: 'تاريخ الفاتورة', subtotal: 'المجموع',
    emptyOrders: 'لا توجد طلبات بعد. أضف أول طلب.', emptyCustomers: 'لا يوجد عملاء بعد.', emptyInvoices: 'لا توجد فواتير بعد.',
    required: 'املأ الحقول المطلوبة.', selectCustomer: 'اختر العميل', selectOrder: 'اختر الطلب',
    today: 'اليوم', thisMonth: 'هذا الشهر', allTime: 'كل الفترات', results: 'نتيجة', history: 'سجل الشراء',
  },
  en: {
    company: 'Al Mashreq Trading', companySub: 'AL MASHREQ TRADING', role: 'System manager', user: 'Khaled Al Mashreq',
    dash: 'Dashboard', sales: 'Sales', orders: 'Orders', customers: 'Customers', invoices: 'Invoices', reports: 'Reports', settings: 'Settings',
    search: 'Search orders, customers or invoices…', period: 'December 2026',
    monthSales: 'Month sales', repDaily: 'Daily sales', repMonthly: 'Monthly sales', genReport: 'Generate report',
    repTitle: 'Sales report', dayCol: 'Day', share: 'Share', avgOrder: 'Average order', bestDay: 'Best day',
    noData: 'No data for this period', repSummary: 'Period summary', repDailyTbl: 'Daily breakdown',
    repTopTbl: 'Top customers this period', repIssued: 'Issued', repOrders: 'Orders',
    totalSales: 'Total sales', ordersCount: 'Total orders', pending: 'In progress', completed: 'Completed', unpaidInv: 'Unpaid invoices',
    revenueYear: 'Revenue this year', byStatus: 'Orders by status', topCust: 'Top customers', recentOrders: 'Recent orders', viewAll: 'View all',
    no: 'Order', customer: 'Customer', date: 'Date', amount: 'Amount', payment: 'Payment', status: 'Status', items: 'Items', actions: 'Actions',
    stNew: 'New', stPrep: 'In progress', stDone: 'Completed', stCancel: 'Cancelled',
    payCod: 'Cash on delivery', payBank: 'Bank transfer', payCard: 'Card',
    pPaid: 'Paid', pUnpaid: 'Unpaid', pLate: 'Overdue',
    all: 'All', newOrder: 'New order', newCustomer: 'New customer', newInvoice: 'New invoice',
    phone: 'Phone', city: 'City', ordersLbl: 'Orders', spent: 'Total spent', lastBuy: 'Last purchase', since: 'Customer since',
    invoiceNo: 'Invoice', orderRef: 'Order', collected: 'Collected', outstanding: 'Outstanding', overdue: 'Overdue',
    save: 'Save', cancel: 'Cancel', delete: 'Delete', edit: 'Edit', close: 'Close', markPaid: 'Mark paid', print: 'Print view',
    addItem: '+ Add line', itemName: 'Item', qty: 'Qty', price: 'Price', total: 'Total',
    saved: 'Saved', deleted: 'Deleted', confirmDelete: 'Delete this record?', noResults: 'No results.',
    reportNote: 'Report built from the saved records.', monthly: 'Monthly sales', bestMonth: 'Best month',
    settingsTitle: 'System settings', companyName: 'Company name', language: 'Language', reset: 'Reset sample data', resetHint: 'Clears what you added and restores the original sample.',
    storage: 'Storage', serverMode: 'Server (saved in the database)', localMode: 'This browser', memoryMode: 'Temporary (not saved)',
    exportData: 'Data snapshot', printTitle: 'Invoice', billTo: 'Bill to', from: 'From', invoiceDate: 'Invoice date', subtotal: 'Subtotal',
    emptyOrders: 'No orders yet. Add the first one.', emptyCustomers: 'No customers yet.', emptyInvoices: 'No invoices yet.',
    required: 'Fill in the required fields.', selectCustomer: 'Select customer', selectOrder: 'Select order',
    today: 'Today', thisMonth: 'This month', allTime: 'All time', results: 'results', history: 'Purchase history',
  },
};
const MONTHS = {
  ar: ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};
const state = { lang: 'ar', route: 'dash', q: '', status: 'all', modal: null, toast: null, sidebar: false, print: null, repMonth: null };
let data = null;
const t = (k) => (STR[state.lang] && STR[state.lang][k]) || k;
const dir = () => (state.lang === 'ar' ? 'rtl' : 'ltr');
const money = (n) => '$ ' + Number(n || 0).toLocaleString('en-US');
const num = (n) => Number(n || 0).toLocaleString('en-US');
const dstr = (iso) => {
  const d = new Date(iso + 'T00:00:00Z');
  return `${d.getUTCDate()} ${MONTHS[state.lang][d.getUTCMonth()]}`;
};
const todayISO = () => new Date().toISOString().slice(0, 10);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const orderTotal = (o) => o.items.reduce((s, i) => s + Number(i.qty) * Number(i.price), 0);
const custOf = (id) => data.customers.find((c) => c.id === id) || { name: '—', phone: '', city: '' };
const invOf = (orderId) => data.invoices.find((i) => i.orderId === orderId);

/* ---------- seed ---------- */
function seed() {
  const C = [
    ['سارة محمود', 'Sara Mahmoud', '059 000 1122', 'نابلس', '2025-03-11'],
    ['شركة النور للتجارة', 'Al Noor Trading', '059 000 2233', 'رام الله', '2024-11-02'],
    ['ليان حمدان', 'Layan Hamdan', '056 000 3344', 'رام الله', '2025-06-02'],
    ['مؤسسة الأمل', 'Al Amal Est.', '059 000 4455', 'الخليل', '2025-01-19'],
    ['نور عودة', 'Noor Odeh', '056 000 5566', 'عمّان', '2025-09-19'],
    ['رنا خليل', 'Rana Khalil', '059 000 6677', 'نابلس', '2025-02-14'],
  ];
  const customers = C.map((c, i) => ({ id: 'c' + (i + 1), name: c[0], nameEn: c[1], phone: c[2], city: c[3], cityEn: c[3], since: c[4] }));
  const P = [
    ['مواد بناء', 'Building materials', 240], ['أدوات كهربائية', 'Electrical tools', 180],
    ['مستلزمات مكتبية', 'Office supplies', 65], ['دهانات', 'Paints', 95], ['أدوات صحية', 'Sanitary ware', 150],
  ];
  const orders = [];
  const invoices = [];
  let on = 10470, inv = 2030;
  const statuses = ['done', 'done', 'done', 'prep', 'prep', 'new', 'cancel'];
  const pays = ['cod', 'bank', 'card'];
  const dates = ['2026-12-28', '2026-12-28', '2026-12-27', '2026-12-26', '2026-12-22', '2026-12-18', '2026-12-11', '2026-11-24', '2026-11-08', '2026-10-19', '2026-09-02', '2026-08-11', '2026-07-27', '2026-06-03', '2026-05-18', '2026-04-06', '2026-03-21', '2026-02-09'];
  for (let i = 0; i < 18; i++) {
    const c = customers[i % customers.length];
    const p = P[i % P.length];
    const qty = 1 + (i % 4);
    const o = {
      id: 'o' + on, no: 'SO-' + on, customerId: c.id, date: dates[i % dates.length],
      status: statuses[i % statuses.length], pay: pays[i % pays.length],
      items: [{ name: p[0], nameEn: p[1], qty, price: p[2] }],
    };
    orders.push(o);
    if (o.status !== 'cancel') {
      invoices.push({ id: 'i' + inv, no: 'INV-' + inv, orderId: o.id, date: o.date, status: o.status === 'done' ? 'paid' : (i % 5 === 0 ? 'late' : 'unpaid') });
      inv++;
    }
    on++;
  }
  return { company: { ar: 'شركة المشرق التجارية', en: 'Al Mashreq Trading' }, customers, orders, invoices, seq: { order: on, invoice: inv, customer: customers.length + 1 } };
}

/* ---------- storage ---------- */
const store = {
  mode: 'memory',
  async load() {
    const hosted = /(^|\.)files\.instinct\.com$/.test(location.hostname);
    if (hosted) {
      try { const raw = localStorage.getItem('almashreq'); if (raw) { this.mode = 'local'; return JSON.parse(raw); } this.mode = 'local'; }
      catch (e) { this.mode = 'memory'; }
      return null;
    }
    try {
      const r = await fetch('api/state', { headers: { Accept: 'application/json' } });
      const ct = (r.headers.get('content-type') || '').toLowerCase();
      const isApi = ct.indexOf('application/json') >= 0;
      if (isApi && r.status === 404) { this.mode = 'server'; return null; }
      if (isApi && r.ok) {
        const j = await r.json();
        if (j && Array.isArray(j.orders)) { this.mode = 'server'; return j; }
      }
    } catch (e) { /* no server */ }
    try {
      const raw = localStorage.getItem('almashreq');
      if (raw) { this.mode = 'local'; const j = JSON.parse(raw); if (j && j.orders) return j; }
      this.mode = 'local';
    } catch (e) { this.mode = 'memory'; }
    return null;
  },
  async save(d) {
    if (this.mode === 'server') {
      try { await fetch('api/state', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) }); } catch (e) { this.mode = 'memory'; }
      return;
    }
    if (this.mode === 'local') {
      try { localStorage.setItem('almashreq', JSON.stringify(d)); } catch (e) { this.mode = 'memory'; }
    }
  },
};
async function commit() { await store.save(data); render(); }

/* ---------- icons ---------- */
const I = {
  dash: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
  sales: '<path d="M3 17l5-5 4 3 6-7"/><path d="M18 8h3v3"/>',
  orders: '<path d="M6 6h15l-1.6 8.4a2 2 0 0 1-2 1.6H9.6a2 2 0 0 1-2-1.6L6 6z"/><path d="M6 6L5 3H2"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/>',
  customers: '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 11.5a3 3 0 0 0 0-6"/><path d="M18 20a6 6 0 0 0-3-5.2"/>',
  invoices: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  reports: '<path d="M4 20h16"/><rect x="6" y="12" width="3" height="6" rx="1"/><rect x="11" y="8" width="3" height="10" rx="1"/><rect x="16" y="4" width="3" height="14" rx="1"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4.6a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4z"/>',
  bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
};
const svg = (k, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;

/* ---------- derived ---------- */
function stats() {
  const live = data.orders.filter((o) => o.status !== 'cancel');
  const sales = live.reduce((s, o) => s + orderTotal(o), 0);
  const pending = data.orders.filter((o) => o.status === 'new' || o.status === 'prep').length;
  const done = data.orders.filter((o) => o.status === 'done').length;
  const unpaid = data.invoices.filter((i) => i.status !== 'paid');
  return { sales, orders: data.orders.length, pending, done, unpaidCount: unpaid.length, unpaidSum: unpaid.reduce((s, i) => s + orderTotal(data.orders.find((o) => o.id === i.orderId) || { items: [] }), 0) };
}
function monthlySales() {
  const out = MONTHS[state.lang].map(() => 0);
  data.orders.filter((o) => o.status !== 'cancel').forEach((o) => {
    const d = new Date(o.date + 'T00:00:00Z');
    out[d.getUTCMonth()] += orderTotal(o);
  });
  return out;
}
function monthOrders(mi) {
  return data.orders.filter((o) => o.status !== 'cancel' && new Date(o.date + 'T00:00:00Z').getUTCMonth() === mi);
}
function dailySales(mi) {
  const map = new Map();
  monthOrders(mi).forEach((o) => {
    const cur = map.get(o.date) || { date: o.date, sum: 0, count: 0 };
    cur.sum += orderTotal(o); cur.count += 1; map.set(o.date, cur);
  });
  return [...map.values()].sort((a, b) => (a.date < b.date ? 1 : -1));
}
function repMonth() {
  if (state.repMonth != null) return state.repMonth;
  const live = data.orders.filter((o) => o.status !== 'cancel');
  const months = [...new Set(live.map((o) => new Date(o.date + 'T00:00:00Z').getUTCMonth()))];
  const now = new Date().getUTCMonth();
  if (!months.length) return now;
  return months.includes(now) ? now : Math.max(...months);
}
function filteredOrders() {
  const q = state.q.trim().toLowerCase();
  return data.orders
    .filter((o) => state.status === 'all' || o.status === state.status)
    .filter((o) => {
      if (!q) return true;
      const c = custOf(o.customerId);
      return o.no.toLowerCase().includes(q) || (c.name || '').toLowerCase().includes(q) || (c.nameEn || '').toLowerCase().includes(q) || (c.phone || '').includes(q);
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.no < b.no ? 1 : -1));
}
function filteredCustomers() {
  const q = state.q.trim().toLowerCase();
  return data.customers.filter((c) => !q || (c.name || '').toLowerCase().includes(q) || (c.nameEn || '').toLowerCase().includes(q) || (c.phone || '').includes(q) || (c.city || '').includes(q));
}
function filteredInvoices() {
  const q = state.q.trim().toLowerCase();
  return data.invoices
    .filter((i) => state.status === 'all' || i.status === state.status)
    .filter((i) => {
      if (!q) return true;
      const o = data.orders.find((x) => x.id === i.orderId);
      const c = o ? custOf(o.customerId) : { name: '' };
      return i.no.toLowerCase().includes(q) || (o && o.no.toLowerCase().includes(q)) || (c.name || '').toLowerCase().includes(q);
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
function custStats(id) {
  const mine = data.orders.filter((o) => o.customerId === id && o.status !== 'cancel');
  return { count: mine.length, sum: mine.reduce((s, o) => s + orderTotal(o), 0), last: mine.sort((a, b) => (a.date < b.date ? 1 : -1))[0] };
}

/* ---------- shell ---------- */
const NAV = [['dash', 'dash'], ['sales', 'sales'], ['orders', 'orders'], ['customers', 'customers'], ['invoices', 'invoices'], ['reports', 'reports'], ['settings', 'settings']];
function shell(body) {
  const navHtml = NAV.map(([k]) => `<button class="am-navi ${state.route === k ? 'on' : ''}" data-act="go" data-route="${k}">${svg(k)}<span>${t(k)}</span></button>`).join('');
  const title = t(state.route);
  return `<div class="am" dir="${dir()}">
  <aside class="am-side ${state.sidebar ? 'open' : ''}">
    <div class="am-logo"><div class="am-mark">م</div><div><div class="am-lt">${esc(data.company[state.lang] || data.company.ar)}</div><div class="am-ls">${t('companySub')}</div></div></div>
    <nav class="am-nav">${navHtml}</nav>
    <div class="am-user"><span class="am-av">${state.lang === 'ar' ? 'خ' : 'K'}</span><span><b class="am-un">${t('user')}</b><i class="am-ur" style="font-style:normal">${t('role')}</i></span></div>
  </aside>
  <div class="am-main">
    <div class="am-top">
      <button class="am-burger" data-act="menu" aria-label="menu">${svg('menu')}</button>
      <div><div class="am-h1">${title}</div><div class="am-crumb">${t('dash')} / ${title}</div></div>
      <label class="am-search">${svg('search')}<input id="q" value="${esc(state.q)}" placeholder="${t('search')}" aria-label="${t('search')}"></label>
      <div class="am-lang" role="group" aria-label="language"><button class="${state.lang === 'ar' ? 'on' : ''}" data-act="lang" data-lang="ar">ع</button><button class="${state.lang === 'en' ? 'on' : ''}" data-act="lang" data-lang="en">EN</button></div>
      <div class="am-bell">${svg('bell')}<span class="am-dot"></span></div>
      <span class="am-av">${state.lang === 'ar' ? 'خ' : 'K'}</span>
    </div>
    <div class="am-body">${body}</div>
  </div>
  ${state.modal ? modalHtml() : ''}
  ${state.toast ? `<div class="am-toast"><div>${esc(state.toast)}</div></div>` : ''}
</div>`;
}

/* ---------- views ---------- */
function kpi(label, value, sub, down) {
  return `<div class="am-kpi"><div class="am-kl">${label}</div><div class="am-kv">${value}</div><div class="am-kd ${down ? 'down' : ''}">${sub}</div></div>`;
}
function statusChip(s) {
  const map = { new: ['c-new', 'stNew'], prep: ['c-prep', 'stPrep'], done: ['c-done', 'stDone'], cancel: ['c-cancel', 'stCancel'] };
  const [c, k] = map[s] || map.new;
  return `<span class="am-chip ${c}">${t(k)}</span>`;
}
function payChip(s) {
  const map = { paid: ['c-paid', 'pPaid'], unpaid: ['c-unpaid', 'pUnpaid'], late: ['c-late', 'pLate'] };
  const [c, k] = map[s] || map.unpaid;
  return `<span class="am-chip ${c}">${t(k)}</span>`;
}
function areaChart(vals) {
  const max = Math.max(...vals, 1), min = Math.min(...vals) * 0.8;
  const W = 340, H = 96;
  const pts = vals.map((v, i) => [((i / (vals.length - 1)) * W).toFixed(1), (H - ((v - min) / (max - min || 1)) * H).toFixed(1)]);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  return `<svg class="am-area" viewBox="0 0 ${W} ${H + 18}" preserveAspectRatio="none" role="img" aria-label="revenue">
  <defs><linearGradient id="amg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9A24B" stop-opacity=".38"/><stop offset="1" stop-color="#C9A24B" stop-opacity="0"/></linearGradient></defs>
  ${[0.25, 0.5, 0.75].map((f) => `<line x1="0" x2="${W}" y1="${H * f}" y2="${H * f}" stroke="#E9EEF4"/>`).join('')}
  <path d="${line} L${W} ${H} L0 ${H} Z" fill="url(#amg)"/><path d="${line}" fill="none" stroke="#0E2340" stroke-width="2.2" stroke-linejoin="round"/>
  <circle cx="${pts[pts.length - 1][0]}" cy="${pts[pts.length - 1][1]}" r="4" fill="#C9A24B" stroke="#fff" stroke-width="2"/></svg>
  <div style="display:flex;justify-content:space-between;font-size:9.5px;color:#93A2B4;margin-top:4px">${MONTHS[state.lang].map((m) => `<span>${m.slice(0, 3)}</span>`).join('')}</div>`;
}
function viewDash() {
  const s = stats();
  const m = monthlySales();
  const recent = filteredOrders().slice(0, 5);
  const top = data.customers.map((c) => ({ c, ...custStats(c.id) })).sort((a, b) => b.sum - a.sum).slice(0, 4);
  return `<div class="am-kpis">
    ${kpi(t('totalSales'), money(s.sales), '▲ 12.4% ' + t('period'))}
    ${kpi(t('ordersCount'), num(s.orders), '▲ 8.1% ' + t('period'))}
    ${kpi(t('pending'), num(s.pending), num(s.pending) + ' ' + t('today'), true)}
    ${kpi(t('completed'), num(s.done), Math.round((s.done / Math.max(1, s.orders)) * 100) + '%')}
  </div>
  <div class="am-grid2">
    <div class="am-card"><div class="am-ch"><h3>${t('revenueYear')}</h3><span class="m">${t('period')}</span></div>${areaChart(m)}</div>
    <div class="am-card"><div class="am-ch"><h3>${t('topCust')}</h3><span class="m">${t('allTime')}</span></div>
      ${top.map(({ c, sum }) => `<div style="display:flex;align-items:center;gap:9px;padding:8px 0;border-bottom:1px solid #F0F3F7">
        <span class="am-av2">${esc((c.name || '?')[0])}</span><div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:600">${esc(c.name)}</div><div style="font-size:10.5px;color:#8595A8" dir="ltr">${esc(c.phone)}</div></div>
        <b style="font-size:12px;color:#0E2340">${money(sum)}</b></div>`).join('')}
    </div>
  </div>
  <div class="am-card"><div class="am-ch"><h3>${t('recentOrders')}</h3><button class="am-btn ghost sm" data-act="go" data-route="orders">${t('viewAll')} ←</button></div>
    <div class="am-scroll"><table class="am-table"><thead><tr><th>${t('no')}</th><th>${t('customer')}</th><th>${t('date')}</th><th>${t('amount')}</th><th>${t('status')}</th></tr></thead><tbody>
    ${recent.length ? recent.map((o) => `<tr><td class="dim">${esc(o.no)}</td><td><div class="am-who"><span class="am-av2">${esc((custOf(o.customerId).name || '?')[0])}</span>${esc(custOf(o.customerId).name)}</div></td><td class="dim">${dstr(o.date)}</td><td class="num">${money(orderTotal(o))}</td><td>${statusChip(o.status)}</td></tr>`).join('') : `<tr><td colspan="5" class="am-empty">${t('emptyOrders')}</td></tr>`}
    </tbody></table></div>
  </div>`;
}
function viewOrders() {
  const list = filteredOrders();
  const tabs = [['all', t('all')], ['new', t('stNew')], ['prep', t('stPrep')], ['done', t('stDone')], ['cancel', t('stCancel')]];
  return `<div class="am-toolbar">
    <div class="am-tabs">${tabs.map(([k, l]) => `<button class="am-tab ${state.status === k ? 'on' : ''}" data-act="status" data-status="${k}">${l}</button>`).join('')}</div>
    <span style="font-size:11.5px;color:#8595A8">${list.length} ${t('results')}</span>
    <button class="am-btn gold" style="margin-inline-start:auto" data-act="newOrder">+ ${t('newOrder')}</button>
  </div>
  <div class="am-card"><div class="am-scroll"><table class="am-table wide"><thead><tr>
    <th>${t('no')}</th><th>${t('customer')}</th><th>${t('date')}</th><th>${t('items')}</th><th>${t('amount')}</th><th>${t('payment')}</th><th>${t('status')}</th><th></th></tr></thead><tbody>
    ${list.length ? list.map((o) => `<tr>
      <td class="dim">${esc(o.no)}</td>
      <td><div class="am-who"><span class="am-av2">${esc((custOf(o.customerId).name || '?')[0])}</span>${esc(custOf(o.customerId).name)}</div></td>
      <td class="dim">${dstr(o.date)}</td><td class="dim">${o.items.reduce((s, i) => s + Number(i.qty), 0)}</td>
      <td class="num">${money(orderTotal(o))}</td><td class="dim">${t(o.pay === 'cod' ? 'payCod' : o.pay === 'bank' ? 'payBank' : 'payCard')}</td>
      <td>${statusChip(o.status)}</td>
      <td><div class="am-actions">
        <button class="am-btn ghost sm" data-act="editOrder" data-id="${o.id}">${t('edit')}</button>
        <button class="am-btn danger sm" data-act="delOrder" data-id="${o.id}">${t('delete')}</button>
      </div></td></tr>`).join('') : `<tr><td colspan="8" class="am-empty">${t('emptyOrders')}</td></tr>`}
  </tbody></table></div></div>`;
}
function viewCustomers() {
  const list = filteredCustomers();
  return `<div class="am-toolbar">
    <span style="font-size:11.5px;color:#8595A8">${list.length} ${t('results')}</span>
    <button class="am-btn gold" style="margin-inline-start:auto" data-act="newCustomer">+ ${t('newCustomer')}</button></div>
  <div class="am-card"><div class="am-scroll"><table class="am-table wide"><thead><tr>
    <th>${t('customer')}</th><th>${t('phone')}</th><th>${t('city')}</th><th>${t('ordersLbl')}</th><th>${t('spent')}</th><th>${t('lastBuy')}</th><th></th></tr></thead><tbody>
    ${list.length ? list.map((c) => { const s = custStats(c.id); return `<tr>
      <td><div class="am-who"><span class="am-av2">${esc((c.name || '?')[0])}</span>${esc(c.name)}</div></td>
      <td class="dim" dir="ltr" style="text-align:end">${esc(c.phone)}</td><td class="dim">${esc(c.city)}</td>
      <td>${num(s.count)}</td><td class="num">${money(s.sum)}</td><td class="dim">${s.last ? dstr(s.last.date) : '—'}</td>
      <td><div class="am-actions"><button class="am-btn ghost sm" data-act="editCustomer" data-id="${c.id}">${t('edit')}</button>
      <button class="am-btn danger sm" data-act="delCustomer" data-id="${c.id}">${t('delete')}</button></div></td></tr>`; }).join('') : `<tr><td colspan="7" class="am-empty">${t('emptyCustomers')}</td></tr>`}
  </tbody></table></div></div>`;
}
function viewInvoices() {
  const list = filteredInvoices();
  const s = stats();
  const paid = data.invoices.filter((i) => i.status === 'paid').reduce((x, i) => x + orderTotal(data.orders.find((o) => o.id === i.orderId) || { items: [] }), 0);
  const due = data.invoices.filter((i) => i.status !== 'paid').reduce((x, i) => x + orderTotal(data.orders.find((o) => o.id === i.orderId) || { items: [] }), 0);
  const tabs = [['all', t('all')], ['paid', t('pPaid')], ['unpaid', t('pUnpaid')], ['late', t('pLate')]];
  return `<div class="am-grid3">
    ${kpi(t('collected'), money(paid), Math.round((paid / Math.max(1, paid + due)) * 100) + '% ' + t('allTime'))}
    ${kpi(t('outstanding'), money(due), s.unpaidCount + ' ' + t('invoiceNo'), true)}
    ${kpi(t('overdue'), num(data.invoices.filter((i) => i.status === 'late').length), t('thisMonth'), true)}
  </div>
  <div class="am-toolbar"><div class="am-tabs">${tabs.map(([k, l]) => `<button class="am-tab ${state.status === k ? 'on' : ''}" data-act="status" data-status="${k}">${l}</button>`).join('')}</div>
    <button class="am-btn gold" style="margin-inline-start:auto" data-act="newInvoice">+ ${t('newInvoice')}</button></div>
  <div class="am-card"><div class="am-scroll"><table class="am-table wide"><thead><tr>
    <th>${t('invoiceNo')}</th><th>${t('orderRef')}</th><th>${t('customer')}</th><th>${t('date')}</th><th>${t('amount')}</th><th>${t('status')}</th><th></th></tr></thead><tbody>
    ${list.length ? list.map((i) => { const o = data.orders.find((x) => x.id === i.orderId); const c = o ? custOf(o.customerId) : { name: '—' }; return `<tr>
      <td class="dim">${esc(i.no)}</td><td class="dim">${o ? esc(o.no) : '—'}</td><td>${esc(c.name)}</td><td class="dim">${dstr(i.date)}</td>
      <td class="num">${money(o ? orderTotal(o) : 0)}</td><td>${payChip(i.status)}</td>
      <td><div class="am-actions">
        ${i.status !== 'paid' ? `<button class="am-btn ghost sm" data-act="payInvoice" data-id="${i.id}">${t('markPaid')}</button>` : ''}
        <button class="am-btn ghost sm" data-act="printInvoice" data-id="${i.id}">${t('print')}</button>
      </div></td></tr>`; }).join('') : `<tr><td colspan="7" class="am-empty">${t('emptyInvoices')}</td></tr>`}
  </tbody></table></div></div>`;
}
function viewSales() {
  const m = monthlySales();
  const max = Math.max(...m, 1);
  const done = data.orders.filter((o) => o.status !== 'cancel').sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 8);
  return `<div class="am-kpis">
    ${kpi(t('totalSales'), money(stats().sales), t('allTime'))}
    ${kpi(t('thisMonth'), money(m[new Date().getUTCMonth()] || m[11]), t('period'))}
    ${kpi(t('ordersCount'), num(stats().orders), t('allTime'))}
    ${kpi(t('unpaidInv'), money(stats().unpaidSum), stats().unpaidCount + ' ' + t('invoiceNo'), true)}
  </div>
  <div class="am-card"><div class="am-ch"><h3>${t('monthly')}</h3><span class="m">${t('reportNote')}</span></div>
    <div class="am-bars">${m.map((v, i) => `<div class="am-barcol"><div class="am-bar ${i === 11 ? 'hi' : ''}" style="height:${Math.round((v / max) * 100)}%" title="${money(v)}"></div><span>${MONTHS[state.lang][i].slice(0, 3)}</span></div>`).join('')}</div></div>
  <div class="am-card"><div class="am-ch"><h3>${t('sales')}</h3><button class="am-btn ghost sm" data-act="newOrder">+ ${t('newOrder')}</button></div>
    <div class="am-scroll"><table class="am-table wide"><thead><tr><th>${t('no')}</th><th>${t('customer')}</th><th>${t('date')}</th><th>${t('amount')}</th><th>${t('status')}</th></tr></thead><tbody>
    ${done.map((o) => `<tr><td class="dim">${esc(o.no)}</td><td>${esc(custOf(o.customerId).name)}</td><td class="dim">${dstr(o.date)}</td><td class="num">${money(orderTotal(o))}</td><td>${statusChip(o.status)}</td></tr>`).join('')}
    </tbody></table></div></div>`;
}
function viewReports() {
  const mi = repMonth();
  const daily = dailySales(mi);
  const mOrders = monthOrders(mi);
  const mSum = mOrders.reduce((s, o) => s + orderTotal(o), 0);
  const best = daily.slice().sort((a, b) => b.sum - a.sum)[0];
  const dmax = Math.max(1, ...daily.map((d) => d.sum));
  const m = monthlySales();
  const max = Math.max(...m, 1);
  const monthOpts = MONTHS[state.lang].map((name, i) => `<option value="${i}" ${i === mi ? 'selected' : ''}>${name} 2026</option>`).join('');
  const top = data.customers.map((c) => ({ c, ...custStats(c.id) })).sort((a, b) => b.sum - a.sum).slice(0, 5);
  return `<div class="am-kpis">
    ${kpi(t('totalSales'), money(stats().sales), t('allTime'))}
    ${kpi(t('monthSales'), money(mSum), MONTHS[state.lang][mi])}
    ${kpi(t('repOrders'), num(mOrders.length), MONTHS[state.lang][mi])}
    ${kpi(t('bestDay'), best ? money(best.sum) : '—', best ? dstr(best.date) : '')}
  </div>
  <div class="am-card"><div class="am-ch"><h3>${t('repDaily')}</h3>
    <div style="display:flex;gap:8px;align-items:center">
      <select data-act="setRepMonth" aria-label="${t('repDaily')}" style="height:34px;border:1px solid var(--line);border-radius:8px;padding:0 8px;font-family:inherit;font-size:12px;background:#fff;color:#16202B">${monthOpts}</select>
      <button class="am-btn sm" data-act="genReport">${t('genReport')}</button>
    </div></div>
    <div class="am-scroll" style="max-height:320px">
      <table class="am-table wide"><thead><tr><th>${t('dayCol')}</th><th>${t('repOrders')}</th><th>${t('amount')}</th><th style="width:34%">${t('share')}</th></tr></thead><tbody>
      ${daily.length ? daily.map((d) => `<tr><td class="dim">${dstr(d.date)}</td><td>${d.count}</td><td class="num">${money(d.sum)}</td>
        <td><div class="am-mini"><i style="width:${Math.round((d.sum / dmax) * 100)}%"></i></div></td></tr>`).join('')
        : `<tr><td colspan="4" class="dim" style="text-align:center;padding:20px">${t('noData')}</td></tr>`}
      </tbody></table>
    </div></div>
  <div class="am-grid2">
    <div class="am-card"><div class="am-ch"><h3>${t('repMonthly')}</h3><span class="m">${t('reportNote')}</span></div>
      <div class="am-bars">${m.map((v, i) => `<div class="am-barcol"><div class="am-bar ${i === mi ? 'hi' : ''}" style="height:${Math.round((v / max) * 100)}%" title="${money(v)}"></div><span>${MONTHS[state.lang][i].slice(0, 3)}</span></div>`).join('')}</div></div>
    <div class="am-card"><div class="am-ch"><h3>${t('topCust')}</h3></div>
      ${top.map(({ c, sum, count }) => `<div style="display:grid;grid-template-columns:1fr 60px 70px;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid #F0F3F7;font-size:12px">
        <span>${esc(c.name)}</span><span class="dim" style="color:#8595A8">${count} ${t('ordersLbl')}</span><b style="color:#0E2340;text-align:end">${money(sum)}</b></div>`).join('')}</div>
  </div>`;
}
function viewSettings() {
  const mode = store.mode === 'server' ? t('serverMode') : store.mode === 'local' ? t('localMode') : t('memoryMode');
  return `<div class="am-grid2">
    <div class="am-card"><div class="am-ch"><h3>${t('settingsTitle')}</h3></div>
      <div class="am-field" style="margin-bottom:12px"><label>${t('companyName')}</label>
        <input id="companyName" value="${esc(data.company[state.lang] || data.company.ar)}"></div>
      <div class="am-field" style="margin-bottom:12px"><label>${t('language')}</label>
        <div class="am-lang" style="width:max-content"><button class="${state.lang === 'ar' ? 'on' : ''}" data-act="lang" data-lang="ar">عربي</button><button class="${state.lang === 'en' ? 'on' : ''}" data-act="lang" data-lang="en">English</button></div></div>
      <div class="am-field"><label>${t('storage')}</label><div class="am-hint">${mode}</div></div>
      <div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
        <button class="am-btn" data-act="saveCompany">${t('save')}</button>
        <button class="am-btn danger" data-act="reset">${t('reset')}</button>
      </div>
      <div class="am-hint" style="margin-top:8px">${t('resetHint')}</div>
    </div>
    <div class="am-card"><div class="am-ch"><h3>${t('exportData')}</h3></div>
      <textarea id="export" readonly style="width:100%;height:220px;border:1px solid var(--line);border-radius:9px;padding:10px;font-size:11px;font-family:monospace;direction:ltr" >${esc(JSON.stringify(data, null, 1))}</textarea>
    </div>
  </div>`;
}
const VIEWS = { dash: viewDash, sales: viewSales, orders: viewOrders, customers: viewCustomers, invoices: viewInvoices, reports: viewReports, settings: viewSettings };

/* ---------- modals ---------- */
function modalHtml() {
  const m = state.modal;
  const wrap = (title, body, footer) => `<div class="am-overlay" data-act="overlay"><div class="am-modal" role="dialog" aria-modal="true" aria-label="${esc(title)}">
    <div class="am-modal-h"><h3>${esc(title)}</h3><button class="am-x" data-act="close" aria-label="${t('close')}">×</button></div>
    <div class="am-modal-b">${body}</div><div class="am-modal-f">${footer}</div></div></div>`;

  if (m.type === 'order') {
    const f = state.form;
    const custOpts = data.customers.map((c) => `<option value="${c.id}" ${c.id === f.customerId ? 'selected' : ''}>${esc(c.name)}</option>`).join('');
    const stOpts = [['new', t('stNew')], ['prep', t('stPrep')], ['done', t('stDone')], ['cancel', t('stCancel')]]
      .map(([k, l]) => `<option value="${k}" ${k === f.status ? 'selected' : ''}>${l}</option>`).join('');
    const payOpts = [['cod', t('payCod')], ['bank', t('payBank')], ['card', t('payCard')]]
      .map(([k, l]) => `<option value="${k}" ${k === f.pay ? 'selected' : ''}>${l}</option>`).join('');
    const items = f.items.map((it, i) => `<div class="am-row3" style="display:grid;grid-template-columns:1fr 70px 90px 32px;gap:8px;margin-bottom:8px">
      <input data-item="name" data-i="${i}" value="${esc(it.name)}" placeholder="${t('itemName')}" aria-label="${t('itemName')}">
      <input data-item="qty" data-i="${i}" type="number" min="1" step="1" value="${esc(it.qty)}" aria-label="${t('qty')}">
      <input data-item="price" data-i="${i}" type="number" min="0" step="1" value="${esc(it.price)}" aria-label="${t('price')}">
      <button class="am-btn danger sm" data-act="delItem" data-i="${i}" aria-label="${t('delete')}">×</button></div>`).join('');
    return wrap(m.id ? t('edit') + ' — ' + t('newOrder') : t('newOrder'), `
      <div class="am-row2">
        <div class="am-field"><label>${t('customer')}</label><select id="f-customer">${custOpts}</select></div>
        <div class="am-field"><label>${t('date')}</label><input id="f-date" type="date" value="${esc(f.date)}"></div>
      </div>
      <div class="am-row2">
        <div class="am-field"><label>${t('status')}</label><select id="f-status">${stOpts}</select></div>
        <div class="am-field"><label>${t('payment')}</label><select id="f-pay">${payOpts}</select></div>
      </div>
      <div class="am-field"><label>${t('items')}</label>${items}
        <button class="am-btn ghost sm" style="width:max-content" data-act="addItem">${t('addItem')}</button></div>
      <div style="display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:10px;font-size:13px">
        <span>${t('total')}</span><b id="f-total" style="color:#0E2340">${money(f.items.reduce((s, i) => s + (Number(i.qty) || 0) * (Number(i.price) || 0), 0))}</b></div>`,
      `<button class="am-btn ghost" data-act="close">${t('cancel')}</button><button class="am-btn" data-act="saveOrder">${t('save')}</button>`);
  }

  if (m.type === 'customer') {
    const f = state.form;
    return wrap(m.id ? t('edit') + ' — ' + t('customer') : t('newCustomer'), `
      <div class="am-field"><label>${t('customer')} (${state.lang === 'ar' ? 'عربي' : 'Arabic'})</label><input id="c-name" value="${esc(f.name || '')}"></div>
      <div class="am-field"><label>${t('customer')} (${state.lang === 'ar' ? 'English' : 'English'})</label><input id="c-nameEn" value="${esc(f.nameEn || '')}" dir="ltr"></div>
      <div class="am-row2">
        <div class="am-field"><label>${t('phone')}</label><input id="c-phone" value="${esc(f.phone || '')}" dir="ltr" placeholder="059 000 0000"></div>
        <div class="am-field"><label>${t('city')}</label><input id="c-city" value="${esc(f.city || '')}"></div>
      </div>`,
      `<button class="am-btn ghost" data-act="close">${t('cancel')}</button><button class="am-btn" data-act="saveCustomer">${t('save')}</button>`);
  }

  if (m.type === 'invoice') {
    const avail = data.orders.filter((o) => !invOf(o.id) && o.status !== 'cancel');
    return wrap(t('newInvoice'), `
      <div class="am-field"><label>${t('orderRef')}</label><select id="i-order">
        ${avail.length ? avail.map((o) => `<option value="${o.id}">${esc(o.no)} — ${esc(custOf(o.customerId).name)} — ${money(orderTotal(o))}</option>`).join('') : `<option value="">—</option>`}
      </select></div>
      <div class="am-hint">${avail.length ? '' : t('noResults')}</div>`,
      `<button class="am-btn ghost" data-act="close">${t('cancel')}</button><button class="am-btn" data-act="saveInvoice" ${avail.length ? '' : 'disabled'}>${t('save')}</button>`);
  }

  if (m.type === 'print') {
    const inv = data.invoices.find((i) => i.id === m.id);
    const o = data.orders.find((x) => x.id === inv.orderId);
    const c = custOf(o.customerId);
    const rows = o.items.map((it) => `<tr><td>${esc(state.lang === 'ar' ? it.name : (it.nameEn || it.name))}</td><td style="text-align:center">${it.qty}</td><td style="text-align:end">${money(it.price)}</td><td style="text-align:end" class="num">${money(it.qty * it.price)}</td></tr>`).join('');
    return `<div class="am-overlay" data-act="overlay"><div class="am-modal" style="width:min(620px,100%)">
      <div class="am-modal-h"><h3>${t('printTitle')} ${esc(inv.no)}</h3><button class="am-x" data-act="close">×</button></div>
      <div class="am-modal-b" id="printArea">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid var(--navy);padding-bottom:10px">
          <div><div style="font-size:16px;font-weight:800;color:var(--navy)">${esc(data.company[state.lang] || data.company.ar)}</div>
            <div style="font-size:10.5px;color:#8595A8;letter-spacing:.08em">${t('companySub')}</div></div>
          <div style="text-align:end;font-size:11.5px;color:#6B7C91"><div>${t('invoiceNo')}: <b style="color:#0E2340">${esc(inv.no)}</b></div>
            <div>${t('invoiceDate')}: ${dstr(inv.date)}</div><div>${t('orderRef')}: ${esc(o.no)}</div></div>
        </div>
        <div style="display:flex;gap:20px;font-size:12px;margin-top:10px">
          <div style="flex:1"><div style="color:#8595A8;font-size:10.5px;margin-bottom:3px">${t('billTo')}</div><b>${esc(c.name)}</b><div style="color:#6B7C91">${esc(c.phone)} · ${esc(c.city)}</div></div>
          <div style="flex:1"><div style="color:#8595A8;font-size:10.5px;margin-bottom:3px">${t('payment')}</div>${t(o.pay === 'cod' ? 'payCod' : o.pay === 'bank' ? 'payBank' : 'payCard')}<div style="margin-top:4px">${payChip(inv.status)}</div></div>
        </div>
        <table class="am-table" style="margin-top:12px"><thead><tr><th>${t('itemName')}</th><th style="text-align:center">${t('qty')}</th><th style="text-align:end">${t('price')}</th><th style="text-align:end">${t('total')}</th></tr></thead><tbody>${rows}</tbody></table>
        <div style="display:flex;justify-content:flex-end;gap:20px;border-top:1px solid var(--line);margin-top:8px;padding-top:8px;font-size:13px">
          <span>${t('subtotal')}</span><b class="num">${money(orderTotal(o))}</b></div>
        <div style="text-align:center;font-size:9.5px;color:#A6B2C0;margin-top:14px">${t('companySub')}</div>
      </div>
      <div class="am-modal-f"><button class="am-btn ghost" data-act="close">${t('close')}</button><button class="am-btn" data-act="doPrint">${t('print')}</button></div></div></div>`;
  }
  if (m.type === 'report') {
    const mi = m.month;
    const daily = dailySales(mi);
    const mOrders = monthOrders(mi);
    const mSum = mOrders.reduce((s, o) => s + orderTotal(o), 0);
    const avg = mOrders.length ? Math.round(mSum / mOrders.length) : 0;
    const best = daily.slice().sort((a, b) => b.sum - a.sum)[0];
    const top = data.customers
      .map((c) => { const mine = mOrders.filter((o) => o.customerId === c.id); return { c, sum: mine.reduce((s, o) => s + orderTotal(o), 0), count: mine.length }; })
      .filter((x) => x.count).sort((a, b) => b.sum - a.sum).slice(0, 5);
    const rows = daily.map((d) => `<tr><td>${dstr(d.date)}</td><td style="text-align:center">${d.count}</td><td style="text-align:end" class="num">${money(d.sum)}</td></tr>`).join('');
    const topRows = top.map((x) => `<tr><td>${esc(x.c.name)}</td><td style="text-align:center">${x.count}</td><td style="text-align:end" class="num">${money(x.sum)}</td></tr>`).join('');
    const period = MONTHS[state.lang][mi] + ' 2026';
    return `<div class="am-overlay" data-act="overlay"><div class="am-modal tall" style="width:min(660px,100%)">
      <div class="am-modal-h"><h3>${t('repTitle')} — ${period}</h3><button class="am-x" data-act="close">×</button></div>
      <div class="am-modal-b" id="printArea">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid var(--navy);padding-bottom:10px">
          <div><div style="font-size:16px;font-weight:800;color:var(--navy)">${esc(data.company[state.lang] || data.company.ar)}</div>
            <div style="font-size:10.5px;color:#8595A8;letter-spacing:.08em">${t('companySub')}</div></div>
          <div style="text-align:end;font-size:11.5px;color:#6B7C91"><div><b style="color:#0E2340">${t('repTitle')}</b></div>
            <div>${period}</div><div>${t('repIssued')}: ${dstr(todayISO())}</div></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:10px;margin-top:12px">
          <div style="background:#F6F8FB;border-radius:9px;padding:9px 10px"><div style="font-size:10.5px;color:#8595A8">${t('totalSales')}</div><b class="num" style="color:#0E2340">${money(mSum)}</b></div>
          <div style="background:#F6F8FB;border-radius:9px;padding:9px 10px"><div style="font-size:10.5px;color:#8595A8">${t('repOrders')}</div><b class="num" style="color:#0E2340">${num(mOrders.length)}</b></div>
          <div style="background:#F6F8FB;border-radius:9px;padding:9px 10px"><div style="font-size:10.5px;color:#8595A8">${t('avgOrder')}</div><b class="num" style="color:#0E2340">${money(avg)}</b></div>
          <div style="background:#F6F8FB;border-radius:9px;padding:9px 10px"><div style="font-size:10.5px;color:#8595A8">${t('bestDay')}</div><b class="num" style="color:#0E2340">${best ? money(best.sum) : '—'}</b></div>
        </div>
        <div style="font-size:12px;font-weight:700;color:#0E2340;margin:14px 0 6px">${t('repDailyTbl')}</div>
        <table class="am-table" style="width:100%"><thead><tr><th>${t('dayCol')}</th><th style="text-align:center">${t('repOrders')}</th><th style="text-align:end">${t('amount')}</th></tr></thead>
          <tbody>${rows || `<tr><td colspan="3" style="text-align:center;color:#8595A8">${t('noData')}</td></tr>`}</tbody></table>
        <div style="font-size:12px;font-weight:700;color:#0E2340;margin:14px 0 6px">${t('repTopTbl')}</div>
        <table class="am-table" style="width:100%"><thead><tr><th>${t('customer')}</th><th style="text-align:center">${t('repOrders')}</th><th style="text-align:end">${t('amount')}</th></tr></thead>
          <tbody>${topRows || `<tr><td colspan="3" style="text-align:center;color:#8595A8">${t('noData')}</td></tr>`}</tbody></table>
        <div style="text-align:center;font-size:9.5px;color:#A6B2C0;margin-top:14px">${t('companySub')}</div>
      </div>
      <div class="am-modal-f"><button class="am-btn ghost" data-act="close">${t('close')}</button><button class="am-btn" data-act="doPrint">${t('print')}</button></div>
    </div></div>`;
  }
  return '';
}

/* ---------- actions ---------- */
function toast(msg) { state.toast = msg; render(); setTimeout(() => { state.toast = null; render(); }, 2200); }
function captureForm() {
  const f = state.form; if (!f) return;
  const g = (id) => document.getElementById(id);
  if (state.modal.type === 'order') {
    f.customerId = g('f-customer').value; f.date = g('f-date').value; f.status = g('f-status').value; f.pay = g('f-pay').value;
    f.items = [...document.querySelectorAll('[data-item="name"]')].map((el, i) => ({
      name: el.value, qty: Number(document.querySelectorAll('[data-item="qty"]')[i].value) || 1,
      price: Number(document.querySelectorAll('[data-item="price"]')[i].value) || 0,
    }));
  } else if (state.modal.type === 'customer') {
    f.name = g('c-name').value; f.nameEn = g('c-nameEn').value; f.phone = g('c-phone').value; f.city = g('c-city').value;
  }
}
function updateTotal() {
  const el = document.getElementById('f-total'); if (!el) return;
  const sum = [...document.querySelectorAll('[data-item="qty"]')].reduce((s, q, i) => {
    const p = document.querySelectorAll('[data-item="price"]')[i];
    return s + (Number(q.value) || 0) * (Number(p.value) || 0);
  }, 0);
  el.textContent = money(sum);
}
async function onAct(act, el) {
  const id = el.dataset.id;
  if (act === 'go') { state.route = el.dataset.route; state.status = 'all'; state.sidebar = false; render(); return; }
  if (act === 'setRepMonth') { state.repMonth = Number(el.value); render(); return; }
  if (act === 'genReport') { state.modal = { type: 'report', month: repMonth() }; render(); return; }
  if (act === 'menu') { state.sidebar = !state.sidebar; render(); return; }
  if (act === 'lang') { state.lang = el.dataset.lang; render(); return; }
  if (act === 'status') { state.status = el.dataset.status; render(); return; }
  if (act === 'close') { state.modal = null; render(); return; }
  if (act === 'overlay') { if (el === el.currentTarget) { state.modal = null; render(); } return; }

  if (act === 'newOrder') {
    state.modal = { type: 'order', id: null };
    state.form = { customerId: data.customers[0] ? data.customers[0].id : '', date: todayISO(), status: 'new', pay: 'cod', items: [{ name: '', qty: 1, price: 0 }] };
    render(); return;
  }
  if (act === 'editOrder') {
    const o = data.orders.find((x) => x.id === id);
    state.modal = { type: 'order', id };
    state.form = { customerId: o.customerId, date: o.date, status: o.status, pay: o.pay, items: o.items.map((i) => ({ ...i })) };
    render(); return;
  }
  if (act === 'addItem') { captureForm(); state.form.items.push({ name: '', qty: 1, price: 0 }); render(); return; }
  if (act === 'delItem') { captureForm(); state.form.items.splice(Number(el.dataset.i), 1); if (!state.form.items.length) state.form.items.push({ name: '', qty: 1, price: 0 }); render(); return; }
  if (act === 'saveOrder') {
    captureForm();
    const f = state.form;
    const items = f.items.filter((i) => i.name.trim() && Number(i.qty) > 0);
    if (!f.customerId || !items.length) { toast(t('required')); return; }
    if (state.modal.id) {
      const o = data.orders.find((x) => x.id === state.modal.id);
      Object.assign(o, { customerId: f.customerId, date: f.date, status: f.status, pay: f.pay, items });
    } else {
      const no = 'SO-' + data.seq.order++;
      data.orders.push({ id: 'o' + no.slice(3), no, customerId: f.customerId, date: f.date, status: f.status, pay: f.pay, items });
    }
    state.modal = null; await commit(); toast(t('saved')); return;
  }
  if (act === 'delOrder') { data.orders = data.orders.filter((o) => o.id !== id); data.invoices = data.invoices.filter((i) => i.orderId !== id); await commit(); toast(t('deleted')); return; }

  if (act === 'newCustomer') { state.modal = { type: 'customer', id: null }; state.form = { name: '', nameEn: '', phone: '', city: '' }; render(); return; }
  if (act === 'editCustomer') { const c = data.customers.find((x) => x.id === id); state.modal = { type: 'customer', id }; state.form = { ...c }; render(); return; }
  if (act === 'saveCustomer') {
    captureForm();
    const f = state.form;
    if (!f.name.trim()) { toast(t('required')); return; }
    if (state.modal.id) { Object.assign(data.customers.find((x) => x.id === state.modal.id), { name: f.name, nameEn: f.nameEn, phone: f.phone, city: f.city }); }
    else { data.customers.push({ id: 'c' + data.seq.customer++, name: f.name, nameEn: f.nameEn, phone: f.phone, city: f.city, since: todayISO() }); }
    state.modal = null; await commit(); toast(t('saved')); return;
  }
  if (act === 'delCustomer') { data.customers = data.customers.filter((c) => c.id !== id); await commit(); toast(t('deleted')); return; }

  if (act === 'newInvoice') { state.modal = { type: 'invoice' }; render(); return; }
  if (act === 'saveInvoice') {
    const oid = document.getElementById('i-order').value;
    const o = data.orders.find((x) => x.id === oid);
    if (!o) { toast(t('required')); return; }
    data.invoices.push({ id: 'i' + data.seq.invoice, no: 'INV-' + data.seq.invoice++, orderId: oid, date: o.date, status: 'unpaid' });
    state.modal = null; await commit(); toast(t('saved')); return;
  }
  if (act === 'payInvoice') { const inv = data.invoices.find((i) => i.id === id); inv.status = 'paid'; await commit(); toast(t('saved')); return; }
  if (act === 'printInvoice') { state.modal = { type: 'print', id }; render(); return; }
  if (act === 'doPrint') { try { window.print(); } catch (e) { toast(t('print')); } return; }

  if (act === 'saveCompany') {
    const v = document.getElementById('companyName').value.trim();
    if (v) { data.company[state.lang] = v; await commit(); toast(t('saved')); }
    return;
  }
  if (act === 'reset') { data = seed(); await commit(); toast(t('saved')); return; }
}

/* ---------- mount ---------- */
let rootEl = null;
export async function mountApp(root) {
  rootEl = root;
  const loaded = await store.load();
  data = loaded || seed();
  if (!loaded) await store.save(data);
  rootEl.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]');
    if (!el || !rootEl.contains(el)) return;
    e.preventDefault();
    onAct(el.dataset.act, el);
  });
  rootEl.addEventListener('input', (e) => {
    if (e.target.id === 'q') {
      state.q = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const q = document.getElementById('q');
      if (q) { q.focus(); try { q.setSelectionRange(pos, pos); } catch (err) { /* noop */ } }
      return;
    }
    if (e.target.closest('.am-modal') && e.target.dataset.item) updateTotal();
  });
  rootEl.addEventListener('change', (e) => {
    const el = e.target.closest('[data-act]');
    if (el && rootEl.contains(el) && el.tagName === 'SELECT') onAct(el.dataset.act, el);
  });
  render();
}
function render() {
  if (!rootEl) return;
  rootEl.innerHTML = shell((VIEWS[state.route] || viewDash)());
  document.documentElement.lang = state.lang;
  document.documentElement.dir = dir();
}
