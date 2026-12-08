/* Portfolio renderer: อ่านข้อมูลจาก data/content.js + data/modules.js แล้ววาดทุกส่วน
   รองรับ 2 ภาษา (th/en) และโหมดสว่าง/มืด — เปิดไฟล์ index.html ตรง ๆ ได้ ไม่ต้องมีเซิร์ฟเวอร์ */
(function () {
  'use strict';

  var P = window.PORTFOLIO || {};
  var MODS = window.PORTFOLIO_MODULES || [];

  /* ---------- storage (ใช้ไม่ได้ก็ไม่เป็นไร) ---------- */
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (err) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (err) { /* ignore */ } }
  };

  var urlLang = null;
  try { urlLang = new URLSearchParams(window.location.search).get('lang'); } catch (err) { urlLang = null; }

  var state = {
    lang: urlLang || store.get('pf-lang') || 'th',
    ver: 'all',
    cat: 'all',
    q: '',
    sort: 'recent',
    limit: 12
  };
  if (state.lang !== 'en') state.lang = 'th';

  /* ---------- UI text ---------- */
  var U = {
    th: {
      skip: 'ข้ามไปเนื้อหา',
      navLabel: 'ส่วนต่าง ๆ ของหน้า',
      nav: { overview: 'ภาพรวม', featured: 'ผลงาน', projects: 'โปรเจกต์อื่น', approach: 'วิธีทำงาน', skills: 'ทักษะ', activity: 'ไทม์ไลน์', modules: 'โมดูลทั้งหมด', contact: 'ติดต่อ' },
      themeToLight: 'เปลี่ยนเป็นโหมดสว่าง', themeToDark: 'เปลี่ยนเป็นโหมดมืด',
      langLabel: 'เปลี่ยนภาษา',
      heroPill: 'ผลงานพัฒนาระบบ ERP และแอปมือถือ',
      ctaFeatured: 'ดูผลงาน', ctaApps: 'ดูแอปมือถือ', ctaPdf: 'บันทึกเป็น PDF',
      workplace: 'ที่ทำงาน', period: 'ช่วงเวลา', location: 'พื้นที่',
      overview: { eyebrow: 'ภาพรวม', h: 'ระบบที่ดูแลทั้งหมดในภาพเดียว', p: 'Odoo 18 เป็นศูนย์กลาง แอปมือถือและบริการภายนอกเชื่อมเข้ามาผ่าน API ส่วน Odoo 14 ทยอยส่งข้อมูลมาจนถึงวันตัดระบบ' },
      archUsers: 'ผู้ใช้งาน', archServices: 'บริการภายนอก', archCoreSub: 'ระบบหลักที่พัฒนาและดูแล',
      featured: { eyebrow: 'ผลงาน', h: 'ผลงานแยกตามระบบงาน', p: 'จัดเป็น 7 หมวดตามระบบที่บริษัทใช้จริง แต่ละงานบอกโจทย์และผลลัพธ์ กด "ดูสิ่งที่ทำ" เพื่ออ่านรายละเอียด ภาพหน้าจอมาจาก Odoo 14 และ 18 ระบบจริง (เบลอชื่อคนและข้อมูลลูกค้าแล้ว) กดที่ภาพเพื่อขยาย' },
      problem: 'โจทย์', solution: 'สิ่งที่ทำ', result: 'ผลลัพธ์', details: 'รายละเอียดทางเทคนิค', moreLabel: 'ดูสิ่งที่ทำและรายละเอียด',
      groupNav: 'เลือกหมวดผลงาน', groupLabel: 'หมวด', items: 'งาน', appKicker: 'แอปมือถือ · Flutter', appDesc: 'แอปนี้ทำอะไร', appFeatures: 'ความสามารถ',
      approach: { eyebrow: 'วิธีทำงาน', h: 'ทำอย่างไรให้ระบบใช้ได้จริง', p: 'หลักที่ใช้กับทุกงานในหน้านี้' },
      apps: { eyebrow: 'แอปมือถือ', h: 'แอปที่ต่อกับ Odoo โดยตรง', p: 'หน้าจอจริงจากมือถือ เลื่อนดูด้านข้าง หรือกดที่ภาพเพื่อขยาย' },
      projects: { eyebrow: 'โปรเจกต์อื่น', h: 'งานนอกเหนือจาก ERP', p: 'เว็บ ผลิตภัณฑ์ และต้นแบบที่พัฒนาควบคู่กัน' },
      screens: 'ภาพหน้าจอ', prev: 'ก่อนหน้า', next: 'ถัดไป', close: 'ปิด', enlarge: 'ขยายภาพ',
      activity: { eyebrow: 'ไทม์ไลน์', h: 'จังหวะการทำงานตลอดปี 2569', p: 'จำนวน commit รายเดือนในสอง repo หลัก และเหตุการณ์สำคัญของแต่ละช่วง' },
      chartTitle: 'commit รายเดือน (2569)', month: 'เดือน', total: 'รวม', showTable: 'ดูเป็นตาราง', milestones: 'เหตุการณ์สำคัญ',
      modules: { eyebrow: 'โมดูลทั้งหมด', h: 'โมดูลที่พัฒนาและพอร์ต', p: 'Odoo 18 ทุกโมดูลที่เขียนหรือพอร์ตเอง และ Odoo 14 เฉพาะโมดูลที่สร้างเองตั้งแต่ พ.ค. 2569 · คำอธิบายดึงจากไฟล์ manifest ของแต่ละโมดูล' },
      search: 'ค้นหาจากชื่อหรือคำอธิบาย…', all: 'ทั้งหมด', allCats: 'ทุกหมวด',
      sortBy: 'เรียงตาม', sortName: 'ชื่อ ก-ฮ', sortRecent: 'แก้ล่าสุด',
      showing: 'แสดง {n} จาก {t} โมดูล', more: 'แสดงเพิ่ม', none: 'ไม่พบโมดูลที่ตรงกับคำค้น',
      ported: 'พอร์ตจาก 14', lines: 'บรรทัด',
      skills: { eyebrow: 'ทักษะ', h: 'เครื่องมือที่ใช้งานจริง', p: 'ทุกอย่างในหน้านี้ใช้ในงานที่ขึ้นระบบจริงแล้ว' },
      contact: { eyebrow: 'ติดต่อ', h: 'มาคุยกันได้', p: 'ยินดีพูดคุยเรื่องงาน Odoo ระบบ ERP และแอปมือถือ' },
      footer: 'สรุปจากประวัติ Git และระบบจริง ณ 8 ธ.ค. 2569 · ภาพหน้าจอแอปใช้บัญชีสาธิต และเบลอข้อมูลลูกค้า',
      titleSuffix: 'ผลงาน'
    },
    en: {
      skip: 'Skip to content',
      navLabel: 'Page sections',
      nav: { overview: 'Overview', featured: 'Work', projects: 'Projects', approach: 'How I work', skills: 'Skills', activity: 'Timeline', modules: 'All modules', contact: 'Contact' },
      themeToLight: 'Switch to light mode', themeToDark: 'Switch to dark mode',
      langLabel: 'Change language',
      heroPill: 'ERP & mobile development portfolio',
      ctaFeatured: 'See the work', ctaApps: 'See the apps', ctaPdf: 'Save as PDF',
      workplace: 'Workplace', period: 'Period', location: 'Location',
      overview: { eyebrow: 'Overview', h: 'The whole system at a glance', p: 'Odoo 18 sits at the center, mobile apps and outside services connect through APIs, and Odoo 14 keeps feeding data until cutover.' },
      archUsers: 'Users', archServices: 'Outside services', archCoreSub: 'Core system I build and run',
      featured: { eyebrow: 'Work', h: 'Work, grouped by system', p: 'Seven areas that match the systems the company runs on. Each item shows the problem and the result; open "What I built" for details. Screenshots come from the live Odoo 14 and 18 systems with people and customer data blurred. Tap an image to enlarge.' },
      problem: 'Problem', solution: 'What I built', result: 'Result', details: 'Technical details', moreLabel: 'What I built & technical details',
      groupNav: 'Jump to an area', groupLabel: 'Area', items: 'items', appKicker: 'Mobile app · Flutter', appDesc: 'What it does', appFeatures: 'Features',
      approach: { eyebrow: 'How I work', h: 'How I make systems people can rely on', p: 'The habits behind every project on this page.' },
      apps: { eyebrow: 'Mobile apps', h: 'Apps that talk to Odoo directly', p: 'Real screens from a phone. Scroll sideways, or tap an image to enlarge.' },
      projects: { eyebrow: 'Other projects', h: 'Beyond the ERP', p: 'Websites, products and prototypes built alongside.' },
      screens: 'screens', prev: 'Previous', next: 'Next', close: 'Close', enlarge: 'Enlarge image',
      activity: { eyebrow: 'Timeline', h: 'Activity through 2026', p: 'Monthly commits across the two main repositories, and the milestones of each period.' },
      chartTitle: 'Commits per month (2026)', month: 'Month', total: 'Total', showTable: 'Show as table', milestones: 'Milestones',
      modules: { eyebrow: 'All modules', h: 'Modules built and ported', p: 'Every Odoo 18 module I wrote or ported, plus the Odoo 14 modules I created since May 2026. Descriptions come straight from each module manifest, so many are in Thai.' },
      search: 'Search by name or description…', all: 'All', allCats: 'All areas',
      sortBy: 'Sort by', sortName: 'Name', sortRecent: 'Recently updated',
      showing: 'Showing {n} of {t} modules', more: 'Show more', none: 'No modules match your search',
      ported: 'Ported from 14', lines: 'lines',
      skills: { eyebrow: 'Skills', h: 'Tools used in production', p: 'Everything listed here is used in work that is live.' },
      contact: { eyebrow: 'Contact', h: "Let's talk", p: 'Happy to talk about Odoo, ERP systems and mobile apps.' },
      footer: 'Compiled from Git history and live systems as of 8 Dec 2026 · app screenshots use a demo account with customer data blurred',
      titleSuffix: 'Portfolio'
    }
  };
  function u(path) {
    var parts = path.split('.');
    var v = U[state.lang];
    var fb = U.th;
    for (var i = 0; i < parts.length; i++) {
      v = v ? v[parts[i]] : undefined;
      fb = fb ? fb[parts[i]] : undefined;
    }
    return v != null ? v : (fb != null ? fb : path);
  }

  /* ---------- helpers ---------- */
  function t(v) {
    if (v == null) return '';
    if (typeof v === 'string' || typeof v === 'number') return String(v);
    if (Array.isArray(v)) return v;
    if (v[state.lang] != null) return v[state.lang];
    return v.th != null ? v.th : '';
  }
  function list(v) { var r = t(v); return Array.isArray(r) ? r : []; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(n) { return Number(n).toLocaleString(state.lang === 'th' ? 'th-TH' : 'en-US'); }
  function $(id) { return document.getElementById(id); }
  function attr(s) { return esc(s); }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  var ICONS = {
    refresh: '<path d="M21 4v6h-6"/><path d="M3 20v-6h6"/><path d="M5.6 9a7.5 7.5 0 0 1 12.4-2.8L21 10M3 14l3 3.8A7.5 7.5 0 0 0 18.4 15"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8M10 9H8"/>',
    package: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7L12 12l8.7-5M12 22V12"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    server: '<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>',
    truck: '<path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    git: '<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',
    phone_app: '<rect x="5" y="2" width="14" height="20" rx="2.5"/><path d="M11 18h2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    layers: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
    code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v2M12 20.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M1.5 12h2M20.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>',
    left: '<path d="M15 18l-6-6 6-6"/>',
    right: '<path d="M9 18l6-6-6-6"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    chat: '<path d="M12 3C6.5 3 2 6.6 2 11c0 2.6 1.6 4.9 4 6.4V21l3.4-2.2c.8.1 1.7.2 2.6.2 5.5 0 10-3.6 10-8s-4.5-8-10-8z"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.6 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.3 6.6 6.4 7A3.4 3.4 0 0 0 9 18.1V22"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14L21 3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M20 6L9 17l-5-5"/>'
  };
  function icon(name, size) {
    var s = size || 18;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* สีประจำการ์ด */
  var TONES = {
    migration: 'indigo', hr: 'violet', print: 'cyan', transport: 'sky', reports: 'emerald',
    'ai-docs': 'pink', 'ai-it': 'purple', fraud: 'orange', tax: 'amber', rental: 'rose',
    integration: 'teal', devops: 'slate'
  };
  var SKILL_TONES = ['indigo', 'sky', 'violet', 'cyan', 'pink', 'slate', 'emerald'];
  var SKILL_ICONS = ['layers', 'database', 'phone_app', 'globe', 'sparkles', 'server', 'briefcase'];
  var STAT_ICONS = ['git', 'layers', 'plus', 'phone_app', 'file'];

  function initials(name) {
    var words = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return '</>';
    var a = words[0].charAt(0);
    var b = words.length > 1 ? words[1].charAt(0) : '';
    return (a + b).toUpperCase();
  }

  var SECTION_NO = { overview: 1, featured: 2, projects: 3, approach: 4, skills: 5, activity: 6, modules: 7, contact: 8 };

  function heading(key) {
    var h = u(key);
    return '<header class="section-head reveal">' +
      '<p class="eyebrow"><span class="num">' + pad2(SECTION_NO[key] || 0) + '</span>' + esc(h.eyebrow) + '</p>' +
      '<h2>' + esc(h.h) + '</h2>' +
      (h.p ? '<p>' + esc(h.p) + '</p>' : '') +
      '</header>';
  }

  function versionTag(tag) {
    var label = t(tag);
    var dot = '';
    if (label === 'Odoo 14') dot = '<i class="dot o14"></i>';
    else if (label === 'Odoo 18') dot = '<i class="dot o18"></i>';
    return '<li>' + dot + esc(label) + '</li>';
  }

  /* ---------- top bar ---------- */
  var SECTIONS = ['overview', 'featured', 'projects', 'approach', 'skills', 'activity', 'modules', 'contact'];

  function effectiveTheme() {
    /* ค่าเริ่มต้นของเว็บคือโทนมืด จนกว่าผู้ชมจะกดเปลี่ยนเอง */
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function smallPhoto(pf) { return pf.photoSquare || pf.photo || ''; }

  function renderTopbar() {
    var pf = P.profile || {};
    var name = t(pf.name);
    var mark = $('brandMark');
    if (smallPhoto(pf)) {
      mark.innerHTML = '<img src="' + attr(smallPhoto(pf)) + '" alt="">';
      mark.classList.add('has-photo');
    } else {
      mark.textContent = initials(t(pf.name && pf.name.en) || name);
    }
    $('brandName').textContent = name;
    var nav = $('nav');
    nav.setAttribute('aria-label', u('navLabel'));
    nav.innerHTML = SECTIONS.map(function (id) {
      return '<a href="#' + id + '" data-nav="' + id + '">' + esc(u('nav.' + id)) + '</a>';
    }).join('');
    var ls = $('langSwitch');
    ls.setAttribute('aria-label', u('langLabel'));
    Array.prototype.forEach.call(ls.querySelectorAll('button'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === state.lang ? 'true' : 'false');
    });
    renderThemeBtn();
    var skip = document.querySelector('.skip');
    if (skip) skip.textContent = u('skip');
  }

  function renderThemeBtn() {
    var dark = effectiveTheme() === 'dark';
    var b = $('themeBtn');
    b.innerHTML = icon(dark ? 'sun' : 'moon', 18);
    b.setAttribute('aria-label', dark ? u('themeToLight') : u('themeToDark'));
    b.title = b.getAttribute('aria-label');
  }

  /* ---------- hero + stats ---------- */
  function contactItems(pf) {
    var items = [];
    if (pf.email) items.push({ href: 'mailto:' + pf.email, icon: 'mail', label: pf.email });
    if (pf.phone) items.push({ href: 'tel:' + String(pf.phone).replace(/[^\d+]/g, ''), icon: 'phone', label: pf.phone });
    if (pf.line) items.push({ href: null, icon: 'chat', label: 'LINE: ' + pf.line });
    if (pf.github) items.push({ href: pf.github, icon: 'github', label: 'GitHub', ext: true });
    if (pf.linkedin) items.push({ href: pf.linkedin, icon: 'linkedin', label: 'LinkedIn', ext: true });
    return items;
  }
  function chipLink(c, cls) {
    var inner = icon(c.icon, 16) + '<span>' + esc(c.label) + '</span>';
    if (!c.href) return '<span class="' + cls + '">' + inner + '</span>';
    return '<a class="' + cls + '" href="' + attr(c.href) + '"' + (c.ext ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>';
  }

  function nameHtml(name) {
    var parts = String(name).trim().split(/\s+/);
    if (parts.length < 2) return '<span class="grad">' + esc(name) + '</span>';
    return '<span class="grad">' + esc(parts[0]) + '</span> ' + esc(parts.slice(1).join(' '));
  }

  function renderHero() {
    var pf = P.profile || {};
    var name = t(pf.name);
    var stats = P.stats || [];
    var portrait = pf.photo
      ? '<img src="' + attr(pf.photo) + '" alt="' + attr(name) + '" width="720" height="960">'
      : '<span class="mono">' + esc(initials(t(pf.name && pf.name.en) || name)) + '</span>';

    function badge(i, cls) {
      var s = stats[i];
      if (!s) return '';
      return '<div class="float-badge ' + cls + '"><span class="ic">' + icon(STAT_ICONS[i] || 'layers', 18) + '</span>' +
        '<span><b>' + esc(s.value) + '</b><small>' + esc(t(s.label)) + '</small></span></div>';
    }

    var rows = '';
    if (t(pf.workplace)) rows += '<div title="' + attr(u('workplace')) + '">' + icon('building', 16) + '<span>' + esc(t(pf.workplace)) + '</span></div>';
    if (t(pf.period)) rows += '<div title="' + attr(u('period')) + '">' + icon('calendar', 16) + '<span>' + esc(t(pf.period)) + '</span></div>';
    if (t(pf.location)) rows += '<div title="' + attr(u('location')) + '">' + icon('pin', 16) + '<span>' + esc(t(pf.location)) + '</span></div>';
    var contacts = contactItems(pf).map(function (c) { return chipLink(c, 'chip-link'); }).join('');
    var techs = (pf.techs || []).map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join('');

    $('heroInner').innerHTML =
      '<div class="hero-inner">' +
        '<div class="hero-text reveal">' +
          '<p class="pill"><span class="live"></span>' + esc(u('heroPill')) + '</p>' +
          '<h1 class="hero-name">' + nameHtml(name) + '</h1>' +
          '<p class="role-line">' + esc(t(pf.role)) + '</p>' +
          '<p class="lead">' + esc(t(pf.summary)) + '</p>' +
          (techs ? '<ul class="tech-row">' + techs + '</ul>' : '') +
          '<div class="hero-cta">' +
            '<a class="btn primary" href="#featured">' + esc(u('ctaFeatured')) + icon('arrow', 16) + '</a>' +
            '<a class="btn" href="#app-hr-app">' + icon('phone_app', 16) + esc(u('ctaApps')) + '</a>' +
            '<button type="button" class="btn ghost" data-action="print">' + icon('download', 16) + esc(u('ctaPdf')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="hero-visual reveal">' +
          '<div class="portrait">' +
            '<div class="portrait-glow"></div>' +
            '<div class="portrait-frame">' + portrait + '</div>' +
            badge(0, 'fb1') + badge(1, 'fb2') + badge(3, 'fb3') +
          '</div>' +
          '<div class="portrait-meta">' +
            '<div class="profile-rows">' + rows + '</div>' +
            (contacts ? '<div class="contact-mini">' + contacts + '</div>' : '') +
          '</div>' +
        '</div>' +
      '</div>';

    $('stats').innerHTML = stats.map(function (s, i) {
      return '<div class="stat reveal"><span class="ic">' + icon(STAT_ICONS[i] || 'layers', 18) + '</span>' +
        '<b>' + esc(s.value) + '</b><span class="label">' + esc(t(s.label)) + '</span><span class="note">' + esc(t(s.note)) + '</span></div>';
    }).join('');
  }

  /* ---------- overview ---------- */
  function renderOverview() {
    var A = P.architecture || {};
    function nodes(arr) {
      return (arr || []).map(function (n) {
        return '<div class="node"><b>' + esc(t(n.t)) + '</b><span>' + esc(t(n.s)) + '</span></div>';
      }).join('');
    }
    function links(arr) {
      return '<div class="arch-link" aria-hidden="true">' + (arr || []).map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '</div>';
    }
    var core = A.core || {};
    $('overviewInner').innerHTML = heading('overview') +
      '<div class="arch reveal">' +
        '<div class="arch-col"><p class="arch-label">' + esc(u('archUsers')) + '</p>' + nodes(A.users) + '</div>' +
        links(A.linksIn) +
        '<div class="arch-core"><h3>' + esc(t(core.title)) + '</h3><p class="core-sub">' + esc(u('archCoreSub')) + '</p>' +
          '<div class="core-chips">' + (core.chips || []).map(function (c) {
            /* กดชิปแล้วเลื่อนไปหมวดผลงานของระบบนั้น */
            return c.to
              ? '<a href="#' + attr(c.to) + '">' + esc(t(c)) + icon('arrow', 14) + '</a>'
              : '<span>' + esc(t(c)) + '</span>';
          }).join('') + '</div>' +
        '</div>' +
        links(A.linksOut) +
        '<div class="arch-col"><p class="arch-label">' + esc(u('archServices')) + '</p>' + nodes(A.services) + '</div>' +
      '</div>' +
      '<div class="arch-legacy reveal">' +
        '<span class="legacy-box"><i class="dot o14"></i>' + esc(t(A.legacy)) + '</span>' +
        '<span class="legacy-flow">' + icon('arrow', 16) + esc(t(A.legacyFlow)) + icon('arrow', 16) + '</span>' +
        '<span class="legacy-box"><i class="dot o18"></i>Odoo 18</span>' +
      '</div>';
  }

  /* ---------- featured ---------- */
  function ticks(arr) {
    return '<ul class="ticks">' + list(arr).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  }

  /* การ์ดงาน 1 ชิ้น: กว้างเต็มแถวเสมอ อ่านจากบนลงล่าง (หัว → โจทย์/ผลลัพธ์ → ขั้นตอน → ภาพ → ปุ่มขยาย) */
  function featureCard(f, tone) {
    var details = list(f.details);
    var flow = list(f.flow);
    var more = '<details class="more"><summary>' + icon('chevron', 16) + esc(u('moreLabel')) + '</summary><div class="more-body">' +
        '<h5 class="more-h">' + esc(u('solution')) + '</h5>' + ticks(f.solution) +
        (details.length ? '<h5 class="more-h">' + esc(u('details')) + '</h5>' + ticks(f.details) : '') +
      '</div></details>';
    return '<article class="feature card reveal tone-' + attr(tone || TONES[f.id] || 'indigo') + '" id="f-' + attr(f.id) + '">' +
      '<div class="feature-head">' +
        '<span class="feature-icon">' + icon(f.icon, 24) + '</span>' +
        '<div><p class="kicker">' + esc(t(f.kicker)) + '</p><h4 class="feature-title">' + esc(t(f.title)) + '</h4></div>' +
        (f.metric ? '<div class="feature-metric"><b>' + esc(f.metric.value) + '</b><span>' + esc(t(f.metric.label)) + '</span></div>' : '') +
      '</div>' +
      '<ul class="tags">' + (f.tags || []).map(versionTag).join('') + '</ul>' +
      '<div class="psr">' +
        '<div class="problem"><h5>' + esc(u('problem')) + '</h5><p>' + esc(t(f.problem)) + '</p></div>' +
        '<div class="result"><h5>' + icon('check', 15) + esc(u('result')) + '</h5>' + ticks(f.result) + '</div>' +
      '</div>' +
      (flow.length
        ? '<div class="flow-wrap"><h5>' + esc(t(f.flowTitle)) + '</h5><ol class="flow">' + flow.map(function (s, i) {
            /* ตัดบรรทัดเฉพาะที่ช่องว่าง ไม่ให้คำไทยขาดกลางคำ เช่น ผู้|อนุมัติ */
            var words = String(s).split(' ').map(function (w) { return '<span class="nw">' + esc(w) + '</span>'; }).join(' ');
            return '<li><b>' + (i + 1) + '</b><span>' + words + '</span></li>';
          }).join('') + '</ol></div>'
        : '') +
      (f.shots && f.shots.length ? '<div class="feature-shots">' + gallery('f-' + f.id, f.shots, 'browser') + '</div>' : '') +
      more +
    '</article>';
  }

  /* แอปมือถือใช้การ์ดหน้าตาเดียวกับงานอื่น อยู่ในหมวดของระบบที่แอปต่ออยู่ */
  function appCard(a, tone) {
    var meta = (a.meta || []).map(function (m) { return '<li>' + esc(t(m)) + '</li>'; }).join('');
    var link = a.link ? '<a class="ext" href="' + attr(a.link.href) + '" target="_blank" rel="noopener">' + esc(a.link.label) + icon('external', 15) + '</a>' : '';
    var note = t(a.note) ? '<p class="note">' + icon('info', 15) + '<span>' + esc(t(a.note)) + '</span></p>' : '';
    return '<article class="feature app-card card reveal tone-' + attr(tone || 'indigo') + '" id="app-' + attr(a.id) + '">' +
      '<div class="feature-head">' +
        '<span class="feature-icon">' + icon('phone_app', 24) + '</span>' +
        '<div><p class="kicker">' + esc(u('appKicker')) + '</p><h4 class="feature-title">' + esc(t(a.name)) + '</h4></div>' +
      '</div>' +
      '<ul class="tags">' + meta + '</ul>' +
      '<div class="psr">' +
        '<div class="problem"><h5>' + esc(u('appDesc')) + '</h5><p>' + esc(t(a.desc)) + '</p>' + link + note + '</div>' +
        '<div class="result"><h5>' + icon('check', 15) + esc(u('appFeatures')) + '</h5>' + ticks(a.features) + '</div>' +
      '</div>' +
      '<div class="feature-shots">' + gallery(a.id, a.shots, 'phone') + '</div>' +
    '</article>';
  }

  function renderFeatured() {
    var byId = {}, apps = {};
    (P.featured || []).forEach(function (f) { byId[f.id] = f; });
    (P.apps || []).forEach(function (a) { apps[a.id] = a; });
    var groups = P.groups || [];

    var nav = '<nav class="group-nav" aria-label="' + attr(u('groupNav')) + '"><div class="group-nav-inner">' +
      groups.map(function (g, i) {
        return '<a href="#' + attr(g.id) + '" data-group="' + attr(g.id) + '" class="tone-' + attr(g.tone) + '">' +
          '<span class="gn-no">' + (i + 1) + '</span>' + esc(t(g.short || g.title)) + '</a>';
      }).join('') +
    '</div></nav>';

    var body = groups.map(function (g, gi) {
      var cards = (g.items || []).map(function (key) {
        if (key.indexOf('app:') === 0) {
          var a = apps[key.slice(4)];
          return a ? appCard(a, g.tone) : '';
        }
        var f = byId[key];
        return f ? featureCard(f, g.tone) : '';
      }).filter(Boolean);
      return '<section class="work-group tone-' + attr(g.tone) + '" id="' + attr(g.id) + '" aria-labelledby="' + attr(g.id) + '-h">' +
        '<header class="group-head reveal">' +
          '<span class="group-icon">' + icon(g.icon, 24) + '</span>' +
          '<div class="group-text">' +
            '<p class="group-no">' + esc(u('groupLabel')) + ' ' + (gi + 1) + ' / ' + groups.length + '</p>' +
            '<h3 id="' + attr(g.id) + '-h">' + esc(t(g.title)) + '</h3>' +
            (t(g.desc) ? '<p class="group-desc">' + esc(t(g.desc)) + '</p>' : '') +
          '</div>' +
          '<span class="group-count">' + cards.length + ' ' + esc(u('items')) + '</span>' +
        '</header>' +
        '<div class="group-items">' + cards.join('') + '</div>' +
      '</section>';
    }).join('');

    $('featuredInner').innerHTML = heading('featured') + nav + body;
  }

  /* ---------- galleries (apps + projects) ---------- */
  var GALLERIES = {};

  function gallery(id, shots, kind) {
    GALLERIES[id] = (shots || []).map(function (s) { return { src: t(s.src), cap: t(s.cap) }; });
    var isPhone = kind !== 'browser';
    var items = (shots || []).map(function (s, i) {
      var cap = t(s.cap);
      var src = t(s.src);
      var ar = Number(s.ar) || 1.6;
      var frame = isPhone
        ? '<div class="frame"><img src="' + attr(src) + '" alt="' + attr(cap) + '" loading="lazy" width="720" height="1605"></div>'
        : '<div class="frame"><div class="bar"><i></i><i></i><i></i>' + (s.title ? '<span>' + esc(s.title) + '</span>' : '') +
            (s.v ? '<em class="ver"><i class="dot o' + attr(s.v) + '"></i>Odoo ' + esc(s.v) + '</em>' : '') + '</div>' +
          '<img src="' + attr(src) + '" alt="' + attr(cap) + '" loading="lazy" width="' + Math.round(900 * ar) + '" height="900"></div>';
      return '<figure class="shot ' + (isPhone ? 'phone' : 'browser') + '"' + (isPhone ? '' : ' style="--ar:' + ar + '"') + '>' +
        '<button type="button" class="shot-btn" data-lb="' + attr(id) + '" data-i="' + i + '" aria-label="' + attr(u('enlarge') + ': ' + cap) + '">' + frame + '</button>' +
        '<figcaption>' + esc(cap) + '</figcaption></figure>';
    }).join('');
    var n = (shots || []).length;
    /* ภาพเดียวไม่ต้องมีแถบนับและปุ่มเลื่อน และแสดงภาพใหญ่ขึ้น */
    return '<div class="gallery-wrap' + (n === 1 ? ' single' : '') + '">' +
      (n > 1
        ? '<div class="gallery-bar"><span class="count">' + n + ' ' + esc(u('screens')) + '</span>' +
            '<span class="arrows">' +
              '<button type="button" class="icon-btn" data-scroll="' + attr(id) + '" data-dir="-1" aria-label="' + attr(u('prev')) + '">' + icon('left', 18) + '</button>' +
              '<button type="button" class="icon-btn" data-scroll="' + attr(id) + '" data-dir="1" aria-label="' + attr(u('next')) + '">' + icon('right', 18) + '</button>' +
            '</span></div>'
        : '') +
      '<div class="gallery" id="g-' + attr(id) + '">' + items + '</div>' +
      '</div>';
  }

  function infoBlock(x) {
    var meta = (x.meta || []).map(function (m) { return '<li>' + esc(t(m)) + '</li>'; }).join('');
    var feats = list(x.features);
    var link = x.link ? '<a class="ext" href="' + attr(x.link.href) + '" target="_blank" rel="noopener">' + esc(x.link.label) + icon('external', 15) + '</a>' : '';
    var note = t(x.note) ? '<p class="note">' + icon('info', 15) + '<span>' + esc(t(x.note)) + '</span></p>' : '';
    return '<div class="block-info">' +
      '<div><h3>' + esc(t(x.name)) + '</h3><ul class="meta-list">' + meta + '</ul><p class="desc">' + esc(t(x.desc)) + '</p>' + link + note + '</div>' +
      (feats.length ? '<div class="feat-box">' + ticks(x.features) + '</div>' : '<div></div>') +
      '</div>';
  }

  function renderProjects() {
    var withShots = (P.projects || []).filter(function (p) { return p.shots && p.shots.length; });
    var without = (P.projects || []).filter(function (p) { return !(p.shots && p.shots.length); });
    var big = withShots.map(function (p) {
      return '<div class="block reveal" id="proj-' + attr(p.id) + '">' + infoBlock(p) + gallery(p.id, p.shots, p.frame || 'browser') + '</div>';
    }).join('');
    var small = without.length ? '<div class="mini-grid">' + without.map(function (p, i) {
      var meta = (p.meta || []).map(function (m) { return '<li>' + esc(t(m)) + '</li>'; }).join('');
      var tone = 'tone-' + ['emerald', 'amber', 'pink', 'sky'][i % 4];
      return '<article class="mini card reveal ' + tone + '" id="proj-' + attr(p.id) + '"><span class="mini-icon">' + icon(['database', 'cpu', 'code', 'globe'][i % 4], 20) + '</span>' +
        '<h3>' + esc(t(p.name)) + '</h3><ul class="meta-list">' + meta + '</ul><p>' + esc(t(p.desc)) + '</p></article>';
    }).join('') + '</div>' : '';
    $('projectsInner').innerHTML = heading('projects') + big + small;
  }

  /* ---------- activity chart + timeline ---------- */
  function roundTop(x, y, w, h, r) {
    r = Math.max(0, Math.min(r, h, w / 2));
    return 'M' + x + ',' + (y + h) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y +
      'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + h) + 'Z';
  }

  function chartSVG() {
    var A = P.activity || {};
    var months = list(A.months), o14 = A.o14 || [], o18 = A.o18 || [];
    var W = 720, H = 290, m = { l: 40, r: 10, t: 24, b: 30 };
    var pw = W - m.l - m.r, ph = H - m.t - m.b;
    var totals = months.map(function (_, i) { return (o14[i] || 0) + (o18[i] || 0); });
    var top = Math.max(100, Math.ceil(Math.max.apply(null, totals) / 100) * 100);
    function y(v) { return m.t + ph - (v / top) * ph; }
    var band = pw / months.length, bw = Math.min(42, band * 0.56);
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + attr(u('chartTitle')) + '">';
    for (var g = 0; g <= top; g += 100) {
      s += '<line class="grid" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + y(g) + '" y2="' + y(g) + '"/>';
      s += '<text class="axis" x="' + (m.l - 8) + '" y="' + (y(g) + 4) + '" text-anchor="end">' + g + '</text>';
    }
    var base = y(0);
    months.forEach(function (mo, i) {
      var cx = m.l + band * i + band / 2, x = cx - bw / 2;
      var a = o14[i] || 0, b = o18[i] || 0;
      var h14 = (a / top) * ph, h18 = (b / top) * ph;
      if (a > 0) {
        s += b > 0
          ? '<rect class="s14" x="' + x + '" y="' + (base - h14) + '" width="' + bw + '" height="' + h14 + '"/>'
          : '<path class="s14" d="' + roundTop(x, base - h14, bw, h14, 4) + '"/>';
      }
      if (b > 0) {
        var gap = (a > 0 && h18 > 4) ? 2 : 0;
        var hh = Math.max(h18 - gap, 1.5);
        s += '<path class="s18" d="' + roundTop(x, base - h14 - gap - hh, bw, hh, 4) + '"/>';
      }
      s += '<text class="total" x="' + cx + '" y="' + (base - h14 - h18 - 7) + '" text-anchor="middle">' + totals[i] + '</text>';
      s += '<text class="axis" x="' + cx + '" y="' + (H - 9) + '" text-anchor="middle">' + esc(mo) + '</text>';
      s += '<rect class="hit" data-bar="' + i + '" tabindex="0" x="' + (m.l + band * i) + '" y="' + m.t + '" width="' + band + '" height="' + ph + '" rx="6">' +
        '<title>' + esc(mo + ': ' + totals[i]) + '</title></rect>';
    });
    s += '</svg>';
    return s;
  }

  function renderActivity() {
    var A = P.activity || {};
    var months = list(A.months), o14 = A.o14 || [], o18 = A.o18 || [];
    var sum14 = 0, sum18 = 0;
    var rows = months.map(function (mo, i) {
      sum14 += o14[i] || 0; sum18 += o18[i] || 0;
      return '<tr><td>' + esc(mo) + '</td><td>' + fmt(o14[i] || 0) + '</td><td>' + fmt(o18[i] || 0) + '</td><td>' + fmt((o14[i] || 0) + (o18[i] || 0)) + '</td></tr>';
    }).join('');
    var table = '<details class="table-toggle"><summary>' + esc(u('showTable')) + '</summary>' +
      '<table class="data-table"><thead><tr><th>' + esc(u('month')) + '</th><th>Odoo 14</th><th>Odoo 18</th><th>' + esc(u('total')) + '</th></tr></thead>' +
      '<tbody>' + rows + '</tbody><tfoot><tr><td>' + esc(u('total')) + '</td><td>' + fmt(sum14) + '</td><td>' + fmt(sum18) + '</td><td>' + fmt(sum14 + sum18) + '</td></tr></tfoot></table></details>';

    var timeline = '<ol class="timeline">' + (P.timeline || []).map(function (e) {
      return '<li><span class="when">' + esc(t(e.when)) + '</span><span class="what">' + esc(t(e.text)) + '</span></li>';
    }).join('') + '</ol>';

    $('activityInner').innerHTML = heading('activity') +
      '<div class="activity-grid">' +
        '<div class="chart-card card reveal">' +
          '<div class="chart-top"><h3>' + esc(u('chartTitle')) + '</h3>' +
            '<div class="legend"><span><i style="background:var(--o14)"></i>Odoo 14</span><span><i style="background:var(--o18)"></i>Odoo 18</span></div>' +
          '</div>' +
          '<div class="chart" id="chart">' + chartSVG() + '<div class="tooltip" id="chartTip" hidden></div></div>' +
          '<p class="chart-note">' + esc(t(A.note)) + '</p>' +
          table +
        '</div>' +
        '<div class="timeline-card card reveal"><h3>' + esc(u('milestones')) + '</h3>' + timeline + '</div>' +
      '</div>';
  }

  function showTip(i, target) {
    var A = P.activity || {};
    var months = list(A.months);
    var a = (A.o14 || [])[i] || 0, b = (A.o18 || [])[i] || 0;
    var tip = $('chartTip');
    var chart = $('chart');
    if (!tip || !chart) return;
    tip.innerHTML = '<b>' + esc(months[i]) + '</b>' +
      '<span class="row"><i style="background:var(--o14)"></i>Odoo 14: ' + fmt(a) + '</span>' +
      '<span class="row"><i style="background:var(--o18)"></i>Odoo 18: ' + fmt(b) + '</span>' +
      '<span class="row">' + esc(u('total')) + ': <b style="display:inline;margin:0">' + fmt(a + b) + '</b></span>';
    tip.hidden = false;
    var cr = chart.getBoundingClientRect();
    var r = target.getBoundingClientRect();
    var left = r.left - cr.left + r.width / 2;
    left = Math.max(70, Math.min(cr.width - 70, left));
    tip.style.left = left + 'px';
    tip.style.top = Math.max(60, r.top - cr.top + 40) + 'px';
  }
  function hideTip() { var tip = $('chartTip'); if (tip) tip.hidden = true; }

  /* ---------- module catalog ---------- */
  function catLabel(c) { return t((P.categories || {})[c]) || c; }

  function filtered() {
    var q = state.q.trim().toLowerCase();
    var rows = MODS.filter(function (r) {
      if (state.ver !== 'all' && r.v !== state.ver) return false;
      if (state.cat !== 'all' && r.c !== state.cat) return false;
      if (q && (r.t + ' ' + r.s + ' ' + catLabel(r.c)).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    rows.sort(function (a, b) {
      if (state.sort === 'name') return a.t.localeCompare(b.t, 'th');
      return (b.d || '').localeCompare(a.d || '') || a.t.localeCompare(b.t, 'th');
    });
    return rows;
  }

  function renderModules() {
    var counts = { all: MODS.length, '18': 0, '14': 0 };
    MODS.forEach(function (r) { counts[r.v] = (counts[r.v] || 0) + 1; });
    var vers = [['all', u('all')], ['18', 'Odoo 18'], ['14', 'Odoo 14']];
    var seg = '<div class="seg" role="group" aria-label="Odoo">' + vers.map(function (v) {
      var dot = v[0] === '18' ? '<i class="dot o18"></i>' : v[0] === '14' ? '<i class="dot o14"></i>' : '';
      return '<button type="button" data-ver="' + v[0] + '" aria-pressed="' + (state.ver === v[0]) + '">' + dot + esc(v[1]) + ' <span style="opacity:.7">' + fmt(counts[v[0]] || 0) + '</span></button>';
    }).join('') + '</div>';
    var sort = '<select class="select" id="catSort" aria-label="' + attr(u('sortBy')) + '">' +
        [['recent', u('sortRecent')], ['name', u('sortName')]].map(function (o) {
          return '<option value="' + o[0] + '"' + (state.sort === o[0] ? ' selected' : '') + '>' + esc(u('sortBy') + ': ' + o[1]) + '</option>';
        }).join('') + '</select>';
    $('modulesInner').innerHTML = heading('modules') +
      '<div class="catalog-controls reveal">' +
        '<div class="ctrl-row">' +
          '<label class="search">' + icon('search', 17) + '<input id="catQ" type="search" autocomplete="off" placeholder="' + attr(u('search')) + '" value="' + attr(state.q) + '"></label>' +
          seg + sort +
        '</div>' +
        '<div class="cat-chips" id="catChips"></div>' +
        '<p class="result-count" id="catCount" aria-live="polite"></p>' +
      '</div>' +
      '<ul class="mod-list reveal" id="modList"></ul>' +
      '<div class="more-wrap" id="catMoreWrap"></div>';
    renderCatChips();
    renderModList();
  }

  function renderCatChips() {
    var base = MODS.filter(function (r) { return state.ver === 'all' || r.v === state.ver; });
    var counts = {};
    base.forEach(function (r) { counts[r.c] = (counts[r.c] || 0) + 1; });
    var order = Object.keys(P.categories || {});
    var chips = '<button type="button" data-cat="all" aria-pressed="' + (state.cat === 'all') + '">' + esc(u('allCats')) + '<span>' + fmt(base.length) + '</span></button>' +
      order.filter(function (c) { return counts[c]; }).map(function (c) {
        return '<button type="button" data-cat="' + c + '" aria-pressed="' + (state.cat === c) + '">' + esc(catLabel(c)) + '<span>' + fmt(counts[c]) + '</span></button>';
      }).join('');
    $('catChips').innerHTML = chips;
  }

  function renderModList() {
    var rows = filtered();
    var shown = rows.slice(0, state.limit);
    $('catCount').textContent = u('showing').replace('{n}', fmt(shown.length)).replace('{t}', fmt(rows.length));
    if (!rows.length) {
      $('modList').innerHTML = '<li class="empty">' + esc(u('none')) + '</li>';
    } else {
      $('modList').innerHTML = shown.map(function (r) {
        var ver = '<span class="ver"><i class="dot o' + r.v + '"></i>Odoo ' + r.v + '</span>';
        var ported = r.p ? '<span class="soft">' + esc(u('ported')) + '</span>' : '';
        return '<li class="mod">' +
          '<div><p class="mod-title">' + esc(r.t) + '</p>' +
            (r.s ? '<p class="mod-desc">' + esc(r.s) + '</p>' : '') + '</div>' +
          '<div class="mod-meta">' + ver + ported + '<span class="soft">' + esc(catLabel(r.c)) + '</span></div>' +
        '</li>';
      }).join('');
    }
    $('catMoreWrap').innerHTML = rows.length > shown.length
      ? '<button type="button" class="btn" data-action="more">' + esc(u('more')) + ' (' + fmt(rows.length - shown.length) + ')</button>'
      : '';
  }

  /* ---------- how I work ---------- */
  function renderApproach() {
    var tones = ['indigo', 'cyan', 'emerald', 'amber', 'purple'];
    $('approachInner').innerHTML = heading('approach') + '<ol class="approach-grid">' + (P.approach || []).map(function (a, i) {
      return '<li class="approach card reveal tone-' + tones[i % tones.length] + '">' +
        '<div class="approach-top"><span class="approach-icon">' + icon(a.icon, 20) + '</span><span class="approach-no">' + pad2(i + 1) + '</span></div>' +
        '<h3>' + esc(t(a.t)) + '</h3><p>' + esc(t(a.d)) + '</p></li>';
    }).join('') + '</ol>';
  }

  /* ---------- skills / contact / footer ---------- */
  function renderSkills() {
    $('skillsInner').innerHTML = heading('skills') + '<div class="skill-grid">' + (P.skills || []).map(function (g, i) {
      var tone = 'tone-' + SKILL_TONES[i % SKILL_TONES.length];
      return '<div class="skill card reveal ' + tone + '"><div class="skill-head"><span class="skill-icon">' + icon(SKILL_ICONS[i % SKILL_ICONS.length], 20) + '</span>' +
        '<h3>' + esc(t(g.group)) + '</h3></div><ul class="pills">' +
        (g.items || []).map(function (it) { return '<li>' + esc(t(it)) + '</li>'; }).join('') + '</ul></div>';
    }).join('') + '</div>';
  }

  function renderContact() {
    var pf = P.profile || {};
    var items = contactItems(pf);
    var h = u('contact');
    /* ไม่มีช่องทางติดต่อ = ไม่แสดงปุ่ม (ไม่ให้ข้อความสำหรับคนแก้ไฟล์หลุดขึ้นเว็บจริง) */
    var links = items.length
      ? '<div class="contact-links">' + items.map(function (c) { return chipLink(c, 'btn light'); }).join('') + '</div>'
      : '';
    var photo = smallPhoto(pf) ? '<img class="contact-photo" src="' + attr(smallPhoto(pf)) + '" alt="' + attr(t(pf.name)) + '">' : '';
    $('contactInner').innerHTML =
      '<div class="contact-card reveal">' +
        '<div class="contact-main">' + photo +
          '<div><p class="eyebrow light"><span class="num">' + pad2(SECTION_NO.contact) + '</span>' + esc(h.eyebrow) + '</p>' +
          '<h2>' + esc(h.h) + '</h2><p>' + esc(h.p) + '</p>' +
          '<p class="contact-name">' + esc(t(pf.name)) + ' · ' + esc(t(pf.role)) + '</p></div>' +
        '</div>' + links +
      '</div>';
  }

  function renderFooter() {
    var pf = P.profile || {};
    var year = state.lang === 'th' ? '2569' : '2026';
    $('footerInner').innerHTML = '<span>' + esc(u('footer')) + '</span><span>© ' + year + ' ' + esc(t(pf.name)) + '</span>';
  }

  /* ---------- lightbox ---------- */
  var lb = { id: null, i: 0, last: null };
  function openLB(id, i, opener) {
    var items = GALLERIES[id];
    if (!items || !items.length) return;
    lb.id = id; lb.i = i; lb.last = opener || null;
    $('lightbox').hidden = false;
    document.body.style.overflow = 'hidden';
    showLB();
    $('lbClose').focus();
  }
  function showLB() {
    var items = GALLERIES[lb.id];
    var it = items[lb.i];
    $('lbImg').src = it.src;
    $('lbImg').alt = it.cap;
    $('lbCap').innerHTML = esc(it.cap) + '<small>' + (lb.i + 1) + ' / ' + items.length + '</small>';
    var single = items.length < 2;
    $('lbPrev').style.visibility = single ? 'hidden' : 'visible';
    $('lbNext').style.visibility = single ? 'hidden' : 'visible';
  }
  function stepLB(d) {
    var items = GALLERIES[lb.id];
    if (!items) return;
    lb.i = (lb.i + d + items.length) % items.length;
    showLB();
  }
  function closeLB() {
    $('lightbox').hidden = true;
    document.body.style.overflow = '';
    if (lb.last && lb.last.focus) lb.last.focus();
  }
  function renderLBLabels() {
    $('lbClose').innerHTML = icon('x', 20); $('lbClose').setAttribute('aria-label', u('close'));
    $('lbPrev').innerHTML = icon('left', 22); $('lbPrev').setAttribute('aria-label', u('prev'));
    $('lbNext').innerHTML = icon('right', 22); $('lbNext').setAttribute('aria-label', u('next'));
    $('lightbox').setAttribute('aria-label', u('enlarge'));
  }

  /* ---------- ค่อย ๆ แสดงตอนเลื่อนถึง ---------- */
  var revealIO = null;
  function setupReveal() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('rv');
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    }
    Array.prototype.forEach.call(document.querySelectorAll('.reveal:not(.in)'), function (el) { revealIO.observe(el); });
  }

  /* ---------- render all ---------- */
  function renderAll() {
    var pf = P.profile || {};
    document.documentElement.lang = state.lang;
    document.title = t(pf.name) + ' · ' + u('titleSuffix');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t(pf.summary));
    renderTopbar();
    renderHero();
    renderOverview();
    renderFeatured();
    renderProjects();
    renderApproach();
    renderActivity();
    renderModules();
    renderSkills();
    renderContact();
    renderFooter();
    renderLBLabels();
    setupReveal();
  }

  function setLang(l) {
    if (l !== 'th' && l !== 'en') return;
    if (l === state.lang) return;
    state.lang = l;
    store.set('pf-lang', l);
    try {
      var url = new URL(window.location.href);
      if (url.searchParams.has('lang')) { url.searchParams.set('lang', l); history.replaceState(null, '', url.toString()); }
    } catch (err) { /* file:// บางเบราว์เซอร์ไม่ให้แก้ URL */ }
    var y = window.scrollY;
    renderAll();
    watchGroups();
    /* หลังสลับภาษา ไม่ต้องเล่นแอนิเมชันซ้ำ */
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { el.classList.add('in'); });
    window.scrollTo(0, y);
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-lang],[data-lb],[data-scroll],[data-ver],[data-cat],[data-action],#themeBtn,#lbClose,#lbPrev,#lbNext') : null;
    if (!el) {
      if (e.target === $('lightbox')) closeLB();
      return;
    }
    if (el.id === 'themeBtn') {
      var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      store.set('pf-theme', next);
      renderThemeBtn();
      return;
    }
    if (el.id === 'lbClose') { closeLB(); return; }
    if (el.id === 'lbPrev') { stepLB(-1); return; }
    if (el.id === 'lbNext') { stepLB(1); return; }
    if (el.hasAttribute('data-lang')) { setLang(el.getAttribute('data-lang')); return; }
    if (el.hasAttribute('data-lb')) { openLB(el.getAttribute('data-lb'), +el.getAttribute('data-i'), el); return; }
    if (el.hasAttribute('data-scroll')) {
      var g = $('g-' + el.getAttribute('data-scroll'));
      if (g) g.scrollBy({ left: (+el.getAttribute('data-dir')) * Math.max(240, g.clientWidth * 0.8), behavior: 'smooth' });
      return;
    }
    if (el.hasAttribute('data-ver')) {
      state.ver = el.getAttribute('data-ver'); state.cat = 'all'; state.limit = 12;
      Array.prototype.forEach.call(document.querySelectorAll('[data-ver]'), function (b) { b.setAttribute('aria-pressed', String(b === el)); });
      renderCatChips(); renderModList();
      return;
    }
    if (el.hasAttribute('data-cat')) {
      state.cat = el.getAttribute('data-cat'); state.limit = 12;
      renderCatChips(); renderModList();
      return;
    }
    var action = el.getAttribute('data-action');
    if (action === 'more') { state.limit += 48; renderModList(); return; }
    if (action === 'print') { window.print(); }
  });

  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'catQ') { state.q = e.target.value; state.limit = 12; renderModList(); }
  });
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'catSort') { state.sort = e.target.value; renderModList(); }
  });

  document.addEventListener('keydown', function (e) {
    if (!$('lightbox').hidden) {
      if (e.key === 'Escape') closeLB();
      else if (e.key === 'ArrowLeft') stepLB(-1);
      else if (e.key === 'ArrowRight') stepLB(1);
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target && e.target.getAttribute && e.target.getAttribute('data-bar') != null) {
      e.preventDefault();
      showTip(+e.target.getAttribute('data-bar'), e.target);
    }
  });

  document.addEventListener('mouseover', function (e) {
    var bar = e.target && e.target.getAttribute ? e.target.getAttribute('data-bar') : null;
    if (bar != null) showTip(+bar, e.target);
  });
  document.addEventListener('mouseout', function (e) {
    if (e.target && e.target.getAttribute && e.target.getAttribute('data-bar') != null) hideTip();
  });
  document.addEventListener('focusin', function (e) {
    var bar = e.target && e.target.getAttribute ? e.target.getAttribute('data-bar') : null;
    if (bar != null) showTip(+bar, e.target); else hideTip();
  });

  /* เปิดรายละเอียดทุกกล่องและแสดงทุกส่วนก่อนพิมพ์/บันทึก PDF แล้วคืนค่า */
  var openedForPrint = [];
  var themeBeforePrint = null;
  window.addEventListener('beforeprint', function () {
    openedForPrint = [];
    themeBeforePrint = document.documentElement.getAttribute('data-theme');
    document.documentElement.setAttribute('data-theme', 'light');
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { el.classList.add('in'); });
    Array.prototype.forEach.call(document.querySelectorAll('details.more:not([open])'), function (d) { d.open = true; openedForPrint.push(d); });
  });
  window.addEventListener('afterprint', function () {
    if (themeBeforePrint) document.documentElement.setAttribute('data-theme', themeBeforePrint);
    else document.documentElement.removeAttribute('data-theme');
    openedForPrint.forEach(function (d) { d.open = false; });
    openedForPrint = [];
  });

  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onChange = function () { renderThemeBtn(); };
    if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
  }

  /* ไฮไลต์เมนูตามส่วนที่กำลังอ่าน + เงาแถบบนเมื่อเลื่อน */
  function watchSections() {
    var bar = document.querySelector('.topbar');
    var onScroll = function () { if (bar) bar.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (!('IntersectionObserver' in window)) return;
    var current = null;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) current = en.target.id; });
      Array.prototype.forEach.call(document.querySelectorAll('#nav a'), function (a) {
        a.setAttribute('aria-current', a.getAttribute('data-nav') === current ? 'true' : 'false');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    SECTIONS.forEach(function (id) { var s = $(id); if (s) io.observe(s); });
    watchGroups();
  }

  /* ไฮไลต์หมวดในแถบเลือกหมวด ตามหมวดที่กำลังอ่าน (วาดใหม่ตอนสลับภาษา จึงผูกใหม่ทุกครั้ง) */
  var groupIO = null;
  function watchGroups() {
    if (!('IntersectionObserver' in window)) return;
    if (groupIO) groupIO.disconnect();
    groupIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        Array.prototype.forEach.call(document.querySelectorAll('.group-nav a'), function (a) {
          var on = a.getAttribute('data-group') === id;
          a.setAttribute('aria-current', on ? 'true' : 'false');
          if (on && a.scrollIntoView && a.parentNode.scrollWidth > a.parentNode.clientWidth) {
            var p = a.parentNode;
            p.scrollTo({ left: a.offsetLeft - p.clientWidth / 2 + a.clientWidth / 2, behavior: 'smooth' });
          }
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Array.prototype.forEach.call(document.querySelectorAll('.work-group'), function (g) { groupIO.observe(g); });
  }

  renderAll();
  watchSections();
})();
