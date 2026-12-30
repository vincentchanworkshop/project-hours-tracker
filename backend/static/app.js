/* Project Hours Tracker — Bilingual (EN / 繁體中文) Client */
const I18N = {
  en: {
    'brand.name': 'Project Hours Tracker',
    'nav.dashboard': 'Overview',
    'nav.calendar': 'Timesheet',
    'nav.projects': 'Projects',
    'nav.groups': 'Groups',
    'nav.users': 'Members',
    'nav.audit': 'Audit Log',
    'login.subtitle': 'Sign in to continue',
    'login.email': 'Email',
    'login.password': 'Password',
    'login.submit': 'Sign in',
    'login.logout': 'Sign out',
    'login.invalid': 'Invalid email or password.',
    'login.demoTitle': 'Demo accounts (click to auto-fill)',
    'usr.title': 'Members & User Accounts',
    'usr.subtitle': 'Create, edit, disable, or delete members with login passwords and user groups.',
    'usr.new': 'New Member',
    'usr.edit': 'Edit',
    'usr.editTitle': 'Edit User / Reset Password',
    'usr.role': 'Role',
    'usr.pwNew': 'Password (min 6 chars)',
    'usr.pwReset': 'New Password (leave blank to keep)',
    'usr.deactivate': 'Disable',
    'usr.activate': 'Enable',
    'usr.saved': 'User account saved.',
    'usr.created': 'User account created.',
    'usr.disabled': 'Disabled',
    'usr.deleted': 'Member removed.',
    'usr.confirmDelete': 'Remove {n}? ({c} time entries will also be deleted.)',
    'theme.dark': 'Dark',
    'theme.light': 'Light',

    'dash.title': 'Project Hours Overview',
    'dash.subtitle': 'Actual logged hours compared with monthly targets across active engagements.',
    'dash.export': 'Export CSV',
    'dash.chartProjects': 'Hours Used vs Target',
    'dash.chartProjectsHint': 'Billable & non-billable against target',
    'dash.chartRoles': 'Hours by Role',
    'dash.chartRolesHint': 'PM · SA · DR · Support',
    'dash.chartScurve': 'Cumulative Hours',
    'dash.chartScurveHint': 'Actual vs linear plan',
    'dash.modeBurnup': 'Burn-Up',
    'dash.modeBurndown': 'Sprint Burn-Down',
    'dash.burndownTitle': 'Sprint Burn Down Chart',
    'dash.burndownHint': 'Remaining hours vs ideal burn-down',
    'dash.remainingActual': 'Remaining Actual (h)',
    'dash.remainingIdeal': 'Ideal Burn-Down (h)',
    'dash.tableTitle': 'Active Projects',
    'dash.tableHint': 'Warning at 75% · Review at 90% · Over cap at 100%',

    'kpi.usedTarget': 'Used / Target Hours',
    'kpi.burnRate': 'Budget Used',
    'kpi.billableSplit': 'Billable {b}h · Non-billable {n}h',
    'kpi.realization': 'Billable Ratio',
    'kpi.wip': 'Unbilled value: HK${v}',
    'kpi.alerts': 'Projects Requiring Attention',
    'kpi.over': 'Over cap',
    'kpi.review': '90%+ review',
    'kpi.notice': '75%+ notice',

    'cal.title': 'Monthly Timesheet Calendar',
    'cal.subtitle': 'Click any day cell to log or update hours. Daily totals above 12h require remarks; max 24h.',
    'cal.add': 'Log Hours',
    'cal.recent': 'Recent Entries',
    'cal.rowHeader': 'Project · Group · Member',
    'cal.total': 'Total',
    'cal.selectMode': 'Multi-Select',
    'cal.exitSelectMode': 'Exit Select',
    'cal.clearSel': 'Clear',
    'cal.deleteSelected': 'Delete Selected ({n})',
    'cal.confirmBulkDelete': 'Delete {n} selected time entries?',
    'cal.bulkDeleted': 'Deleted {n} time entries.',
    'cal.copyRange': 'Copy Period',
    'copy.title': 'Copy & Paste Period Hours',
    'copy.subtitle': 'Copy logged hours from a selected date range to later in this month or next month.',
    'copy.presetWeek1': '1st Week (1–7)',
    'copy.presetMonth': 'Whole Month',
    'copy.targetNextWeek': 'Paste: +7 Days',
    'copy.targetNextMonth': 'Paste: Next Month (1st)',
    'copy.from': 'Copy From',
    'copy.to': 'Copy To',
    'copy.targetStart': 'Paste Starting On',
    'copy.overwrite': 'Overwrite existing entries on target dates',
    'copy.submit': 'Copy & Paste',
    'copy.done': 'Copied: {c} added, {u} updated, {s} skipped.',

    'proj.title': 'Projects & Target Hours',
    'proj.subtitle': 'Adjust target hours with a reason and change request reference. Previous baselines are kept.',
    'proj.editTarget': 'Edit Target',
    'proj.new': 'New Project',
    'proj.editTitle': 'Edit Project',
    'proj.brand': 'Brand / Product',
    'proj.brandKind': 'Brand / Product',
    'proj.kindBrand': 'Brand',
    'proj.kindProduct': 'Product',
    'proj.brandName': 'Brand Name',
    'proj.productName': 'Product Name',
    'proj.brandPlaceholder': 'Enter brand name',
    'proj.productPlaceholder': 'Enter product name',
    'proj.region': 'Region',
    'proj.created': 'Project created.',
    'proj.updated': 'Project updated.',
    'proj.statusMsg': 'Project {c} {s}.',
    'proj.restored': 'Project restored.',
    'proj.confirmDelete': 'Remove project {c}? ({e} time entries will also be deleted.)',
    'proj.itemType': 'Type',
    'proj.filterAll': 'All Types',
    'proj.typeProject': 'Project',
    'proj.typeProduct': 'Product',
    'proj.startDate': 'Target Start Date',
    'proj.endDate': 'Target End Date',
    'proj.dateRange': 'Dates: {s} → {e}',
    'proj.target': 'Target',
    'proj.buffer': 'Reserve',
    'proj.rollover': 'Rollover',
    'proj.lastChange': 'Last revision: v{v} ({o} → {n}h · {r} {c})',

    'grp.title': 'User Groups',
    'grp.subtitle': 'Manage role groups and default hourly billing rates. Groups with logged hours are archived instead of deleted.',
    'grp.new': 'New Group',
    'grp.archive': 'Archive',
    'grp.delete': 'Delete',
    'grp.restore': 'Restore',
    'grp.active': 'Active',
    'grp.archived': 'Archived',

    'recon.title': 'Bank Reconciliation',
    'recon.subtitle': 'Import HSBC HK or Hang Seng CSV statements and match incoming payments to open invoices.',
    'recon.upload': 'Import CSV',
    'recon.match': 'Auto-Match',
    'recon.invoicesTitle': 'Open Invoices (AR)',
    'recon.linesTitle': 'Bank Statement Lines',
    'recon.sumInvoices': 'Invoices',
    'recon.sumOpenAr': 'Open AR Lines',
    'recon.sumMatched': 'Matched Lines',
    'recon.sumUnmatched': 'Needs Review',

    'audit.title': 'Audit Log',
    'audit.subtitle': 'Chronological record of changes, imports, and reconciliations.',
    'audit.valid': 'Verified ({n} records)',
    'audit.broken': 'Integrity error at #{id}',

    'col.code': 'Code',
    'col.project': 'Project',
    'col.model': 'Billing',
    'col.target': 'Target (h)',
    'col.billable': 'Billable (h)',
    'col.nonbill': 'Non-bill (h)',
    'col.actual': 'Actual (h)',
    'col.progress': 'Usage',
    'col.status': 'Status',
    'col.date': 'Date',
    'col.group': 'Group',
    'col.user': 'Member',
    'col.hours': 'Hours',
    'col.type': 'Type',
    'col.remarks': 'Remarks',
    'col.name': 'Name',
    'col.rate': 'Rate (HK$/h)',
    'col.members': 'Members',
    'col.entries': 'Entries',
    'col.actions': 'Actions',
    'col.invoice': 'Invoice',
    'col.client': 'Client',
    'col.total': 'Total',
    'col.openAr': 'Balance',
    'col.dateRef': 'Date / Account',
    'col.amount': 'Amount',
    'col.posting': 'Matched Invoice / Entry',
    'col.time': 'Time',
    'col.actor': 'Actor',
    'col.action': 'Action',
    'col.entity': 'Record',
    'col.summary': 'Details',
    'col.refHash': 'Ref',

    'modal.logTitle': 'Log Hours',
    'modal.remarksHint': 'Remarks (min 20 chars if daily total > 12h)',
    'modal.groupTitle': 'Create User Group',
    'modal.groupEditTitle': 'Edit User Group',
    'msg.groupUpdated': 'User group updated.',
    'grp.confirmDelete': 'Remove group {c}? ({m} members detached, {e} time entries deleted.)',
    'modal.color': 'Label Color',
    'modal.targetTitle': 'Update Target Hours',
    'modal.newTarget': 'New Target Hours',
    'modal.reason': 'Reason',
    'modal.crRef': 'Change Request Ref (optional)',
    'modal.currentTarget': 'Current target: {h}h',

    'btn.cancel': 'Cancel',
    'btn.save': 'Save',
    'btn.create': 'Create',

    'type.billable': 'Billable',
    'type.non_billable_project': 'Non-billable (Project)',
    'type.internal_overhead': 'Internal Overhead',
    'type.annual_leave': 'Annual Leave',
    'cal.alBadge': 'AL',
    'cal.alFrom': 'From Date',
    'cal.alTo': 'To Date',
    'cal.alSkipHol': 'Skip weekends & HK public holidays',
    'cal.alSaved': 'Annual leave saved: {n} day(s) ({s} skipped).',
    'cal.alLegend': 'Teal cells = Annual Leave (excluded from project burn)',
    'cal.holidayTitle': 'HK Public Holidays:',
    'cal.holidaySource': 'Source: GovHK',

    'reason.CLIENT_CR': 'Client Change Request',
    'reason.SCOPE_REDUCTION': 'Scope Reduction',
    'reason.ROLLOVER_ADJUSTMENT': 'SLA Rollover',
    'reason.INTERNAL_REBASELINE': 'Internal Revision',

    'model.fixed_bid': 'Fixed Fee',
    'model.tm_capped': 'T&M (Capped)',
    'model.sla_retainer': 'SLA Retainer',
    'model.rollout_retainer': 'Rollout',

    'st.RED_OVERFLOW': 'Over Cap',
    'st.AMBER_90': '90%+ Review',
    'st.NOTICE_75': '75%+ Notice',
    'st.HEALTHY': 'On Track',
    'st.auto_matched': 'Matched',
    'st.auto_matched_with_fee': 'Matched (Fee)',
    'st.fx_matched': 'Matched (FX)',
    'st.partial_match': 'Partial',
    'st.reversed_chargeback': 'Returned',
    'st.bank_fee_linked': 'Bank Fee',
    'st.suspense_unallocated': 'Unidentified',
    'st.unmatched': 'Unmatched',
    'st.manual_matched': 'Manual Match',
    'st.paid': 'Paid',
    'st.partially_paid': 'Partial',
    'st.issued': 'Open',

    'msg.savedHours': 'Saved {h}h (Daily total: {t}h)',
    'msg.deletedEntry': 'Time entry deleted.',
    'msg.groupCreated': 'User group created.',
    'msg.groupRestored': 'User group restored.',
    'msg.groupStatus': 'Group {c} {s}.',
    'msg.targetUpdated': '{c} updated to v{v} ({h}h).',
    'msg.autoMatched': 'Processed {n} lines — Matched: {e}, Fee: {f}, FX: {x}, Partial: {p}, Unidentified: {s}, Returned: {r}',
    'msg.dupFile': 'Duplicate statement ignored: {f}',
    'msg.imported': 'Imported {i} lines ({d} duplicates skipped).',
  },
  zh: {
    'brand.name': '專案工時追蹤系統',
    'nav.dashboard': '總覽',
    'nav.calendar': '工時月曆',
    'nav.projects': '專案及目標',
    'nav.groups': '使用組別',
    'nav.users': '成員管理',
    'nav.audit': '稽核紀錄',
    'login.subtitle': '請登入以繼續使用',
    'login.email': '電郵地址',
    'login.password': '密碼',
    'login.submit': '登入',
    'login.logout': '登出',
    'login.invalid': '電郵地址或密碼錯誤。',
    'login.demoTitle': '示範帳戶（點擊自動填入）',
    'usr.title': '成員與帳戶管理',
    'usr.subtitle': '由管理員新增、編輯、重設密碼、停用或刪除成員，並指派所屬使用組別。',
    'usr.new': '新增成員',
    'usr.edit': '編輯',
    'usr.editTitle': '編輯使用者 / 重設密碼',
    'usr.role': '權限角色',
    'usr.pwNew': '密碼（至少 6 個字元）',
    'usr.pwReset': '新密碼（留空則不更改）',
    'usr.deactivate': '停用',
    'usr.activate': '啟用',
    'usr.saved': '已更新使用者帳戶。',
    'usr.created': '已建立使用者帳戶。',
    'usr.disabled': '已停用',
    'usr.deleted': '已刪除成員。',
    'usr.confirmDelete': '確定要永久刪除「{n}」嗎？（將一併刪除其 {c} 筆工時紀錄）',
    'theme.dark': '深色',
    'theme.light': '淺色',

    'dash.title': '專案工時總覽',
    'dash.subtitle': '檢視各進行中專案的實際已用工時與目標工時對比。',
    'dash.export': '匯出 CSV',
    'dash.chartProjects': '已用工時與目標對比',
    'dash.chartProjectsHint': '計費及非計費工時對比目標線',
    'dash.chartRoles': '各組別工時分佈',
    'dash.chartRolesHint': 'PM · SA · DR · 支援',
    'dash.chartScurve': '累計消耗工時',
    'dash.chartScurveHint': '實際進度與基準線',
    'dash.modeBurnup': '累計消耗',
    'dash.modeBurndown': '衝刺燃盡圖',
    'dash.burndownTitle': '衝刺燃盡圖 (Sprint Burn-Down)',
    'dash.burndownHint': '剩餘實際工時與理想燃盡線',
    'dash.remainingActual': '實際剩餘 (h)',
    'dash.remainingIdeal': '理想燃盡線 (h)',
    'dash.tableTitle': '進行中專案',
    'dash.tableHint': '75% 提醒 · 90% 檢視 · 100% 超額',

    'kpi.usedTarget': '已用 / 目標工時',
    'kpi.burnRate': '工時消耗率',
    'kpi.billableSplit': '計費 {b}h · 非計費 {n}h',
    'kpi.realization': '計費比例',
    'kpi.wip': '未出單金額：HK${v}',
    'kpi.alerts': '需關注專案',
    'kpi.over': '超額',
    'kpi.review': '90%+ 檢視',
    'kpi.notice': '75%+ 提醒',

    'cal.title': '每月工時月曆',
    'cal.subtitle': '點擊任何日期格即可登記或更新工時。單日超過 12 小時須填寫備註，上限 24 小時。',
    'cal.add': '登記工時',
    'cal.recent': '最近登記紀錄',
    'cal.rowHeader': '專案 · 組別 · 成員',
    'cal.total': '合計',
    'cal.selectMode': '多選刪除',
    'cal.exitSelectMode': '結束多選',
    'cal.clearSel': '清除',
    'cal.deleteSelected': '刪除所選 ({n})',
    'cal.confirmBulkDelete': '確定要刪除所選的 {n} 筆工時紀錄嗎？',
    'cal.bulkDeleted': '已刪除 {n} 筆工時紀錄。',
    'cal.copyRange': '複製工時',
    'copy.title': '複製並貼上選定日期工時',
    'copy.subtitle': '將已登記的日期區間工時複製並貼上至本月其他日期或下個月。',
    'copy.presetWeek1': '首週 (1–7 日)',
    'copy.presetMonth': '整個月份',
    'copy.targetNextWeek': '貼上：往後 7 日',
    'copy.targetNextMonth': '貼上：下月 1 日',
    'copy.from': '來源開始日期',
    'copy.to': '來源結束日期',
    'copy.targetStart': '貼上開始日期',
    'copy.overwrite': '覆蓋目標日期已有工時',
    'copy.submit': '複製並貼上',
    'copy.done': '完成：新增 {c} 筆、更新 {u} 筆、略過 {s} 筆。',

    'proj.title': '專案及目標工時',
    'proj.subtitle': '調整目標工時時須填寫原因與變更單編號，系統會保留舊版本紀錄。',
    'proj.editTarget': '修改目標',
    'proj.new': '新增專案',
    'proj.editTitle': '編輯專案',
    'proj.brand': '品牌 / 產品',
    'proj.brandKind': '品牌 / 產品',
    'proj.kindBrand': '品牌 (Brand)',
    'proj.kindProduct': '產品 (Product)',
    'proj.brandName': '品牌名稱',
    'proj.productName': '產品名稱',
    'proj.brandPlaceholder': '輸入品牌名稱',
    'proj.productPlaceholder': '輸入產品名稱',
    'proj.region': '地區',
    'proj.created': '已建立專案。',
    'proj.updated': '已更新專案。',
    'proj.statusMsg': '專案 {c} 已{s}。',
    'proj.restored': '已還原專案。',
    'proj.confirmDelete': '確定要永久刪除專案「{c}」嗎？（將一併刪除 {e} 筆工時紀錄）',
    'proj.itemType': '項目類型',
    'proj.filterAll': '全部類型',
    'proj.typeProject': '專案 (Project)',
    'proj.typeProduct': '產品 (Product)',
    'proj.startDate': '目標開始日期',
    'proj.endDate': '目標結束日期',
    'proj.dateRange': '期間：{s} → {e}',
    'proj.target': '目標工時',
    'proj.buffer': '預留緩衝',
    'proj.rollover': '上月滾存',
    'proj.lastChange': '上次修訂：v{v}（{o} → {n}h · {r} {c}）',

    'grp.title': '使用組別管理',
    'grp.subtitle': '管理角色組別與預設時薪。已有工時紀錄的組別會改為封存，不會硬性刪除。',
    'grp.new': '新增組別',
    'grp.archive': '封存',
    'grp.delete': '刪除',
    'grp.restore': '還原',
    'grp.active': '啟用中',
    'grp.archived': '已封存',

    'recon.title': '銀行對帳',
    'recon.subtitle': '匯入滙豐或恒生 CSV 結單，並自動核對已開立發票與入帳紀錄。',
    'recon.upload': '匯入 CSV',
    'recon.match': '自動核對',
    'recon.invoicesTitle': '應收發票清單 (AR)',
    'recon.linesTitle': '銀行結單明細與分錄',
    'recon.sumInvoices': '發票數目',
    'recon.sumOpenAr': '待收款發票',
    'recon.sumMatched': '已核對項目',
    'recon.sumUnmatched': '待人工處理',

    'audit.title': '稽核紀錄',
    'audit.subtitle': '按時間紀錄所有修改、匯入及對帳操作。',
    'audit.valid': '完整有效（{n} 筆）',
    'audit.broken': '紀錄異常（#{id}）',

    'col.code': '編號',
    'col.project': '專案',
    'col.model': '收費模式',
    'col.target': '目標 (h)',
    'col.billable': '計費 (h)',
    'col.nonbill': '非計費 (h)',
    'col.actual': '實際 (h)',
    'col.progress': '進度',
    'col.status': '狀態',
    'col.date': '日期',
    'col.group': '組別',
    'col.user': '成員',
    'col.hours': '工時',
    'col.type': '類別',
    'col.remarks': '備註',
    'col.name': '名稱',
    'col.rate': '預設時薪 (HK$)',
    'col.members': '成員數',
    'col.entries': '工時筆數',
    'col.actions': '操作',
    'col.invoice': '發票編號',
    'col.client': '客戶',
    'col.total': '總額',
    'col.openAr': '未收餘額',
    'col.dateRef': '日期 / 帳戶',
    'col.amount': '金額',
    'col.posting': '對應發票 / 會計分錄',
    'col.time': '時間',
    'col.actor': '操作者',
    'col.action': '動作',
    'col.entity': '資料類型',
    'col.summary': '內容',
    'col.refHash': '參考碼',

    'modal.logTitle': '登記工時',
    'modal.remarksHint': '備註（單日合計超過 12h 須至少 20 字）',
    'modal.groupTitle': '新增使用組別',
    'modal.groupEditTitle': '編輯使用組別',
    'msg.groupUpdated': '已更新使用組別。',
    'grp.confirmDelete': '確定要永久刪除組別「{c}」嗎？（將解除 {m} 位成員的組別並刪除 {e} 筆工時紀錄）',
    'modal.color': '標籤顏色',
    'modal.targetTitle': '更新目標工時',
    'modal.newTarget': '新目標工時',
    'modal.reason': '調整原因',
    'modal.crRef': '變更單編號（選填）',
    'modal.currentTarget': '現時目標：{h}h',

    'btn.cancel': '取消',
    'btn.save': '儲存',
    'btn.create': '建立',

    'type.billable': '計費工時',
    'type.non_billable_project': '非計費（專案內部）',
    'type.internal_overhead': '內部行政 / 培訓',
    'type.annual_leave': '年假 (Annual Leave)',
    'cal.alBadge': '年假',
    'cal.alFrom': '開始日期',
    'cal.alTo': '結束日期',
    'cal.alSkipHol': '略過週末及香港公眾假期',
    'cal.alSaved': '已登記年假：共 {n} 天（略過 {s} 天）。',
    'cal.alLegend': '青綠色格 = 年假（不計入專案消耗工時）',
    'cal.holidayTitle': '本月香港公眾假期：',
    'cal.holidaySource': '資料來源：香港政府一站通',

    'reason.CLIENT_CR': '客戶變更要求 (CR)',
    'reason.SCOPE_REDUCTION': '縮減範圍',
    'reason.ROLLOVER_ADJUSTMENT': 'SLA 滾存調整',
    'reason.INTERNAL_REBASELINE': '內部重新估價',

    'model.fixed_bid': '固定費用',
    'model.tm_capped': '工時封頂 (T&M)',
    'model.sla_retainer': 'SLA 月費',
    'model.rollout_retainer': '分店推行',

    'st.RED_OVERFLOW': '已超額',
    'st.AMBER_90': '90%+ 檢視',
    'st.NOTICE_75': '75%+ 提醒',
    'st.HEALTHY': '正常',
    'st.auto_matched': '已核對',
    'st.auto_matched_with_fee': '已核對（含手續費）',
    'st.fx_matched': '已核對（匯差）',
    'st.partial_match': '部分付款',
    'st.reversed_chargeback': '退票沖回',
    'st.bank_fee_linked': '銀行費用',
    'st.suspense_unallocated': '待確認入帳',
    'st.unmatched': '未核對',
    'st.manual_matched': '人工核對',
    'st.paid': '已收訖',
    'st.partially_paid': '部分收款',
    'st.issued': '待收款',

    'msg.savedHours': '已儲存 {h}h（當日合計：{t}h）',
    'msg.deletedEntry': '已刪除工時紀錄。',
    'msg.groupCreated': '已建立使用組別。',
    'msg.groupRestored': '已還原使用組別。',
    'msg.groupStatus': '組別 {c} 已{s}。',
    'msg.targetUpdated': '{c} 已更新至 v{v}（{h}h）。',
    'msg.autoMatched': '已處理 {n} 筆 — 核對：{e}，手續費：{f}，匯差：{x}，部分：{p}，待查：{s}，退票：{r}',
    'msg.dupFile': '已略過重複結單：{f}',
    'msg.imported': '已匯入 {i} 筆（略過 {d} 筆重複）。',
  }
};

const state = {
  lang: localStorage.getItem('pb_lang') || 'en',
  token: localStorage.getItem('pb_token') || '',
  user: null,
  tab: 'dashboard',
  projects: [],
  groups: [],
  users: [],
  charts: {},
  scurveMode: 'burnup',
  dashData: null,
  health: null,
  calMultiMode: false,
  selectedEntryIds: new Set(),
};

function t(key, vars = {}) {
  let str = (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  for (const [k, v] of Object.entries(vars)) str = str.replace(`{${k}}`, v);
  return str;
}

function applyStaticTranslations() {
  document.documentElement.lang = state.lang === 'zh' ? 'zh-Hant-HK' : 'en';
  document.title = t('brand.name');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.getElementById('langEn').className = state.lang === 'en'
    ? 'px-2.5 py-1 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
    : 'px-2.5 py-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100';
  document.getElementById('langZh').className = state.lang === 'zh'
    ? 'px-2.5 py-1 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
    : 'px-2.5 py-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100';
  document.getElementById('loginLangEn').className = state.lang === 'en'
    ? 'px-2 py-1 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
    : 'px-2 py-1 text-zinc-500';
  document.getElementById('loginLangZh').className = state.lang === 'zh'
    ? 'px-2 py-1 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
    : 'px-2 py-1 text-zinc-500';
  const isDark = document.documentElement.classList.contains('dark');
  document.getElementById('themeLabel').textContent = isDark ? t('theme.light') : t('theme.dark');
  updateTabStyles();
}

function updateTabStyles() {
  document.querySelectorAll('#navTabs .tab-btn').forEach(b => {
    const active = b.dataset.tab === state.tab;
    b.className = active
      ? 'tab-btn px-3 py-1.5 text-[13px] font-medium rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
      : 'tab-btn px-3 py-1.5 text-[13px] font-medium rounded-md text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100';
  });
  document.querySelectorAll('#mobileMenu .m-tab-btn').forEach(b => {
    const active = b.dataset.tab === state.tab;
    b.className = active
      ? 'm-tab-btn w-full text-left px-3 py-2 text-[13px] font-medium rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
      : 'm-tab-btn w-full text-left px-3 py-2 text-[13px] font-medium rounded-md text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800';
  });
}

function toast(msg, isError = false) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = isError
    ? 'fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg text-[13px] font-medium shadow-lg text-white bg-rose-600'
    : 'fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg text-[13px] font-medium shadow-lg text-white bg-zinc-900 dark:bg-zinc-100 dark:text-zinc-900';
  el.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add('hidden'), 3800);
}

function closeModal(id) { document.getElementById(id).classList.add('hidden'); }
function openModal(id) { document.getElementById(id).classList.remove('hidden'); }

function statusBadge(status) {
  const styles = {
    RED_OVERFLOW: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20',
    AMBER_90: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20',
    NOTICE_75: 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-500/10 dark:text-yellow-400 dark:border-yellow-500/20',
    HEALTHY: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20',
    auto_matched: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20',
    auto_matched_with_fee: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20',
    manual_matched: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20',
    fx_matched: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20',
    partial_match: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20',
    reversed_chargeback: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20',
    bank_fee_linked: 'bg-zinc-100 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700',
    suspense_unallocated: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/20',
    unmatched: 'bg-zinc-100 text-zinc-600 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700',
    paid: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20',
    partially_paid: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20',
    issued: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20',
  };
  const label = t(`st.${status}`) !== `st.${status}` ? t(`st.${status}`) : status;
  return `<span class="inline-flex items-center px-2 py-0.5 rounded border text-[11px] font-medium whitespace-nowrap ${styles[status] || styles.unmatched}">${label}</span>`;
}

function showLogin() {
  state.token = '';
  state.user = null;
  localStorage.removeItem('pb_token');
  document.getElementById('appShell').classList.add('hidden');
  document.getElementById('loginView').classList.remove('hidden');
}

function showApp(user) {
  state.user = user;
  document.getElementById('loginView').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');
  const roleLabel = user.role === 'admin' ? 'ADMIN' : (user.user_group_code || user.role);
  document.getElementById('currentUserName').textContent = user.full_name;
  document.getElementById('currentUserRole').textContent = roleLabel;
  document.getElementById('mCurrentUserName').textContent = user.full_name;
  document.getElementById('mCurrentUserRole').textContent = roleLabel;
  document.getElementById('openUserModalBtn').classList.toggle('hidden', user.role !== 'admin');
  document.getElementById('openProjectModalBtn').classList.toggle('hidden', user.role !== 'admin');
  document.getElementById('openGroupModalBtn').classList.toggle('hidden', user.role !== 'admin');
  state.calMultiMode = false;
  state.selectedEntryIds.clear();
  updateMultiSelectUi();
  updateTabStyles();
}

async function api(url, opts = {}) {
  const headers = Object.assign({}, opts.headers || {});
  if (state.token) headers.Authorization = `Bearer ${state.token}`;
  const res = await fetch(url, { ...opts, headers });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && !url.includes('/auth/login')) {
    showLogin();
    throw new Error(data.detail || 'Session expired.');
  }
  if (!res.ok) throw new Error(data.detail || `HTTP ${res.status}`);
  return data;
}

function refreshCurrentTab() {
  if (state.tab === 'dashboard') loadDashboard();
  if (state.tab === 'calendar') loadCalendar();
  if (state.tab === 'projects') loadProjects();
  if (state.tab === 'groups') loadGroups();
  if (state.tab === 'users') loadUsers();
  if (state.tab === 'audit') loadAudit();
}

// Language switch (both header & login view)
function setLang(l) {
  state.lang = l;
  localStorage.setItem('pb_lang', l);
  applyStaticTranslations();
  if (state.user) refreshCurrentTab();
}
document.getElementById('langEn').addEventListener('click', () => setLang('en'));
document.getElementById('langZh').addEventListener('click', () => setLang('zh'));
document.getElementById('loginLangEn').addEventListener('click', () => setLang('en'));
document.getElementById('loginLangZh').addEventListener('click', () => setLang('zh'));

window.fillLogin = (email, password) => {
  document.getElementById('loginEmail').value = email;
  document.getElementById('loginPassword').value = password;
  document.getElementById('loginError').classList.add('hidden');
  document.getElementById('loginSubmitBtn').focus();
};

// Login & Logout
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errEl = document.getElementById('loginError');
  errEl.classList.add('hidden');
  try {
    const res = await api('/api/v1/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: document.getElementById('loginEmail').value,
        password: document.getElementById('loginPassword').value,
      }),
    });
    state.token = res.access_token;
    localStorage.setItem('pb_token', res.access_token);
    showApp(res.user);
    await ensureRefs();
    await loadDashboard();
  } catch (err) {
    errEl.textContent = err.message || t('login.invalid');
    errEl.classList.remove('hidden');
  }
});

document.getElementById('logoutBtn').addEventListener('click', async () => {
  try { await api('/api/v1/auth/logout', { method: 'POST' }); } catch {}
  showLogin();
});
document.getElementById('mLogoutBtn').addEventListener('click', async () => {
  try { await api('/api/v1/auth/logout', { method: 'POST' }); } catch {}
  document.getElementById('mobileMenu').classList.add('hidden');
  showLogin();
});
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('hidden');
});

// Theme switch
if (localStorage.getItem('pb_theme') === 'dark') document.documentElement.classList.add('dark');
document.getElementById('themeToggle').addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
  localStorage.setItem('pb_theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  applyStaticTranslations();
  if (state.tab === 'dashboard') loadDashboard();
});

// Tabs (both desktop & mobile drawer)
function switchTab(tab) {
  state.tab = tab;
  updateTabStyles();
  document.querySelectorAll('main > section').forEach(s => s.classList.add('hidden'));
  document.getElementById(`tab-${tab}`).classList.remove('hidden');
  document.getElementById('mobileMenu').classList.add('hidden');
  refreshCurrentTab();
  setTimeout(() => Object.values(state.charts).forEach(c => c && c.resize()), 50);
}
document.querySelectorAll('#navTabs .tab-btn, #mobileMenu .m-tab-btn').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});
window.addEventListener('resize', () => {
  Object.values(state.charts).forEach(c => c && c.resize());
});

// 1. DASHBOARD (Per-Project Overview)
async function loadDashboard() {
  const activeProjects = await api('/api/v1/projects');
  state.dashProjects = activeProjects;
  const sel = document.getElementById('dashProjectSelect');
  const prevId = sel.value;
  if (activeProjects.length) {
    sel.innerHTML = activeProjects.map(p => `<option value="${p.id}">${p.code} — ${p.name}</option>`).join('');
    if (prevId && activeProjects.some(p => p.id === prevId)) sel.value = prevId;
    else sel.value = activeProjects[0].id;
  } else {
    sel.innerHTML = `<option value="">—</option>`;
  }

  const projectId = sel.value || '';
  const selectedProj = activeProjects.find(p => p.id === projectId);
  const month = document.getElementById('dashMonth').value || '2026-10';
  document.getElementById('csvExportLink').href = `/api/v1/exports/projects.csv?month=${month}&project_id=${encodeURIComponent(projectId)}&token=${encodeURIComponent(state.token)}`;

  // Sync Sprint Start / End dates from the selected project automatically
  const startEl = document.getElementById('sprintStartDate');
  const endEl = document.getElementById('sprintEndDate');
  if (selectedProj && startEl && endEl) {
    startEl.value = selectedProj.start_date || `${month}-01`;
    const [my, mm] = month.split('-').map(Number);
    endEl.value = selectedProj.end_date || `${month}-${pad2(new Date(my, mm, 0).getDate())}`;
  }

  const query = projectId ? `?month=${month}&project_id=${encodeURIComponent(projectId)}` : `?month=${month}`;
  const data = await api(`/api/v1/analytics/dashboard${query}`);
  state.dashData = data;
  const k = data.kpis;
  const dark = document.documentElement.classList.contains('dark');
  const textCol = dark ? '#a1a1aa' : '#52525b';
  const gridCol = dark ? '#27272a' : '#f1f5f9';

  document.getElementById('kpiGrid').innerHTML = `
    <div class="panel p-4">
      <div class="text-[12px] text-zinc-500 font-medium">${t('kpi.usedTarget')}</div>
      <div class="mt-1.5 text-2xl font-semibold tabular">${k.portfolio_actual_hours} <span class="text-sm font-normal text-zinc-400">/ ${k.portfolio_effective_target_hours}h</span></div>
      <div class="mt-3 h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
        <div class="h-full bg-blue-600 rounded-full" style="width:${Math.min(100, Number(k.portfolio_burn_pct))}%"></div>
      </div>
    </div>
    <div class="panel p-4">
      <div class="text-[12px] text-zinc-500 font-medium">${t('kpi.burnRate')}</div>
      <div class="mt-1.5 text-2xl font-semibold tabular">${k.portfolio_burn_pct}%</div>
      <div class="mt-1.5 text-[12px] text-zinc-400">${t('kpi.billableSplit', { b: k.portfolio_billable_hours, n: k.portfolio_non_billable_hours })}</div>
    </div>
    <div class="panel p-4">
      <div class="text-[12px] text-zinc-500 font-medium">${t('kpi.realization')}</div>
      <div class="mt-1.5 text-2xl font-semibold tabular">${k.realization_pct}%</div>
      <div class="mt-1.5 text-[12px] text-zinc-400">${t('kpi.wip', { v: Number(k.wip_unbilled_hkd).toLocaleString() })}</div>
    </div>
    <div class="panel p-4">
      <div class="text-[12px] text-zinc-500 font-medium">${t('kpi.alerts')}</div>
      <div class="mt-2.5 flex flex-wrap gap-1.5 text-[12px] font-medium tabular">
        <span class="px-2 py-0.5 rounded border border-rose-200 bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20">${t('kpi.over')}: ${k.alert_counts.RED_OVERFLOW}</span>
        <span class="px-2 py-0.5 rounded border border-amber-200 bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20">${t('kpi.review')}: ${k.alert_counts.AMBER_90}</span>
        <span class="px-2 py-0.5 rounded border border-yellow-200 bg-yellow-50 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400 dark:border-yellow-500/20">${t('kpi.notice')}: ${k.alert_counts.NOTICE_75}</span>
      </div>
    </div>
  `;

  document.getElementById('dashProjectTable').innerHTML = data.projects.map(p => {
    const pct = Number(p.burn_pct);
    const barColor = pct >= 100 ? 'bg-rose-500' : pct >= 90 ? 'bg-amber-500' : pct >= 75 ? 'bg-yellow-500' : 'bg-emerald-500';
    return `
      <tr class="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
        <td class="px-4 py-2.5 font-medium whitespace-nowrap">${p.code}</td>
        <td class="px-4 py-2.5">${p.name} <span class="ml-1">${itemTypeBadge(p.item_type)}</span></td>
        <td class="px-4 py-2.5 text-zinc-500 whitespace-nowrap">${t('model.' + p.billing_model)}</td>
        <td class="px-4 py-2.5 text-right">${p.effective_target_hours}</td>
        <td class="px-4 py-2.5 text-right font-medium">${p.billable_hours}</td>
        <td class="px-4 py-2.5 text-right text-zinc-400">${p.non_billable_hours}</td>
        <td class="px-4 py-2.5 text-right font-semibold">${p.actual_total_hours}</td>
        <td class="px-4 py-2.5">
          <div class="flex items-center gap-2">
            <div class="flex-1 h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden"><div class="h-full ${barColor}" style="width:${Math.min(100, pct)}%"></div></div>
            <span class="text-[12px] w-11 text-right">${p.burn_pct}%</span>
          </div>
        </td>
        <td class="px-4 py-2.5">${statusBadge(p.alert_status)}</td>
      </tr>
    `;
  }).join('');

  if (!state.charts.proj) state.charts.proj = echarts.init(document.getElementById('chartProjects'));
  state.charts.proj.setOption({
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { textStyle: { color: textCol, fontSize: 11 } },
    grid: { left: 45, right: 20, top: 32, bottom: 45 },
    xAxis: { type: 'category', data: data.projects.map(p => p.code), axisLabel: { color: textCol, fontSize: 10, rotate: 12 } },
    yAxis: { type: 'value', axisLabel: { color: textCol }, splitLine: { lineStyle: { color: gridCol } } },
    series: [
      { name: t('col.billable'), type: 'bar', stack: 'used', data: data.projects.map(p => Number(p.billable_hours)), itemStyle: { color: '#2563eb' }, barMaxWidth: 38 },
      { name: t('col.nonbill'), type: 'bar', stack: 'used', data: data.projects.map(p => Number(p.non_billable_hours)), itemStyle: { color: '#94a3b8' }, barMaxWidth: 38 },
      { name: t('col.target'), type: 'line', data: data.projects.map(p => Number(p.effective_target_hours)), itemStyle: { color: '#f59e0b' }, lineStyle: { width: 2, type: 'dashed' } },
    ],
  });

  if (!state.charts.role) state.charts.role = echarts.init(document.getElementById('chartRoles'));
  const roleData = Object.entries(data.role_totals).map(([name, value]) => ({ name, value: Number(value) }));
  state.charts.role.setOption({
    backgroundColor: 'transparent',
    tooltip: { trigger: 'item', formatter: '{b}: {c}h ({d}%)' },
    legend: { bottom: 0, itemWidth: 12, itemHeight: 10, textStyle: { color: textCol, fontSize: 11 } },
    series: [{
      type: 'pie',
      center: ['46%', '45%'],
      radius: ['38%', '64%'],
      avoidLabelOverlap: true,
      itemStyle: { borderColor: dark ? '#18181b' : '#ffffff', borderWidth: 2 },
      label: { color: textCol, fontSize: 11, formatter: '{b}\n{d}%' },
      labelLine: { length: 8, length2: 6 },
      color: ['#2563eb', '#0f766e', '#64748b', '#d97706'],
      data: roleData,
    }],
  });
  state.charts.proj.resize();
  state.charts.role.resize();

  renderScurveChart();
}

function renderScurveChart() {
  const data = state.dashData;
  if (!data) return;
  const dark = document.documentElement.classList.contains('dark');
  const textCol = dark ? '#a1a1aa' : '#52525b';
  const gridCol = dark ? '#27272a' : '#f1f5f9';
  const isDown = state.scurveMode === 'burndown';

  document.getElementById('scurveTitle').textContent = isDown ? t('dash.burndownTitle') : t('dash.chartScurve');
  document.getElementById('scurveSubtitle').textContent = isDown ? t('dash.burndownHint') : t('dash.chartScurveHint');

  const activeCls = 'px-2.5 py-1 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 transition-colors';
  const idleCls = 'px-2.5 py-1 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors';
  document.getElementById('modeBurnupBtn').className = isDown ? idleCls : activeCls;
  document.getElementById('modeBurndownBtn').className = isDown ? activeCls : idleCls;

  const sprintCtrl = document.getElementById('sprintDateControls');
  sprintCtrl.classList.toggle('hidden', !isDown);
  sprintCtrl.classList.toggle('flex', isDown);

  const month = document.getElementById('dashMonth').value || '2026-10';
  const [my, mm] = month.split('-').map(Number);
  const startEl = document.getElementById('sprintStartDate');
  const endEl = document.getElementById('sprintEndDate');
  if (!startEl.value) startEl.value = `${month}-01`;
  if (!endEl.value) endEl.value = `${month}-${pad2(new Date(my, mm, 0).getDate())}`;

  if (!state.charts.scurve) state.charts.scurve = echarts.init(document.getElementById('chartScurve'));
  const totalTarget = Number(data.kpis.portfolio_effective_target_hours || 0);

  let dates = data.scurve.map(s => s.date.slice(5));
  let series;

  if (isDown) {
    const dailyMap = new Map(data.scurve.map(s => [s.date, Number(s.daily_hours || 0)]));
    const sDate = new Date(startEl.value + 'T00:00:00');
    const eDate = new Date(endEl.value + 'T00:00:00');
    const span = Math.max(1, Math.round((eDate - sDate) / 86400000));
    const labels = [];
    const actualRem = [];
    const idealRem = [];
    let cum = 0;
    for (let i = 0; i <= Math.min(span, 90); i++) {
      const dt = new Date(sDate);
      dt.setDate(sDate.getDate() + i);
      const iso = formatIso(dt);
      labels.push(iso.slice(5));
      cum += dailyMap.get(iso) || 0;
      actualRem.push(Number(Math.max(0, totalTarget - cum).toFixed(2)));
      idealRem.push(Number(Math.max(0, totalTarget * (1 - i / span)).toFixed(2)));
    }
    dates = labels;
    series = [
      {
        name: t('dash.remainingActual'),
        type: 'line',
        smooth: false,
        areaStyle: { opacity: 0.1 },
        data: actualRem,
        itemStyle: { color: '#2563eb' },
      },
      {
        name: t('dash.remainingIdeal'),
        type: 'line',
        smooth: false,
        lineStyle: { type: 'dashed' },
        data: idealRem,
        itemStyle: { color: '#71717a' },
      },
    ];
  } else {
    series = [
      {
        name: t('col.actual'),
        type: 'line',
        smooth: true,
        areaStyle: { opacity: 0.08 },
        data: data.scurve.map(s => Number(s.cumulative_actual)),
        itemStyle: { color: '#2563eb' },
      },
      {
        name: t('col.target'),
        type: 'line',
        smooth: true,
        lineStyle: { type: 'dashed' },
        data: data.scurve.map(s => Number(s.planned_baseline)),
        itemStyle: { color: '#71717a' },
      },
    ];
  }

  state.charts.scurve.setOption({
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis' },
    legend: { textStyle: { color: textCol, fontSize: 11 } },
    grid: { left: 50, right: 20, top: 30, bottom: 30 },
    xAxis: { type: 'category', data: dates, axisLabel: { color: textCol, fontSize: 10 } },
    yAxis: { type: 'value', min: 0, axisLabel: { color: textCol }, splitLine: { lineStyle: { color: gridCol } } },
    series,
  }, true);
  state.charts.scurve.resize();
}

document.getElementById('modeBurnupBtn').addEventListener('click', () => {
  state.scurveMode = 'burnup';
  renderScurveChart();
});
document.getElementById('modeBurndownBtn').addEventListener('click', () => {
  state.scurveMode = 'burndown';
  renderScurveChart();
});
document.getElementById('sprintStartDate').addEventListener('change', renderScurveChart);
document.getElementById('sprintEndDate').addEventListener('change', renderScurveChart);
document.getElementById('dashMonth').addEventListener('change', loadDashboard);
document.getElementById('dashProjectSelect').addEventListener('change', loadDashboard);

// 2. CALENDAR (with direct click-on-cell logging!)
function isAdmin() {
  return state.user && state.user.role === 'admin';
}

function updateMultiSelectUi() {
  const admin = isAdmin();
  const toggleBtn = document.getElementById('calMultiToggleBtn');
  const delBtn = document.getElementById('calBulkDeleteBtn');
  const clrBtn = document.getElementById('calClearSelBtn');
  const selAllTh = document.getElementById('calSelAllTh');
  if (!toggleBtn) return;

  toggleBtn.classList.toggle('hidden', !admin);
  toggleBtn.textContent = state.calMultiMode ? t('cal.exitSelectMode') : t('cal.selectMode');
  toggleBtn.className = admin
    ? (state.calMultiMode
      ? 'text-[13px] px-3 py-1.5 rounded-md border border-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-400 font-medium'
      : 'text-[13px] px-3 py-1.5 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 font-medium')
    : 'hidden';

  const count = state.selectedEntryIds.size;
  delBtn.classList.toggle('hidden', !(admin && state.calMultiMode && count > 0));
  delBtn.textContent = t('cal.deleteSelected', { n: count });
  clrBtn.classList.toggle('hidden', !(admin && state.calMultiMode && count > 0));
  selAllTh.classList.toggle('hidden', !(admin && state.calMultiMode));
}

window.toggleSelectEntry = (entryId) => {
  if (!isAdmin() || !state.calMultiMode) return;
  if (state.selectedEntryIds.has(entryId)) state.selectedEntryIds.delete(entryId);
  else state.selectedEntryIds.add(entryId);
  updateMultiSelectUi();
  renderCalendarFromState();
};

document.getElementById('calMultiToggleBtn').addEventListener('click', () => {
  if (!isAdmin()) return;
  state.calMultiMode = !state.calMultiMode;
  if (!state.calMultiMode) state.selectedEntryIds.clear();
  updateMultiSelectUi();
  renderCalendarFromState();
});

document.getElementById('calClearSelBtn').addEventListener('click', () => {
  state.selectedEntryIds.clear();
  updateMultiSelectUi();
  renderCalendarFromState();
});

document.getElementById('calSelAllCb').addEventListener('change', (e) => {
  if (!isAdmin() || !state.calMultiMode) return;
  if (e.target.checked) {
    (state.calEntries || []).slice(-30).forEach(x => state.selectedEntryIds.add(x.id));
  } else {
    state.selectedEntryIds.clear();
  }
  updateMultiSelectUi();
  renderCalendarFromState();
});

document.getElementById('calBulkDeleteBtn').addEventListener('click', async () => {
  const ids = Array.from(state.selectedEntryIds);
  if (!ids.length || !confirm(t('cal.confirmBulkDelete', { n: ids.length }))) return;
  try {
    const res = await api('/api/v1/time-entries/bulk-delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ entry_ids: ids }),
    });
    state.selectedEntryIds.clear();
    toast(t('cal.bulkDeleted', { n: res.deleted }));
    updateMultiSelectUi();
    loadCalendar();
  } catch (err) { toast(err.message, true); }
});

// Official Hong Kong General Holidays — https://www.gov.hk/tc/about/abouthk/holiday/
const HK_HOLIDAYS = {
  // 2026
  '2026-01-01': { en: 'The first day of January', zh: '一月一日' },
  '2026-02-17': { en: 'Lunar New Year’s Day', zh: '農曆年初一' },
  '2026-02-18': { en: 'The second day of Lunar New Year', zh: '農曆年初二' },
  '2026-02-19': { en: 'The third day of Lunar New Year', zh: '農曆年初三' },
  '2026-04-03': { en: 'Good Friday', zh: '耶穌受難節' },
  '2026-04-04': { en: 'The day following Good Friday', zh: '耶穌受難節翌日' },
  '2026-04-06': { en: 'The day following Ching Ming Festival', zh: '清明節翌日' },
  '2026-04-07': { en: 'The day following Easter Monday', zh: '復活節星期一翌日' },
  '2026-05-01': { en: 'Labour Day', zh: '勞動節' },
  '2026-05-25': { en: 'The day following the Birthday of the Buddha', zh: '佛誕翌日' },
  '2026-06-19': { en: 'Tuen Ng Festival', zh: '端午節' },
  '2026-07-01': { en: 'Hong Kong Special Administrative Region Establishment Day', zh: '香港特別行政區成立紀念日' },
  '2026-09-26': { en: 'The day following the Chinese Mid-Autumn Festival', zh: '中秋節翌日' },
  '2026-10-01': { en: 'National Day', zh: '國慶日' },
  '2026-10-19': { en: 'The day following Chung Yeung Festival', zh: '重陽節翌日' },
  '2026-12-25': { en: 'Christmas Day', zh: '聖誕節' },
  '2026-12-26': { en: 'The first weekday after Christmas Day', zh: '聖誕節後第一個周日' },
  // 2027
  '2027-01-01': { en: 'The first day of January', zh: '一月一日' },
  '2027-02-06': { en: 'Lunar New Year\'s Day', zh: '農曆年初一' },
  '2027-02-08': { en: 'The third day of Lunar New Year', zh: '農曆年初三' },
  '2027-02-09': { en: 'The fourth day of Lunar New Year', zh: '農曆年初四' },
  '2027-03-26': { en: 'Good Friday', zh: '耶穌受難節' },
  '2027-03-27': { en: 'The day following Good Friday', zh: '耶穌受難節翌日' },
  '2027-03-29': { en: 'Easter Monday', zh: '復活節星期一' },
  '2027-04-05': { en: 'Ching Ming Festival', zh: '清明節' },
  '2027-05-01': { en: 'Labour Day', zh: '勞動節' },
  '2027-05-13': { en: 'The Birthday of the Buddha', zh: '佛誕' },
  '2027-06-09': { en: 'Tuen Ng Festival', zh: '端午節' },
  '2027-07-01': { en: 'Hong Kong Special Administrative Region Establishment Day', zh: '香港特別行政區成立紀念日' },
  '2027-09-16': { en: 'The day following the Chinese Mid-Autumn Festival', zh: '中秋節翌日' },
  '2027-10-01': { en: 'National Day', zh: '國慶日' },
  '2027-10-08': { en: 'Chung Yeung Festival', zh: '重陽節' },
  '2027-12-25': { en: 'Christmas Day', zh: '聖誕節' },
  '2027-12-27': { en: 'The first weekday after Christmas Day', zh: '聖誕節後第一個周日' },
};

function getHolidayName(isoDate) {
  const h = HK_HOLIDAYS[isoDate];
  return h ? (state.lang === 'zh' ? h.zh : h.en) : null;
}

function renderCalendarFromState() {
  const month = document.getElementById('calMonth').value || '2026-10';
  const [y, m] = month.split('-').map(Number);
  const daysInMonth = new Date(y, m, 0).getDate();
  const entries = state.calEntries || [];
  const multi = isAdmin() && state.calMultiMode;

  const rowsMap = new Map();
  for (const e of entries) {
    const key = `${e.project_id}|${e.user_group_id}|${e.user_id}`;
    if (!rowsMap.has(key)) {
      rowsMap.set(key, {
        project_id: e.project_id, user_group_id: e.user_group_id, user_id: e.user_id,
        label: `${e.project_code} · ${e.user_group_code} · ${e.user_name}`,
        color: e.user_group_color, days: {}, entryIds: {}, entryTypes: {},
      });
    }
    const d = Number(e.work_date.slice(-2));
    rowsMap.get(key).days[d] = (rowsMap.get(key).days[d] || 0) + Number(e.hours);
    rowsMap.get(key).entryIds[d] = e.id;
    rowsMap.get(key).entryTypes[d] = e.work_type;
  }

  const weekdays = state.lang === 'zh'
    ? ['日', '一', '二', '三', '四', '五', '六']
    : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const isWeekend = (d) => {
    const dow = new Date(y, m - 1, d).getDay();
    return dow === 0 || dow === 6;
  };

  let html = `<thead><tr class="bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800"><th class="px-2.5 py-2 text-left sticky left-0 bg-zinc-50 dark:bg-zinc-900 min-w-[220px]">${t('cal.rowHeader')}</th>`;
  const monthHolidays = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const dow = new Date(y, m - 1, d).getDay();
    const wknd = dow === 0 || dow === 6;
    const iso = `${month}-${String(d).padStart(2, '0')}`;
    const hol = getHolidayName(iso);
    if (hol) monthHolidays.push({ iso, d, dow, name: hol });
    const thCls = hol
      ? 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 font-semibold'
      : wknd ? 'bg-zinc-100 dark:bg-zinc-800/70 text-rose-500/80 dark:text-rose-400/80' : 'text-zinc-500';
    const titleAttr = hol ? `title="${iso}: ${hol}"` : '';
    html += `<th ${titleAttr} class="px-1 py-1.5 text-center font-medium leading-tight ${thCls}"><div>${d}${hol ? '<span class="inline-block w-1 h-1 rounded-full bg-rose-500 ml-0.5 align-top"></span>' : ''}</div><div class="text-[9px] font-normal opacity-80">${weekdays[dow]}</div></th>`;
  }
  html += `<th class="px-2.5 py-2 text-right font-medium text-zinc-500">${t('cal.total')}</th></tr></thead><tbody>`;

  for (const r of rowsMap.values()) {
    let sum = 0;
    html += `<tr class="border-t border-zinc-200 dark:border-zinc-800"><td class="px-2.5 py-1.5 font-medium sticky left-0 bg-white dark:bg-[#18181b] whitespace-nowrap"><span class="inline-block w-2 h-2 rounded-full mr-2" style="background:${r.color}"></span>${r.label}</td>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const h = r.days[d] || 0;
      const eid = r.entryIds[d] || '';
      const isAL = r.entryTypes[d] === 'annual_leave';
      const selected = multi && eid && state.selectedEntryIds.has(eid);
      const wknd = isWeekend(d);
      sum += h;
      const iso = `${month}-${String(d).padStart(2, '0')}`;
      const hol = getHolidayName(iso);
      const cls = selected
        ? 'bg-rose-600 text-white font-semibold ring-2 ring-inset ring-rose-400'
        : isAL
          ? 'bg-teal-100 text-teal-800 dark:bg-teal-500/20 dark:text-teal-300 font-semibold'
          : h === 0 ? `${hol ? 'bg-rose-50/70 dark:bg-rose-500/10' : wknd ? 'bg-zinc-50 dark:bg-zinc-900/40' : ''} text-zinc-300 dark:text-zinc-700` : h > 12 ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400 font-semibold' : h > 8 ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400 font-medium' : h >= 4 ? 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300 font-medium' : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300';
      const onClick = multi
        ? (eid ? `toggleSelectEntry('${eid}')` : '')
        : (eid ? `openEditEntryModal('${eid}')` : `openLogModalPrefill('${r.project_id}','${r.user_group_id}','${r.user_id}','${iso}',8)`);
      const cellText = h ? (isAL ? `${t('cal.alBadge')}` : h.toFixed(1)) : '';
      const cellTitle = isAL ? `title="${t('type.annual_leave')}: ${h.toFixed(1)}h"` : (hol ? `title="${iso}: ${hol}"` : '');
      html += `<td ${cellTitle} ${onClick ? `onclick="${onClick}"` : ''} class="heat-cell text-center border border-zinc-100 dark:border-zinc-800/70 ${cls}">${cellText}</td>`;
    }
    html += `<td class="px-2.5 py-1.5 text-right font-semibold">${sum.toFixed(1)}</td></tr>`;
  }
  html += `</tbody>`;
  document.getElementById('calendarGrid').innerHTML = html;

  const strip = document.getElementById('calHolidayStrip');
  if (strip) {
    if (monthHolidays.length) {
      strip.classList.remove('hidden');
      strip.innerHTML = `<span class="font-medium text-rose-600 dark:text-rose-400">${t('cal.holidayTitle')}</span>`
        + monthHolidays.map(h => `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-rose-200 bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/20 text-[11px]"><b>${h.iso} (${weekdays[h.dow]})</b> ${h.name}</span>`).join('')
        + `<a href="https://www.gov.hk/tc/about/abouthk/holiday/" target="_blank" rel="noopener" class="ml-auto text-[11px] text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 underline">${t('cal.holidaySource')}</a>`;
    } else {
      strip.classList.add('hidden');
      strip.innerHTML = '';
    }
  }

  document.getElementById('calEntriesTable').innerHTML = entries.slice(-30).reverse().map(e => {
    const checked = state.selectedEntryIds.has(e.id) ? 'checked' : '';
    return `
      <tr class="${checked ? 'bg-rose-50/70 dark:bg-rose-500/10' : ''}">
        <td class="${multi ? '' : 'hidden'} px-3 py-2"><input type="checkbox" ${checked} onchange="toggleSelectEntry('${e.id}')" /></td>
        <td class="px-3 py-2 whitespace-nowrap">${e.work_date}</td>
        <td class="px-3 py-2 font-medium whitespace-nowrap">${e.project_code}</td>
        <td class="px-3 py-2"><span class="px-1.5 py-0.5 rounded text-[11px] font-medium text-white" style="background:${e.user_group_color}">${e.user_group_code}</span></td>
        <td class="px-3 py-2 whitespace-nowrap">${e.user_name}</td>
        <td class="px-3 py-2 text-right font-semibold">${e.hours}</td>
        <td class="px-3 py-2 whitespace-nowrap">${e.work_type === 'annual_leave'
          ? `<span class="px-2 py-0.5 rounded border border-teal-200 bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300 dark:border-teal-500/20 text-[11px] font-medium">${t('type.annual_leave')}</span>`
          : `<span class="text-zinc-500">${t('type.' + e.work_type)}</span>`}</td>
        <td class="px-3 py-2 text-zinc-500 dark:text-zinc-400">${e.remarks}</td>
        <td class="px-3 py-2 text-right space-x-1 whitespace-nowrap">
          <button onclick="openEditEntryModal('${e.id}')" class="text-[11px] px-2 py-0.5 rounded border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800">${t('usr.edit')}</button>
          <button onclick="deleteEntry('${e.id}')" class="text-[11px] px-2 py-0.5 rounded border border-zinc-300 dark:border-zinc-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10">${t('grp.delete')}</button>
        </td>
      </tr>
    `;
  }).join('');
}

async function loadCalendar() {
  await ensureRefs();
  const month = document.getElementById('calMonth').value || '2026-10';
  const data = await api(`/api/v1/calendar?month=${month}`);
  state.calEntries = data.entries;
  updateMultiSelectUi();
  renderCalendarFromState();
}

function syncLogModalTypeUi() {
  const isAL = document.getElementById('logType').value === 'annual_leave' && !state.editingEntryId;
  document.getElementById('logDateLabel').textContent = isAL ? t('cal.alFrom') : t('col.date');
  document.getElementById('logDateToWrap').classList.toggle('hidden', !isAL);
  document.getElementById('logSkipHolWrap').classList.toggle('hidden', !isAL);
  document.getElementById('logDateTo').required = isAL;
  document.getElementById('logHoursWrap').classList.toggle('col-span-2', isAL);
  if (isAL && (!document.getElementById('logDateTo').value || document.getElementById('logDateTo').value < document.getElementById('logDate').value)) {
    document.getElementById('logDateTo').value = document.getElementById('logDate').value;
  }
}

document.getElementById('logType').addEventListener('change', syncLogModalTypeUi);
document.getElementById('logDate').addEventListener('change', () => {
  if (document.getElementById('logType').value === 'annual_leave' && document.getElementById('logDateTo').value < document.getElementById('logDate').value) {
    document.getElementById('logDateTo').value = document.getElementById('logDate').value;
  }
});

window.openEditEntryModal = async (entryId) => {
  const e = (state.calEntries || []).find(x => x.id === entryId);
  if (!e) return;
  await ensureRefs();
  populateLogDropdowns();
  state.editingEntryId = e.id;
  document.getElementById('logProject').value = e.project_id;
  document.getElementById('logGroup').value = e.user_group_id;
  document.getElementById('logUser').value = e.user_id;
  document.getElementById('logDate').value = e.work_date;
  document.getElementById('logDateTo').value = e.work_date;
  document.getElementById('logHours').value = Number(e.hours);
  document.getElementById('logType').value = e.work_type;
  document.getElementById('logRemarks').value = e.remarks || '';
  document.getElementById('logDeleteBtn').classList.remove('hidden');
  syncLogModalTypeUi();
  openModal('logModal');
};

window.deleteEntry = async (entryId) => {
  try {
    await api(`/api/v1/time-entries/${entryId}`, { method: 'DELETE' });
    toast(t('msg.deletedEntry'));
    closeModal('logModal');
    loadCalendar();
  } catch (err) { toast(err.message, true); }
};

document.getElementById('logDeleteBtn').addEventListener('click', () => {
  if (state.editingEntryId) window.deleteEntry(state.editingEntryId);
});

window.openLogModalPrefill = async (projectId, groupId, userId, isoDate, hours) => {
  await ensureRefs();
  populateLogDropdowns();
  state.editingEntryId = null;
  document.getElementById('logDeleteBtn').classList.add('hidden');
  if (projectId) document.getElementById('logProject').value = projectId;
  if (groupId) document.getElementById('logGroup').value = groupId;
  if (isAdmin() && userId) document.getElementById('logUser').value = userId;
  else if (!isAdmin() && state.user) document.getElementById('logUser').value = state.user.id;
  if (isoDate) {
    document.getElementById('logDate').value = isoDate;
    document.getElementById('logDateTo').value = isoDate;
  }
  if (hours) document.getElementById('logHours').value = hours;
  document.getElementById('logRemarks').value = '';
  syncLogModalTypeUi();
  openModal('logModal');
};

function populateLogDropdowns() {
  document.getElementById('logProject').innerHTML = state.projects.map(p => `<option value="${p.id}">${p.code} — ${p.name}</option>`).join('');
  document.getElementById('logGroup').innerHTML = state.groups.map(g => `<option value="${g.id}">${g.code} — ${g.name}</option>`).join('');
  const userSel = document.getElementById('logUser');
  if (isAdmin()) {
    userSel.innerHTML = state.users.map(u => `<option value="${u.id}">${u.full_name} (${u.user_group_code || u.role})</option>`).join('');
    userSel.disabled = false;
  } else if (state.user) {
    userSel.innerHTML = `<option value="${state.user.id}">${state.user.full_name} (${state.user.user_group_code || state.user.role})</option>`;
    userSel.value = state.user.id;
    userSel.disabled = true;
    if (state.user.user_group_id) document.getElementById('logGroup').value = state.user.user_group_id;
  }
}

document.getElementById('calMonth').addEventListener('change', loadCalendar);
document.getElementById('openLogModalBtn').addEventListener('click', () => openLogModalPrefill('', '', '', `${document.getElementById('calMonth').value}-15`, 8));

function pad2(n) { return String(n).padStart(2, '0'); }
function formatIso(dt) { return `${dt.getFullYear()}-${pad2(dt.getMonth() + 1)}-${pad2(dt.getDate())}`; }

window.applyCopyPreset = (preset) => {
  const month = document.getElementById('calMonth').value || '2026-10';
  const [y, m] = month.split('-').map(Number);
  document.getElementById('copyFrom').value = `${month}-01`;
  if (preset === 'month') {
    const last = new Date(y, m, 0).getDate();
    document.getElementById('copyTo').value = `${month}-${pad2(last)}`;
  } else {
    document.getElementById('copyTo').value = `${month}-07`;
  }
};

window.applyCopyTarget = (mode) => {
  const fromVal = document.getElementById('copyFrom').value;
  if (!fromVal) return;
  const [y, m, d] = fromVal.split('-').map(Number);
  if (mode === 'nextMonth') {
    const next = new Date(y, m, 1);
    document.getElementById('copyTargetStart').value = formatIso(next);
  } else {
    const dt = new Date(y, m - 1, d + 7);
    document.getElementById('copyTargetStart').value = formatIso(dt);
  }
};

document.getElementById('openCopyModalBtn').addEventListener('click', () => {
  applyCopyPreset('week1');
  applyCopyTarget('nextWeek');
  document.getElementById('copyOverwrite').checked = false;
  openModal('copyModal');
});

document.getElementById('copyForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const res = await api('/api/v1/time-entries/copy-range', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source_from: document.getElementById('copyFrom').value,
        source_to: document.getElementById('copyTo').value,
        target_start: document.getElementById('copyTargetStart').value,
        overwrite: document.getElementById('copyOverwrite').checked,
      }),
    });
    toast(t('copy.done', { c: res.created, u: res.updated, s: res.skipped }));
    closeModal('copyModal');
    if (res.target_month) {
      document.getElementById('calMonth').value = res.target_month;
    }
    loadCalendar();
  } catch (err) { toast(err.message, true); }
});

document.getElementById('logForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const workType = document.getElementById('logType').value;
  const fromStr = document.getElementById('logDate').value;
  const toStr = document.getElementById('logDateTo').value || fromStr;
  const isALRange = workType === 'annual_leave' && !state.editingEntryId && toStr > fromStr;

  try {
    if (isALRange) {
      const skipHol = document.getElementById('logSkipHol').checked;
      const startDt = new Date(fromStr + 'T00:00:00');
      const endDt = new Date(toStr + 'T00:00:00');
      let saved = 0;
      let skipped = 0;
      let lastMonth = fromStr.slice(0, 7);
      for (let dt = new Date(startDt); dt <= endDt; dt.setDate(dt.getDate() + 1)) {
        const iso = formatIso(dt);
        const dow = dt.getDay();
        if (skipHol && (dow === 0 || dow === 6 || HK_HOLIDAYS[iso])) {
          skipped++;
          continue;
        }
        await api('/api/v1/time-entries/cell', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            project_id: document.getElementById('logProject').value,
            user_group_id: document.getElementById('logGroup').value,
            user_id: document.getElementById('logUser').value,
            work_date: iso,
            hours: document.getElementById('logHours').value,
            work_type: workType,
            remarks: document.getElementById('logRemarks').value,
          }),
        });
        saved++;
        lastMonth = iso.slice(0, 7);
      }
      toast(t('cal.alSaved', { n: saved, s: skipped }));
      document.getElementById('calMonth').value = lastMonth;
      closeModal('logModal');
      loadCalendar();
      return;
    }

    const res = await api('/api/v1/time-entries/cell', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        project_id: document.getElementById('logProject').value,
        user_group_id: document.getElementById('logGroup').value,
        user_id: document.getElementById('logUser').value,
        work_date: fromStr,
        hours: document.getElementById('logHours').value,
        work_type: workType,
        remarks: document.getElementById('logRemarks').value,
      }),
    });
    toast(res.warning || t('msg.savedHours', { h: res.hours, t: res.daily_total }));
    closeModal('logModal');
    loadCalendar();
  } catch (err) { toast(err.message, true); }
});

function itemTypeBadge(type) {
  const isProd = type === 'product';
  return isProd
    ? `<span class="inline-flex items-center px-1.5 py-0.5 rounded border border-violet-200 bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300 dark:border-violet-500/20 text-[10px] font-medium">${t('proj.typeProduct')}</span>`
    : `<span class="inline-flex items-center px-1.5 py-0.5 rounded border border-blue-200 bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300 dark:border-blue-500/20 text-[10px] font-medium">${t('proj.typeProject')}</span>`;
}

// 3. PROJECTS & TARGETS (Full CRUD)
async function loadProjects() {
  state.projects = await api('/api/v1/projects?include_inactive=true');
  const filter = (document.getElementById('projTypeFilter') || {}).value || 'all';
  const filtered = filter === 'all' ? state.projects : state.projects.filter(p => (p.item_type || 'project') === filter);
  document.getElementById('projectsList').innerHTML = filtered.map(p => `
    <div class="panel p-4 space-y-3 ${p.is_active ? '' : 'opacity-65'}">
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="text-[11px] font-medium text-blue-600 dark:text-blue-400">${p.code} · v${p.baseline_version}</span>
            ${itemTypeBadge(p.item_type)}
            ${p.is_active ? '' : `<span class="text-[11px] text-zinc-500">${t('grp.archived')}</span>`}
          </div>
          <h3 class="text-[14px] font-semibold mt-0.5">${p.name}</h3>
          <p class="text-[12px] text-zinc-500 mt-0.5">${p.client_name} · ${p.brand_tag} (${p.region_tag}) · ${t('model.' + p.billing_model)}</p>
          ${(p.start_date || p.end_date) ? `<p class="text-[11px] text-zinc-400 mt-0.5">${t('proj.dateRange', { s: p.start_date || '—', e: p.end_date || '—' })}</p>` : ''}
        </div>
        ${isAdmin() ? `<div class="flex flex-wrap gap-1.5 shrink-0 justify-end">
          ${p.is_active ? `
            <button onclick="openEditProjectModal('${p.id}')" class="text-[12px] px-2.5 py-1 rounded-md border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-medium">${t('usr.edit')}</button>
            <button onclick="archiveProject('${p.id}', '${p.code}')" class="text-[12px] px-2.5 py-1 rounded-md border border-zinc-300 dark:border-zinc-700 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10">${t('grp.archive')}</button>
          ` : `<button onclick="restoreProject('${p.id}')" class="text-[12px] px-2.5 py-1 rounded-md border border-zinc-300 dark:border-zinc-700 text-emerald-600 dark:text-emerald-400">${t('grp.restore')}</button>`}
          <button onclick="deleteProject('${p.id}', '${p.code}', ${p.time_entry_count || 0})" class="text-[12px] px-2.5 py-1 rounded-md border border-zinc-300 dark:border-zinc-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10">${t('grp.delete')}</button>
        </div>` : ''}
      </div>
      <div class="grid grid-cols-3 gap-2 text-[13px] tabular pt-2.5 border-t border-zinc-200 dark:border-zinc-800">
        <div><span class="text-zinc-400 block text-[11px]">${t('proj.target')}</span><b>${p.operational_target_hours}h</b></div>
        <div><span class="text-zinc-400 block text-[11px]">${t('proj.buffer')}</span><b>${p.contingency_buffer_hours}h</b></div>
        <div><span class="text-zinc-400 block text-[11px]">${t('proj.rollover')}</span><b>${p.rollover_in_hours}h</b></div>
      </div>
      ${p.history.length ? `<div class="text-[11px] text-zinc-400 pt-1">${t('proj.lastChange', { v: p.history[0].version, o: p.history[0].old_target_hours, n: p.history[0].new_target_hours, r: t('reason.' + p.history[0].change_reason), c: p.history[0].cr_ref })}</div>` : ''}
    </div>
  `).join('');
}

document.getElementById('projTypeFilter').addEventListener('change', loadProjects);

function syncBrandKindUi() {
  const isProd = document.getElementById('prjBrandKind').value === 'Product';
  document.getElementById('prjBrandNameLabel').textContent = isProd ? t('proj.productName') : t('proj.brandName');
  document.getElementById('prjBrandName').placeholder = isProd ? t('proj.productPlaceholder') : t('proj.brandPlaceholder');
}
document.getElementById('prjBrandKind').addEventListener('change', syncBrandKindUi);

function parseBrandTag(raw) {
  const s = (raw || '').trim();
  if (s.toLowerCase().startsWith('product:')) return { kind: 'Product', name: s.slice(8).trim() };
  if (s.toLowerCase().startsWith('brand:')) return { kind: 'Brand', name: s.slice(6).trim() };
  return { kind: 'Brand', name: s };
}

function formatBrandTag() {
  const kind = document.getElementById('prjBrandKind').value;
  const name = document.getElementById('prjBrandName').value.trim();
  return name ? `${kind}: ${name}` : '';
}

document.getElementById('openProjectModalBtn').addEventListener('click', () => {
  const month = document.getElementById('dashMonth').value || '2026-10';
  const [y, m] = month.split('-').map(Number);
  document.getElementById('projectModalTitle').textContent = t('proj.new');
  document.getElementById('prjId').value = '';
  document.getElementById('prjCode').value = '';
  document.getElementById('prjCode').disabled = false;
  document.getElementById('prjClient').value = 'TAMJAI';
  document.getElementById('prjClient').disabled = false;
  document.getElementById('prjName').value = '';
  document.getElementById('prjItemType').value = 'project';
  document.getElementById('prjBrandKind').value = 'Brand';
  document.getElementById('prjBrandName').value = '';
  syncBrandKindUi();
  document.getElementById('prjRegion').value = 'HK';
  document.getElementById('prjModel').value = 'tm_capped';
  document.getElementById('prjStartDate').value = `${month}-01`;
  document.getElementById('prjEndDate').value = `${month}-${pad2(new Date(y, m, 0).getDate())}`;
  document.getElementById('prjTarget').value = '200';
  document.getElementById('prjReserve').value = '0';
  document.getElementById('prjRollover').value = '0';
  document.getElementById('prjReason').value = 'INTERNAL_REBASELINE';
  document.getElementById('prjCrRef').value = '';
  openModal('projectModal');
});

window.openEditProjectModal = (id) => {
  const p = state.projects.find(x => x.id === id);
  if (!p) return;
  document.getElementById('projectModalTitle').textContent = t('proj.editTitle');
  document.getElementById('prjId').value = p.id;
  document.getElementById('prjCode').value = p.code;
  document.getElementById('prjCode').disabled = true;
  document.getElementById('prjClient').value = p.client_name;
  document.getElementById('prjClient').disabled = true;
  document.getElementById('prjName').value = p.name;
  document.getElementById('prjItemType').value = 'project';
  const parsed = parseBrandTag(p.brand_tag);
  document.getElementById('prjBrandKind').value = parsed.kind;
  document.getElementById('prjBrandName').value = parsed.name;
  syncBrandKindUi();
  document.getElementById('prjRegion').value = p.region_tag;
  document.getElementById('prjModel').value = p.billing_model;
  document.getElementById('prjStartDate').value = p.start_date || '';
  document.getElementById('prjEndDate').value = p.end_date || '';
  document.getElementById('prjTarget').value = Number(p.operational_target_hours || 0);
  document.getElementById('prjReserve').value = Number(p.contingency_buffer_hours || 0);
  document.getElementById('prjRollover').value = Number(p.rollover_in_hours || 0);
  document.getElementById('prjReason').value = 'INTERNAL_REBASELINE';
  document.getElementById('prjCrRef').value = '';
  openModal('projectModal');
};

document.getElementById('projectForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('prjId').value;
  const tgt = Number(document.getElementById('prjTarget').value || 0);
  const resv = Number(document.getElementById('prjReserve').value || 0);
  const roll = Number(document.getElementById('prjRollover').value || 0);
  try {
    if (id) {
      await api(`/api/v1/projects/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: document.getElementById('prjName').value,
          item_type: document.getElementById('prjItemType').value,
          brand_tag: formatBrandTag(),
          region_tag: document.getElementById('prjRegion').value,
          billing_model: document.getElementById('prjModel').value,
          start_date: document.getElementById('prjStartDate').value || null,
          end_date: document.getElementById('prjEndDate').value || null,
        }),
      });
      await api(`/api/v1/projects/${id}/targets`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          operational_target_hours: tgt,
          contingency_buffer_hours: resv,
          rollover_in_hours: roll,
          change_reason: document.getElementById('prjReason').value,
          cr_ref: document.getElementById('prjCrRef').value,
        }),
      });
      toast(t('proj.updated'));
    } else {
      await api('/api/v1/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: document.getElementById('prjCode').value,
          client_code: document.getElementById('prjClient').value,
          name: document.getElementById('prjName').value,
          item_type: document.getElementById('prjItemType').value,
          brand_tag: formatBrandTag(),
          region_tag: document.getElementById('prjRegion').value,
          billing_model: document.getElementById('prjModel').value,
          contracted_cap_hours: tgt,
          operational_target_hours: tgt,
          contingency_buffer_hours: resv,
          rollover_in_hours: roll,
          start_date: document.getElementById('prjStartDate').value || `${document.getElementById('dashMonth').value || '2026-10'}-01`,
          end_date: document.getElementById('prjEndDate').value || null,
        }),
      });
      toast(t('proj.created'));
    }
    closeModal('projectModal');
    loadProjects();
  } catch (err) { toast(err.message, true); }
});

window.archiveProject = async (id, code) => {
  try {
    await api(`/api/v1/projects/${id}?archive=true`, { method: 'DELETE' });
    toast(t('proj.statusMsg', { c: code, s: t('grp.archived') }));
    loadProjects();
  } catch (err) { toast(err.message, true); }
};

window.deleteProject = async (id, code, entries) => {
  if (!confirm(t('proj.confirmDelete', { c: code, e: entries }))) return;
  try {
    await api(`/api/v1/projects/${id}?force=true`, { method: 'DELETE' });
    toast(t('proj.statusMsg', { c: code, s: t('grp.delete') }));
    loadProjects();
  } catch (err) { toast(err.message, true); }
};

window.restoreProject = async (id) => {
  await api(`/api/v1/projects/${id}/restore`, { method: 'POST' });
  toast(t('proj.restored'));
  loadProjects();
};

window.openTargetModal = (id, code, current, reserve = '0', rollover = '0') => {
  document.getElementById('tgtProjId').value = id;
  document.getElementById('tgtProjLabel').textContent = `${code} — ${t('modal.currentTarget', { h: current })}`;
  document.getElementById('tgtHours').value = current;
  document.getElementById('tgtReserve').value = reserve;
  document.getElementById('tgtRollover').value = rollover;
  openModal('targetModal');
};

document.getElementById('targetForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const id = document.getElementById('tgtProjId').value;
    const res = await api(`/api/v1/projects/${id}/targets`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        operational_target_hours: document.getElementById('tgtHours').value,
        contingency_buffer_hours: document.getElementById('tgtReserve').value,
        rollover_in_hours: document.getElementById('tgtRollover').value,
        change_reason: document.getElementById('tgtReason').value,
        cr_ref: document.getElementById('tgtCrRef').value,
      }),
    });
    toast(t('msg.targetUpdated', { c: res.code, v: res.baseline_version, h: res.operational_target_hours }));
    closeModal('targetModal');
    loadProjects();
  } catch (err) { toast(err.message, true); }
});

// 4. USER GROUPS
async function loadGroups() {
  state.groups = await api('/api/v1/user-groups?include_inactive=true');
  document.getElementById('groupsTable').innerHTML = state.groups.map(g => `
    <tr>
      <td class="px-4 py-2.5"><span class="px-2 py-0.5 rounded text-white font-semibold text-[11px]" style="background:${g.color_hex}">${g.code}</span></td>
      <td class="px-4 py-2.5 font-medium">${g.name}</td>
      <td class="px-4 py-2.5 text-right">${g.default_hourly_rate}</td>
      <td class="px-4 py-2.5 text-right">${g.member_count}</td>
      <td class="px-4 py-2.5 text-right">${g.time_entry_count}</td>
      <td class="px-4 py-2.5">${g.is_active ? `<span class="px-2 py-0.5 rounded border border-emerald-200 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20 text-[11px] font-medium">${t('grp.active')}</span>` : `<span class="px-2 py-0.5 rounded border border-zinc-200 bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:border-zinc-700 text-[11px] font-medium">${t('grp.archived')}</span>`}</td>
      <td class="px-4 py-2.5 text-right space-x-1.5 whitespace-nowrap">
        ${isAdmin() ? `
          <button onclick="openEditGroupModal('${g.id}')" class="text-[12px] px-2.5 py-1 rounded-md border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800">${t('usr.edit')}</button>
          ${g.is_active
            ? `<button onclick="archiveGroup('${g.id}', '${g.code}')" class="text-[12px] px-2.5 py-1 rounded-md border border-zinc-300 dark:border-zinc-700 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10">${t('grp.archive')}</button>`
            : `<button onclick="restoreGroup('${g.id}')" class="text-[12px] px-2.5 py-1 rounded-md border border-zinc-300 dark:border-zinc-700 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10">${t('grp.restore')}</button>`}
          <button onclick="deleteGroup('${g.id}', '${g.code}', ${g.member_count}, ${g.time_entry_count})" class="text-[12px] px-2.5 py-1 rounded-md border border-zinc-300 dark:border-zinc-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10">${t('grp.delete')}</button>
        ` : '—'}
      </td>
    </tr>
  `).join('');
}

window.archiveGroup = async (id, code) => {
  try {
    await api(`/api/v1/user-groups/${id}?archive=true`, { method: 'DELETE' });
    toast(t('msg.groupStatus', { c: code, s: t('grp.archived') }));
    loadGroups();
  } catch (err) { toast(err.message, true); }
};
window.deleteGroup = async (id, code, members, entries) => {
  if (!confirm(t('grp.confirmDelete', { c: code, m: members, e: entries }))) return;
  try {
    await api(`/api/v1/user-groups/${id}?force=true`, { method: 'DELETE' });
    toast(t('msg.groupStatus', { c: code, s: t('grp.delete') }));
    loadGroups();
  } catch (err) { toast(err.message, true); }
};
window.restoreGroup = async (id) => {
  await api(`/api/v1/user-groups/${id}/restore`, { method: 'POST' });
  toast(t('msg.groupRestored'));
  loadGroups();
};

document.getElementById('openGroupModalBtn').addEventListener('click', () => {
  document.getElementById('groupModalTitle').textContent = t('modal.groupTitle');
  document.getElementById('grpId').value = '';
  document.getElementById('grpCode').value = '';
  document.getElementById('grpCode').disabled = false;
  document.getElementById('grpName').value = '';
  document.getElementById('grpRate').value = '1200';
  document.getElementById('grpColor').value = '#2563EB';
  openModal('groupModal');
});

window.openEditGroupModal = (id) => {
  const g = state.groups.find(x => x.id === id);
  if (!g) return;
  document.getElementById('groupModalTitle').textContent = t('modal.groupEditTitle');
  document.getElementById('grpId').value = g.id;
  document.getElementById('grpCode').value = g.code;
  document.getElementById('grpCode').disabled = true;
  document.getElementById('grpName').value = g.name;
  document.getElementById('grpRate').value = g.default_hourly_rate;
  document.getElementById('grpColor').value = g.color_hex;
  openModal('groupModal');
};

document.getElementById('groupForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('grpId').value;
  try {
    if (id) {
      await api(`/api/v1/user-groups/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: document.getElementById('grpName').value,
          default_hourly_rate: document.getElementById('grpRate').value,
          color_hex: document.getElementById('grpColor').value,
        }),
      });
      toast(t('msg.groupUpdated'));
    } else {
      await api('/api/v1/user-groups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: document.getElementById('grpCode').value,
          name: document.getElementById('grpName').value,
          default_hourly_rate: document.getElementById('grpRate').value,
          color_hex: document.getElementById('grpColor').value,
        }),
      });
      toast(t('msg.groupCreated'));
    }
    closeModal('groupModal');
    loadGroups();
  } catch (err) { toast(err.message, true); }
});

// 5. USERS (Admin CRUD)
async function loadUsers() {
  const [users, groups] = await Promise.all([api('/api/v1/users'), api('/api/v1/user-groups')]);
  state.users = users;
  state.groups = groups;
  document.getElementById('usersTable').innerHTML = users.map(u => `
    <tr>
      <td class="px-4 py-2.5 font-medium">${u.full_name}</td>
      <td class="px-4 py-2.5 text-zinc-500">${u.email}</td>
      <td class="px-4 py-2.5">${u.user_group_code ? `<span class="px-2 py-0.5 rounded text-white font-semibold text-[11px]" style="background:${u.user_group_color}">${u.user_group_code}</span>` : '—'}</td>
      <td class="px-4 py-2.5 uppercase text-[11px] font-semibold text-zinc-600 dark:text-zinc-300">${u.role}</td>
      <td class="px-4 py-2.5 text-right tabular">${u.time_entry_count || 0}</td>
      <td class="px-4 py-2.5">${u.is_active ? `<span class="px-2 py-0.5 rounded border border-emerald-200 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20 text-[11px] font-medium">${t('grp.active')}</span>` : `<span class="px-2 py-0.5 rounded border border-zinc-200 bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:border-zinc-700 text-[11px] font-medium">${t('usr.disabled')}</span>`}</td>
      <td class="px-4 py-2.5 text-right space-x-1.5 whitespace-nowrap">
        ${isAdmin() ? `
          <button onclick="openEditUserModal('${u.id}')" class="text-[12px] px-2.5 py-1 rounded-md border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800">${t('usr.edit')}</button>
          ${u.id !== state.user.id ? `
            <button onclick="toggleUserActive('${u.id}', ${u.is_active})" class="text-[12px] px-2.5 py-1 rounded-md border border-zinc-300 dark:border-zinc-700 ${u.is_active ? 'text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10' : 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10'}">${u.is_active ? t('usr.deactivate') : t('usr.activate')}</button>
            <button onclick="removeUser('${u.id}', '${u.full_name.replace(/'/g, "\\'")}', ${u.time_entry_count || 0})" class="text-[12px] px-2.5 py-1 rounded-md border border-zinc-300 dark:border-zinc-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10">${t('grp.delete')}</button>
          ` : ''}
        ` : '—'}
      </td>
    </tr>
  `).join('');
}

function fillUserGroupSelect(selectedId) {
  document.getElementById('usrGroup').innerHTML = state.groups.map(g =>
    `<option value="${g.id}" ${g.id === selectedId ? 'selected' : ''}>${g.code} — ${g.name}</option>`
  ).join('');
}

document.getElementById('openUserModalBtn').addEventListener('click', async () => {
  await ensureRefs();
  document.getElementById('userModalTitle').textContent = t('usr.new');
  document.getElementById('usrId').value = '';
  document.getElementById('usrName').value = '';
  document.getElementById('usrEmail').value = '';
  document.getElementById('usrEmail').disabled = false;
  document.getElementById('usrPassword').value = '';
  document.getElementById('usrPassword').required = true;
  document.getElementById('usrPasswordLabel').textContent = t('usr.pwNew');
  document.getElementById('usrRole').value = 'dr';
  fillUserGroupSelect('');
  openModal('userModal');
});

window.openEditUserModal = (id) => {
  const u = state.users.find(x => x.id === id);
  if (!u) return;
  document.getElementById('userModalTitle').textContent = t('usr.editTitle');
  document.getElementById('usrId').value = u.id;
  document.getElementById('usrName').value = u.full_name;
  document.getElementById('usrEmail').value = u.email;
  document.getElementById('usrEmail').disabled = true;
  document.getElementById('usrPassword').value = '';
  document.getElementById('usrPassword').required = false;
  document.getElementById('usrPasswordLabel').textContent = t('usr.pwReset');
  document.getElementById('usrRole').value = u.role;
  fillUserGroupSelect(u.user_group_id || '');
  openModal('userModal');
};

window.removeUser = async (id, name, entryCount) => {
  if (!confirm(t('usr.confirmDelete', { n: name, c: entryCount }))) return;
  try {
    await api(`/api/v1/users/${id}?force=true`, { method: 'DELETE' });
    toast(t('usr.deleted'));
    loadUsers();
  } catch (err) { toast(err.message, true); }
};

window.toggleUserActive = async (id, currentlyActive) => {
  try {
    await api(`/api/v1/users/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ is_active: !currentlyActive }),
    });
    toast(t('usr.saved'));
    loadUsers();
  } catch (err) { toast(err.message, true); }
};

document.getElementById('userForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('usrId').value;
  const pw = document.getElementById('usrPassword').value;
  try {
    if (id) {
      const body = {
        full_name: document.getElementById('usrName').value,
        role: document.getElementById('usrRole').value,
        user_group_id: document.getElementById('usrGroup').value || null,
      };
      if (pw) body.password = pw;
      await api(`/api/v1/users/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      toast(t('usr.saved'));
    } else {
      await api('/api/v1/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: document.getElementById('usrName').value,
          email: document.getElementById('usrEmail').value,
          password: pw,
          role: document.getElementById('usrRole').value,
          user_group_id: document.getElementById('usrGroup').value || null,
        }),
      });
      toast(t('usr.created'));
    }
    closeModal('userModal');
    loadUsers();
  } catch (err) { toast(err.message, true); }
});

// 6. AUDIT LOG
async function loadAudit() {
  const data = await api('/api/v1/audit-logs');
  const badge = document.getElementById('chainBadge');
  badge.textContent = data.integrity.valid
    ? t('audit.valid', { n: data.integrity.checked_rows })
    : t('audit.broken', { id: data.integrity.broken_at_id });
  badge.className = data.integrity.valid
    ? 'text-[12px] px-2.5 py-1 rounded-md border border-emerald-200 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20 font-medium'
    : 'text-[12px] px-2.5 py-1 rounded-md border border-rose-200 bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20 font-medium';
  document.getElementById('auditTable').innerHTML = data.logs.map(l => `
    <tr>
      <td class="px-3 py-2 text-zinc-400">${l.id}</td>
      <td class="px-3 py-2 whitespace-nowrap">${l.event_time.slice(0, 19).replace('T', ' ')}</td>
      <td class="px-3 py-2 font-medium whitespace-nowrap">${l.actor_name}</td>
      <td class="px-3 py-2 font-mono text-[11px]">${l.action}</td>
      <td class="px-3 py-2 text-zinc-500">${l.entity_type}</td>
      <td class="px-3 py-2">${l.summary}</td>
      <td class="px-3 py-2 font-mono text-[11px] text-zinc-400">${l.row_hash_short}</td>
    </tr>
  `).join('');
}

async function ensureRefs() {
  if (!state.projects.length) state.projects = await api('/api/v1/projects');
  if (!state.groups.length) state.groups = await api('/api/v1/user-groups');
  if (!state.users.length) state.users = await api('/api/v1/users');
}

(async function init() {
  applyStaticTranslations();
  try {
    const h = await fetch('/api/v1/health').then(r => r.json());
    state.health = h;
    document.getElementById('healthText').textContent = `${h.db_dialect} · ${h.cache_backend}`;
  } catch {}
  if (!state.token) {
    showLogin();
    return;
  }
  try {
    const me = await api('/api/v1/auth/me');
    showApp(me);
    await ensureRefs();
    await loadDashboard();
  } catch {
    showLogin();
  }
})();
