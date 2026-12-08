/* =====================================================================
   เนื้อหาเว็บผลงาน (ไทย / English) — แก้ไฟล์นี้ไฟล์เดียว แล้วกด F5
   ---------------------------------------------------------------------
   - ข้อความสองภาษาเขียนแบบ { th: "...", en: "..." }
     ข้อความที่ใช้เหมือนกันทั้งสองภาษา ใส่เป็นข้อความธรรมดาได้เลย
   - profile: ใส่ชื่อ รูป ช่องทางติดต่อ (ช่องไหนเว้นว่างจะไม่แสดง)
   - รูปโปรไฟล์: วางไฟล์ไว้ที่  แล้วใส่ชื่อไฟล์ใน photo
     เช่น photo: "profile.jpg"
   - ตัวเลขทุกตัวนับจากโค้ดใน Git และระบบจริง ณ 8 ธ.ค. 2569
   ===================================================================== */

window.PORTFOLIO = {
  profile: {
    name: { th: "ปัญญาวุฒิ จินดา", en: "Panyawut Jinda" },
    role: "Odoo Developer · ERP & Mobile",
    photo: "profile.jpg",                      // รูปแนวตั้ง 3:4
    photoSquare: "profile-sq.jpg",             // รูปสี่เหลี่ยมจัตุรัส ใช้ในวงกลมเล็ก
    techs: ["Odoo 14 / 18", "Python", "PostgreSQL", "OWL / JavaScript", "Flutter", "AI"],
    workplace: {
      th: "กลุ่มบริษัท NPD — 5 บริษัทในเครือ (เช่าอุปกรณ์ก่อสร้าง · ขายสินค้า · ขนส่ง)",
      en: "NPD Group — 5 companies (construction equipment rental · trading · logistics)"
    },
    period: { th: "ผลงานช่วง ม.ค. – ธ.ค. 2569", en: "Work from Jan – Dec 2026" },
    location: "",
    email: "",
    phone: "",
    line: "",
    github: "",
    linkedin: "",
    summary: {
      th: "นักพัฒนา Odoo ที่ดูแลระบบ ERP ของกลุ่มบริษัท 5 บริษัท ครบตั้งแต่บัญชีและภาษีไทย งานเช่า งานขนส่ง ไปจนถึง HR และเงินเดือน " +
          "กำลังย้ายทั้งระบบจาก Odoo 14 ขึ้น Odoo 18 และพัฒนาแอปมือถือ Flutter สำหรับพนักงานและคนขับที่ต่อกับ Odoo โดยตรง",
      en: "Odoo developer running the ERP of a five-company group end to end — Thai accounting and tax, equipment rental, logistics, HR and payroll. " +
          "Currently migrating the whole system from Odoo 14 to Odoo 18 and building Flutter apps for employees and drivers that talk to Odoo directly."
    }
  },

  stats: [
    { value: "1,010", label: { th: "commit ใน Git", en: "Git commits" }, note: { th: "พ.ค.–ธ.ค. 2569 · Odoo 14 และ 18", en: "May–Dec 2026 · Odoo 14 and 18" } },
    { value: "164", label: { th: "โมดูลบน Odoo 18", en: "modules on Odoo 18" }, note: { th: "พอร์ตจาก 14 จำนวน 154 · เขียนใหม่ 10", en: "154 ported from 14 · 10 new" } },
    { value: "60", label: { th: "โมดูลใหม่บน Odoo 14", en: "new modules on Odoo 14" }, note: { th: "สร้างเอง พ.ค.–ธ.ค. 2569", en: "created May–Dec 2026" } },
    { value: "2", label: { th: "แอปมือถือ Flutter", en: "Flutter mobile apps" }, note: { th: "แอป HR และแอปคนขับ ต่อ Odoo ตรง", en: "HR app and driver app, wired to Odoo" } },
    { value: "39", label: { th: "รายงาน Jasper", en: "Jasper reports" }, note: { th: "บน Odoo 18 · ใช้ QWeb บน Odoo 14", en: "on Odoo 18 · QWeb on Odoo 14" } }
  ],

  architecture: {
    users: [
      { t: { th: "แอป HR", en: "HR app" }, s: { th: "Flutter · พนักงานทุกบริษัท", en: "Flutter · staff of all companies" } },
      { t: { th: "แอปคนขับ", en: "Driver app" }, s: { th: "Flutter · ติดตามงานส่งด้วย GPS", en: "Flutter · GPS delivery tracking" } },
      { t: { th: "พนักงานออฟฟิศและสาขา", en: "Office & branch staff" }, s: { th: "เว็บ Odoo + แชท AI-IT", en: "Odoo web + AI-IT chat" } },
      { t: { th: "ผู้บริหาร", en: "Management" }, s: { th: "ถามข้อมูลผ่าน Claude / n8n", en: "Ask questions via Claude / n8n" } }
    ],
    linksIn: ["REST API", "JSON-RPC", "MCP"],
    core: {
      title: { th: "Odoo 18 · ฐานเดียว 5 บริษัท", en: "Odoo 18 · one database, 5 companies" },
      /* to = id ของหมวดผลงานที่กดแล้วเลื่อนไปหา */
      chips: [
        { th: "เช่า & ขาย", en: "Rental & sales", to: "g-sales" },
        { th: "ขนส่ง & คลัง", en: "Logistics & inventory", to: "g-logistics" },
        { th: "บัญชี & ภาษีไทย", en: "Accounting & Thai tax", to: "g-accounting" },
        { th: "HR & เงินเดือน", en: "HR & payroll", to: "g-hr" },
        { th: "รายงาน QWeb + Jasper", en: "QWeb + Jasper reports", to: "g-docs" },
        { th: "AI ตรวจเอกสาร", en: "AI document checks", to: "f-ai-docs" }
      ]
    },
    linksOut: ["HTTPS API", "SOAP", "Sheets API"],
    services: [
      { t: "AI", s: { th: "Gemini · DeepSeek · OCR ภาษาไทย", en: "Gemini · DeepSeek · Thai OCR" } },
      { t: { th: "กรมสรรพากร", en: "Revenue Department" }, s: { th: "ข้อมูลผู้เสียภาษี (SOAP)", en: "Taxpayer lookup (SOAP)" } },
      { t: "Google", s: { th: "Sheets (รายการเดินบัญชี) · Maps Routes", en: "Sheets (bank statements) · Maps Routes" } },
      { t: { th: "เครื่องพิมพ์สาขา", en: "Branch printers" }, s: { th: "Print Agent + Print Sender บน Windows", en: "Print Agent + Print Sender on Windows" } }
    ],
    legacy: { th: "Odoo 14 · 5 ฐานข้อมูล (ระบบเดิม)", en: "Odoo 14 · 5 databases (legacy)" },
    legacyFlow: { th: "ซิงก์ HR · ยกสินค้า ราคา สต็อก ใบเช่า", en: "HR sync · import products, prices, stock, rental orders" }
  },

  /* ---------------------------------------------------------------------
     หมวดผลงาน — หน้าเว็บเรียงงานตามลำดับนี้ หมวดละสีเดียว อ่านจากบนลงล่าง
     items: id ของงานใน featured หรือ "app:<id>" สำหรับแอปมือถือใน apps
     --------------------------------------------------------------------- */
  groups: [
    {
      id: "g-migration", icon: "refresh", tone: "indigo",
      title: { th: "ย้ายระบบ Odoo 14 → 18", en: "Odoo 14 → 18 migration" },
      short: { th: "ย้ายระบบ", en: "Migration" },
      desc: { th: "โครงการหลักที่ครอบทุกระบบด้านล่าง", en: "The umbrella project behind every system below" },
      items: ["migration"]
    },
    {
      id: "g-sales", icon: "package", tone: "rose",
      title: { th: "ขายและเช่า", en: "Sales & rental" },
      short: { th: "ขายและเช่า", en: "Sales & rental" },
      desc: { th: "ธุรกิจหลักของกลุ่ม คือเช่าอุปกรณ์ก่อสร้าง ตั้งแต่ใบเสนอราคาจนคืนเงินประกัน", en: "The group's core business — construction equipment rental, from quotation to deposit refund" },
      items: ["rental", "debt"]
    },
    {
      id: "g-logistics", icon: "truck", tone: "sky",
      title: { th: "ขนส่ง", en: "Logistics" },
      short: { th: "ขนส่ง", en: "Logistics" },
      desc: { th: "ส่งของและรับคืนอุปกรณ์เช่าทุกวัน: จองรถ ติดตาม GPS แอปคนขับ และตรวจค่าเที่ยว", en: "Daily deliveries and pick-ups: truck booking, GPS tracking, the driver app and trip pay checks" },
      items: ["transport", "fraud", "app:driver-app"]
    },
    {
      id: "g-accounting", icon: "file", tone: "amber",
      title: { th: "บัญชีและภาษี", en: "Accounting & tax" },
      short: { th: "บัญชีและภาษี", en: "Accounting & tax" },
      desc: { th: "กฎภาษีไทยที่ Odoo มาตรฐานไม่มี และให้ AI ช่วยตรวจเอกสารบัญชี", en: "Thai tax rules standard Odoo lacks, and AI checks on accounting documents" },
      items: ["tax", "ai-docs"]
    },
    {
      id: "g-hr", icon: "users", tone: "violet",
      title: { th: "บุคคลและเงินเดือน", en: "HR & payroll" },
      short: { th: "HR และเงินเดือน", en: "HR & payroll" },
      desc: { th: "ระบบ HR บน Odoo 18 และแอปมือถือที่พนักงานทุกบริษัทใช้", en: "HR on Odoo 18 and the mobile app every employee uses" },
      items: ["hr", "app:hr-app"]
    },
    {
      id: "g-docs", icon: "printer", tone: "emerald",
      title: { th: "เอกสารและการพิมพ์", en: "Documents & printing" },
      short: { th: "เอกสารและการพิมพ์", en: "Documents & printing" },
      desc: { th: "แบบฟอร์มที่ตรงกับกระดาษเดิมของบริษัท และสั่งพิมพ์ข้ามสาขา", en: "Templates that match the company's paper forms, and printing across branches" },
      items: ["reports", "print"]
    },
    {
      id: "g-platform", icon: "server", tone: "slate",
      title: { th: "AI เชื่อมระบบ และเซิร์ฟเวอร์", en: "AI, integrations & servers" },
      short: { th: "AI และระบบ", en: "AI & platform" },
      desc: { th: "ผู้ช่วย AI สำหรับพนักงาน การเชื่อมต่อรอบ Odoo และเซิร์ฟเวอร์ที่ทุกระบบทำงานอยู่", en: "An AI assistant for staff, integrations around Odoo, and the servers everything runs on" },
      items: ["ai-it", "integration", "devops"]
    }
  ],

  featured: [
    {
      id: "migration",
      wide: true,
      icon: "refresh",
      kicker: { th: "งานหลัก · ทั้งองค์กร", en: "Core project · company-wide" },
      title: { th: "ย้ายระบบ ERP 5 บริษัท จาก Odoo 14 ขึ้น Odoo 18", en: "Migrating a 5-company ERP from Odoo 14 to Odoo 18" },
      metric: { value: "164", label: { th: "โมดูลบน Odoo 18", en: "modules on Odoo 18" } },
      tags: ["Odoo 14", "Odoo 18", "Python", "XML-RPC", "PostgreSQL"],
      problem: {
        th: "ระบบเดิมแยกฐานข้อมูลตามบริษัท 5 ฐาน และมีช่องข้อมูลที่เพิ่มเองบนเอกสารหลักราว 640 ช่อง เครื่องมืออัปเกรดมาตรฐานยกให้ไม่ได้ ต้องย้ายโดยไม่หยุดงานขายและบัญชีที่ใช้อยู่ทุกวัน",
        en: "The old system ran one database per company (five in total) with about 640 custom fields on core documents. Standard upgrade tools could not carry them over, and sales and accounting could not stop for the move."
      },
      solution: {
        th: [
          "พอร์ตโมดูลที่ใช้งานจริงขึ้น Odoo 18 และปรับหน้าจอตามรูปแบบใหม่ของรุ่น 18",
          "รวม 5 บริษัทไว้ในฐานเดียว แยกด้วยบริษัทและสาขา เลขเอกสารไม่ข้ามเลขและแยกตามบริษัท",
          "ลงผังบัญชีรวม 5 บริษัท พร้อมตารางแปลงรหัสบัญชีเดิมเป็นรหัสใหม่",
          "เขียนเครื่องมือยกสินค้า รายการราคา สต็อก และใบเช่าจาก Odoo 14 กดซ้ำได้โดยข้อมูลไม่ซ้ำ",
          "คัดลอกสิทธิ์ผู้ใช้ กลุ่ม และสาขาให้เท่ากับระบบเดิม"
        ],
        en: [
          "Ported every module in active use to Odoo 18 and rebuilt the views for the new version",
          "Merged the five companies into one database, separated by company and branch, with gap-free numbering per company",
          "Loaded a combined chart of accounts for all five companies with an old-to-new account code mapping",
          "Wrote re-runnable import tools for products, pricelists, stock and rental orders from Odoo 14 that never duplicate data",
          "Copied user access rights, groups and branches to match the old system"
        ]
      },
      result: {
        th: [
          "Odoo 18 ใช้งานจริงแล้วหลายส่วนตั้งแต่ ก.ย. 2569",
          "รวมลูกค้าซ้ำ 4,271 รายการใน 1,652 กลุ่ม ลดลง 2,589 รายการ",
          "กำหนดเปิดใช้เต็มรูปแบบ 1 ม.ค. 2570"
        ],
        en: [
          "Parts of Odoo 18 in production since Sep 2026",
          "Merged duplicate customers: 4,271 records in 1,652 groups, 2,589 removed",
          "Full go-live scheduled for 1 Jan 2027"
        ]
      },
      details: {
        th: [
          "การพอร์ตไม่ใช่ 1:1 เช่น ช่องวันเช่า/วันคืน 5 ช่องในรุ่นเดิมเหลือ 1 ช่อง ต้องเพิ่มกลับก่อนยกข้อมูล ไม่งั้นข้อมูลหายเงียบ",
          "รวมลูกค้าซ้ำตามลำดับ: มีเอกสารผูก > ที่อยู่ตรงกับระบบเดิม > ข้อมูลครบ เพราะ Odoo 18 ห้ามเลขผู้เสียภาษี + สาขาซ้ำ",
          "ทุกการแก้ขึ้นฐานทดสอบก่อนแล้วจึงขึ้นฐานจริง และสำรองตารางก่อนแก้ทุกครั้ง",
          "ซิงก์ข้อมูล HR จาก Odoo 14 ทางเดียวระหว่างช่วงใช้งานคู่ขนาน"
        ],
        en: [
          "The port is not 1:1 — e.g. five rental/return date fields became one, so they had to be restored before importing or the data would be lost silently",
          "Duplicates were merged by priority: has linked documents > address matches the old system > most complete, because Odoo 18 forbids duplicate tax ID + branch",
          "Every change goes to a test database first, then production, with tables backed up before each change",
          "HR data syncs one way from Odoo 14 during the parallel-run period"
        ]
      },
      shots: [
        { src: "o18-home.jpg", ar: 1.94, v: "18", cap: { th: "หน้ารวมแอป Odoo 18 ภาษาไทย พร้อมแอปที่ทำเอง: ขนส่ง จองคิวรถ ออฟฟิศ 3D เชื่อมสเปรดชีต ปล่อยเช่าระบบ ระบบบุคคล", en: "Odoo 18 home in Thai with custom apps: transport, vehicle booking, 3D office, spreadsheet sync, system rental, HR" } }
      ]
    },
    {
      id: "hr",
      wide: true,
      icon: "users",
      kicker: { th: "งานหลัก · บุคคลและเงินเดือน", en: "Core project · HR & payroll" },
      title: { th: "ระบบ HR และเงินเดือนบน Odoo 18", en: "HR and payroll on Odoo 18" },
      metric: { value: "15", label: { th: "โมดูล HR บน Odoo 18", en: "HR modules on Odoo 18" } },
      tags: ["Odoo 18", "Python", "REST API", "JasperReports"],
      problem: {
        th: "ระบบเดิมเก็บข้อมูลลงเวลาไว้ในฐาน MySQL/PHP แยกจาก Odoo กฎเดียวกันถูกเขียนซ้ำสองภาษาแล้วให้ผลไม่ตรงกัน และตัวเลขภาษี ประกันสังคม OT ฝังอยู่ในโค้ด",
        en: "Attendance lived in a separate MySQL/PHP database. The same rules were written twice in two languages and disagreed, and tax, social security and overtime figures were hard-coded."
      },
      solution: {
        th: [
          "ให้ Odoo เป็นเจ้าของข้อมูล แอปมือถือเรียก REST API ของ Odoo ตรง เลิกพึ่งฐาน PHP",
          "ย้ายสูตรเงินเดือนไปเป็นนโยบายที่มีวันมีผล (OT ขั้นภาษี เพดานลดหย่อน ประกันสังคม) ปรับได้โดยไม่แก้โค้ด",
          "ลงเวลา ลา เพิ่มเวลา ค่ารักษาพยาบาล ค่าคอมมิชชั่น และค่าเที่ยวคนขับจากงานขนส่ง",
          "เอกสาร: สลิป ภ.ง.ด.1 หนังสือ 50 ทวิ ไฟล์ยื่นประกันสังคม ทะเบียนลูกจ้าง หนังสือรับรองเงินเดือน และลงบัญชีเงินเดือนอัตโนมัติ"
        ],
        en: [
          "Made Odoo the single owner of the data; the mobile app calls Odoo's REST API directly, no PHP database in between",
          "Moved every payroll formula into dated policies (overtime, tax brackets, deduction caps, social security) that change without code changes",
          "Attendance, leave, time corrections, medical claims, commissions and driver trip pay from logistics jobs",
          "Documents: payslips, PND.1, 50 Tawi certificates, social security filing files, employee register, salary certificates and automatic payroll journal entries"
        ]
      },
      result: {
        th: [
          "เทียบกับสลิปจริง 3 เดือนระดับสตางค์ ค่าที่ไม่ตรงลดจาก 74 / 190 / 103 ค่า เหลือ 4 / 6 / 3 ค่า และค่าที่เหลือส่วนใหญ่มาจากเอกสารที่แก้หลังออกสลิป",
          "ค่าเที่ยวคนขับ 64 คน-เดือน ตรงทั้งหมด",
          "ชุดทดสอบ HR ผ่าน 88 จาก 88 ข้อ"
        ],
        en: [
          "Checked against 3 months of real payslips to the satang: mismatched values fell from 74 / 190 / 103 to 4 / 6 / 3, most of the rest traced to documents edited after payslips were issued",
          "Driver trip pay matched for all 64 driver-months",
          "HR test suite: 88 of 88 passing"
        ]
      },
      details: {
        th: [
          "แกน 6 โมดูลเรียงตามลำดับ: ข้อมูลหลัก → ลงเวลา/ลา → API และเครื่องคิดเงินเดือน → ค่าคอมและค่าเที่ยว",
          "กรณีพิเศษของพนักงานบางคน (ข้ามภาษี/ประกันสังคม) ตั้งที่บัตรพนักงาน แทนการฝังรหัสพนักงานในโค้ดแบบเดิม",
          "ช่องเงินเดือนที่ล็อกรายผู้ใช้ ต้องแยกแคชหน้าจอรายคน ไม่งั้นหน้าจอแบบล็อกรั่วไปผู้ใช้อื่น",
          "พนักงานพ้นวันลาออกแล้ว ระบบปิดสถานะและปิดผู้ใช้ Odoo ให้อัตโนมัติ"
        ],
        en: [
          "Six core modules in dependency order: master data → attendance/leave → API and payroll engine → commissions and trip pay",
          "Special cases (e.g. tax or social security exemptions) are set on the employee record instead of hard-coding employee IDs",
          "Per-user locked salary fields needed a per-user view cache, otherwise the locked view leaked to other users",
          "Employees past their resignation date are deactivated automatically, together with their Odoo user"
        ]
      },
      shots: [
        { src: "o18-payroll-menu.jpg", ar: 2.09, v: "18", cap: { th: "เมนูเงินเดือนของระบบบุคคล: รอบเงินเดือน ภ.ง.ด.1 ประกันสังคม ลงบัญชี 50 ทวิ (เบลอยอดเงิน)", en: "Payroll menu of the HR app: pay cycles, PND.1, social security, journal entries, 50 Tawi (amounts blurred)" } },
        { src: "o18-payroll-policy.jpg", ar: 1.94, v: "18", cap: { th: "นโยบายเงินเดือนที่มีวันมีผล: ตัวหาร ชั่วโมงงาน พักเที่ยง กฎการหัก", en: "Dated payroll policy: divisors, work hours, lunch break, deduction rules" } },
        { src: "o18-tax-brackets.jpg", ar: 1.94, v: "18", cap: { th: "ขั้นบันไดภาษีตั้งค่าได้ในหน้าจอ ไม่ต้องแก้โค้ด", en: "Progressive tax brackets set on screen, no code changes" } },
        { src: "o18-leave-form.jpg", ar: 1.94, v: "18", cap: { th: "ใบลาของพนักงานสาธิต: ข้อมูลพนักงาน ช่วงลา การอนุมัติ ไฟล์แนบ", en: "Leave request of the demo employee: employee, period, approval, attachment" } }
      ]
    },
    {
      id: "print",
      wide: true,
      icon: "printer",
      kicker: { th: "งานเด่น · ทุกสาขา", en: "Highlight · every branch" },
      title: { th: "พิมพ์ข้ามสาขา: สั่งจาก Odoo หรือจากคอมเครื่องไหนก็ได้", en: "Cross-branch printing from Odoo or any PC" },
      metric: { value: "73", label: { th: "เครื่องพิมพ์ในคอมสาขา 27 เครื่อง", en: "printers on 27 branch PCs" } },
      tags: ["Odoo 14", "Odoo 18", "Python", "Tkinter", "PyInstaller", "Windows"],
      problem: {
        th: "เอกสารที่ออกจากสำนักงานใหญ่หรือฝ่ายบัญชี ต้องไปพิมพ์ที่สาขาปลายทาง เดิมพึ่งบริการภายนอก (PrintNode) และส่งไฟล์ผ่าน Google Drive",
        en: "Documents created at head office or by accounting must be printed at the destination branch. This used to rely on an outside service (PrintNode) and files passed through Google Drive."
      },
      solution: {
        th: [
          "เมนู \"สั่งไปยังเครื่องพิมพ์สาขา\" ในปุ่มพิมพ์ทุกเอกสารของ Odoo 14 และ 18 เลือกแบบฟอร์ม สาขา เครื่องพิมพ์ และจำนวนชุด",
          "โปรแกรมเครื่องสาขา (NPD Print Agent) ดึงคิวงานพิมพ์จาก Odoo หลายฐานพร้อมกัน แล้วสั่งพิมพ์ผ่านเครื่องพิมพ์ของ Windows",
          "โปรแกรมฝั่งส่ง (NPD Print Sender) ส่งไฟล์ PDF/รูป/txt จากคอมเครื่องไหนก็ได้ไปพิมพ์ที่สาขาโดยไม่ต้องเปิด Odoo มีเมนูคลิกขวา \"ส่งไปที่\" และติดตามสถานะจนพิมพ์เสร็จ",
          "ตัวติดตั้งไฟล์เดียว ลงทะเบียนเครื่องด้วยการเลือกสาขา แล้วรออนุมัติใน Odoo"
        ],
        en: [
          "A \"Send to branch printer\" entry in every print menu of Odoo 14 and 18: pick the template, branch, printer and copies",
          "A branch agent (NPD Print Agent) pulls print jobs from several Odoo databases at once and prints through Windows printers",
          "A sender app (NPD Print Sender) sends PDF/image/txt files from any PC to a branch printer without opening Odoo, with a right-click \"Send to\" entry and live status until printed",
          "One-file installer: enrol the PC by picking its branch, then wait for approval in Odoo"
        ]
      },
      result: {
        th: [
          "ลงทะเบียนแล้ว 73 เครื่องพิมพ์ ในคอมสาขา 27 เครื่อง (ณ 8 ธ.ค. 2569)",
          "คอมเครื่องเดียวเชื่อมได้ทั้ง Odoo 14 และ Odoo 18 พร้อมกัน",
          "โปรแกรมเปิดเองตอนเปิดเครื่องและปิดไม่ได้ (Task Scheduler ในนาม SYSTEM)"
        ],
        en: [
          "73 printers on 27 branch PCs registered (as of 8 Dec 2026)",
          "One PC connects to Odoo 14 and Odoo 18 at the same time",
          "Starts with Windows and cannot be closed (Task Scheduler as SYSTEM)"
        ]
      },
      details: {
        th: [
          "รหัสเชื่อมต่อเก็บในฐานข้อมูลเป็น hash แสดงให้เห็นครั้งเดียว และเครื่องใหม่ต้องได้รับอนุมัติก่อนใช้งาน",
          "พิมพ์ PDF และรูปแบบเงียบด้วย SumatraPDF เลือกเครื่องพิมพ์หลักของแต่ละสาขาได้",
          "กับดักที่เจอ: Odoo 14 มองคำขอ application/json ว่าเป็น JSON-RPC จึงส่ง JSON เป็น text/plain แทน",
          "เขียนด้วย Python (Tkinter) แพ็กเป็นไฟล์ .exe ด้วย PyInstaller"
        ],
        en: [
          "Connection keys are stored as hashes and shown once; a new PC must be approved before use",
          "PDFs and images print silently through SumatraPDF, with a default printer per branch",
          "Gotcha: Odoo 14 treats application/json requests as JSON-RPC, so the agent sends JSON as text/plain",
          "Written in Python (Tkinter) and packaged as .exe files with PyInstaller"
        ]
      },
      shots: [
        { src: "o18-print-menu.jpg", ar: 1.94, v: "18", cap: { th: "ปุ่มพิมพ์ในเอกสาร Odoo 18 มีเมนู \"สั่งไปยังเครื่องพิมพ์สาขา\"", en: "Every print menu in Odoo 18 gets \"Send to branch printer\"" } },
        { src: "o18-print-dialog.jpg", ar: 1.94, v: "18", cap: { th: "เลือกแบบฟอร์มและสาขาปลายทาง (Odoo 18)", en: "Choose the template and destination branch (Odoo 18)" } },
        { src: "print-o14-dialog.jpg", ar: 2.85, v: "14", cap: { th: "Odoo 14: เลือกเครื่องพิมพ์ของสาขาและจำนวนชุด (เบลอชื่อเครื่อง)", en: "Odoo 14: pick the branch printer and copies (PC names blurred)" } },
        { src: "print-sender.jpg", ar: 1.37, title: "NPD Print Sender", cap: { th: "NPD Print Sender: ส่งไฟล์จากคอมเครื่องไหนก็ได้ไปพิมพ์ที่สาขา (ข้อมูลจำลอง)", en: "NPD Print Sender: send files from any PC to a branch printer (mock data)" } },
        { src: "print-agent-status.jpg", ar: 1.32, title: "NPD Print Agent", cap: { th: "NPD Print Agent ที่คอมสาขา: เชื่อมหลายฐานพร้อมกัน ดูงานพิมพ์ล่าสุด (เบลอชื่อฐาน)", en: "NPD Print Agent on a branch PC: several databases at once, recent jobs (database names blurred)" } },
        { src: "print-agent-enroll.jpg", ar: 1.32, title: "NPD Print Agent", cap: { th: "ลงทะเบียนคอมสาขาครั้งแรก: เลือกสาขา ตั้งชื่อเครื่อง", en: "First-time enrolment: pick the branch and name the PC" } },
        { src: "o18-printers.jpg", ar: 1.94, v: "18", cap: { th: "เครื่องพิมพ์ 73 เครื่องจากทุกสาขา พร้อมสถานะออนไลน์ (เบลอชื่อคอม)", en: "73 printers across branches with online status (PC names blurred)" } },
        { src: "o18-print-agents.jpg", ar: 1.94, v: "18", cap: { th: "คอมสาขา 27 เครื่อง: การอนุมัติ ติดต่อล่าสุด รุ่นโปรแกรม", en: "27 branch PCs: approval, last contact, program version" } }
      ]
    },
    {
      id: "transport",
      wide: true,
      icon: "truck",
      kicker: { th: "ขนส่ง · ทุกสาขา", en: "Logistics · every branch" },
      title: { th: "ระบบขนส่งบน Odoo 18: จองคิวรถ ติดตาม GPS และรายงาน", en: "Logistics on Odoo 18: vehicle booking, GPS tracking and reports" },
      metric: { value: "4,736", label: { th: "รายการจองคิวรถในระบบ", en: "vehicle bookings in the system" } },
      tags: ["Odoo 18", "Python", "GPS API", "Dashboard"],
      problem: {
        th: "งานส่งของและรับคืนอุปกรณ์เช่าเกิดทุกวันจากหลายสาขา ต้องรู้ว่ารถคันไหนวิ่งงานไหน อยู่ที่ไหน และคิดค่าเที่ยวคนขับให้ถูก",
        en: "Deliveries and rental returns happen every day across branches. We needed to know which truck runs which job, where it is, and to pay drivers correctly."
      },
      solution: {
        th: [
          "จองคิวรถจากใบสั่งขายหรือใบโอนสินค้า ระบุเที่ยวไป-กลับ ประเภทการจัดส่ง และใบรับคืนสินค้าเช่า",
          "เชื่อม GPS ติดตามรถ: สถานะจอด/วิ่ง ความเร็ว เลขไมล์ และเครื่องยนต์ของรถทุกคัน",
          "แอปคนขับรับงาน ส่งตำแหน่ง ปิดงานพร้อมหลักฐาน และตรวจสภาพรถประจำวัน",
          "แดชบอร์ดรายงานรถ/คนขับ รายได้/เที่ยววิ่ง และค่าใช้จ่าย/งานซ่อม",
          "ซิงก์ข้อมูลขนส่งจาก Odoo 14 ระหว่างช่วงใช้งานคู่ขนาน"
        ],
        en: [
          "Book vehicles from sales orders or stock transfers, with round-trip status, delivery type and rental return slips",
          "GPS tracking for every truck: parked/moving, speed, mileage and engine status",
          "Driver app to take jobs, share location, close jobs with proof and run daily vehicle checks",
          "Dashboards for vehicles/drivers, revenue/trips, and expenses/repairs",
          "Logistics data synced from Odoo 14 during the parallel run"
        ]
      },
      result: {
        th: ["รายการจองคิวรถ 4,736 รายการ และรถติด GPS 23 คัน (ณ 8 ธ.ค. 2569)", "ค่าเที่ยวคนขับจากงานที่ปิดแล้วไหลเข้าเงินเดือนอัตโนมัติ"],
        en: ["4,736 vehicle bookings and 23 GPS-tracked trucks (as of 8 Dec 2026)", "Trip pay from closed jobs flows into payroll automatically"]
      },
      details: { th: [], en: [] },
      shots: [
        { src: "o18-booking.jpg", ar: 1.94, v: "18", cap: { th: "รายการจองคิวรถ: เที่ยวไป-กลับ ประเภทการจัดส่ง สาขา (เบลอชื่อลูกค้า ที่อยู่ และทะเบียนรถ)", en: "Vehicle bookings: round trips, delivery type, branch (customers, addresses and plates blurred)" } },
        { src: "o18-gps.jpg", ar: 1.94, v: "18", cap: { th: "GPS ติดตามรถ: สถานะ ความเร็ว เลขไมล์ เครื่องยนต์ (เบลอทะเบียนและพิกัด)", en: "GPS tracking: status, speed, mileage, engine (plates and coordinates blurred)" } },
        { src: "o18-transport-dashboard.jpg", ar: 1.94, v: "18", cap: { th: "แดชบอร์ดรายได้/เที่ยววิ่ง/การจอง (เบลอยอดเงินและชื่อคนขับ)", en: "Revenue / trips / bookings dashboard (amounts and driver names blurred)" } }
      ]
    },
    {
      id: "reports",
      wide: true,
      icon: "file",
      kicker: { th: "รายงาน · แบบฟอร์มเอกสาร", en: "Reports · document templates" },
      title: { th: "ออกรายงานและแบบฟอร์มด้วย QWeb และ JasperReports", en: "Reports and document templates with QWeb and JasperReports" },
      metric: { value: "39", label: { th: "รายงาน Jasper บน Odoo 18", en: "Jasper reports on Odoo 18" } },
      tags: ["QWeb", "JasperReports", "Odoo 14", "Odoo 18", "PDF"],
      problem: {
        th: "เอกสารลูกค้าและเอกสารบุคคลต้องออกมาตรงแบบฟอร์มเดิมของบริษัท ภาษาไทยต้องไม่เพี้ยน และ Odoo 18 ไม่มีฟอนต์ไทยกับตัวแปลงจำนวนเงินเป็นตัวอักษรให้",
        en: "Customer and HR documents must match the company's existing paper forms, Thai text must render correctly, and Odoo 18 ships without Thai fonts or a baht-text converter."
      },
      solution: {
        th: [
          "Odoo 14: ออกแบบฟอร์มด้วย QWeb (HTML/CSS เป็น PDF) เช่น ใบกำกับภาษี ใบเสร็จ ใบสำคัญจ่าย หนังสือรับรอง ใบลา",
          "Odoo 18: ย้ายแบบฟอร์มหลักไปเป็น JasperReports คุมตำแหน่งได้ละเอียด พิมพ์ตรงแบบฟอร์มกระดาษ",
          "ใช้ QWeb ต่อกับเอกสารแบบจดหมาย เช่น หนังสือขอให้ชำระหนี้ค้างตามสัญญาเช่า",
          "รายงานชุดเดียวใช้ได้ทั้งในเว็บ Odoo ในแอปมือถือ (ดาวน์โหลดใบลา PDF) และส่งไปพิมพ์ที่สาขา"
        ],
        en: [
          "Odoo 14: templates built in QWeb (HTML/CSS to PDF) — tax invoices, receipts, payment vouchers, certificates, leave forms",
          "Odoo 18: the main templates moved to JasperReports for exact positioning that matches the paper forms",
          "QWeb kept for letter-style documents such as the overdue rental payment notice",
          "One report works in the Odoo web client, in the mobile app (leave form PDF download) and when sent to a branch printer"
        ]
      },
      result: {
        th: ["รายงาน Jasper 39 รายการใช้งานบน Odoo 18 (ณ 8 ธ.ค. 2569)", "ใบลา PDF ชุดเดียวกันใช้ทั้งในระบบและในแอป HR"],
        en: ["39 Jasper reports live on Odoo 18 (as of 8 Dec 2026)", "The same leave form PDF serves both Odoo and the HR app"]
      },
      details: {
        th: [
          "ข้อความไทยใน Jasper หายทั้งบรรทัดเมื่อช่องสูงน้อยกว่าขนาดตัวอักษร × 1.45 จึงตั้งเป็นเกณฑ์ออกแบบทุกฟอร์ม",
          "เตรียมฟอนต์ไทยและการแปลงจำนวนเงินเป็นตัวอักษรภาษาไทยเองบน Odoo 18"
        ],
        en: [
          "Thai text in Jasper disappears entirely when a field is shorter than font size × 1.45, so that became a design rule for every template",
          "Thai fonts and Thai baht-text conversion were added on Odoo 18"
        ]
      },
      shots: [
        { src: "o18-jasper-leave.jpg", ar: 1.94, v: "18", cap: { th: "ใบลา NPD/HR.03 จาก JasperReports บน Odoo 18 (ข้อมูลพนักงานสาธิต)", en: "Leave form NPD/HR.03 rendered by JasperReports on Odoo 18 (demo employee)" } },
      ]
    },
    {
      id: "ai-docs",
      icon: "sparkles",
      kicker: { th: "AI · บัญชี", en: "AI · accounting" },
      title: { th: "ให้ AI ช่วยตรวจเอกสารบัญชี", en: "AI-assisted checks on accounting documents" },
      metric: { value: "7", label: { th: "จุดที่ใช้ AI", en: "places AI is used" } },
      tags: ["Gemini", "DeepSeek", { th: "OCR ภาษาไทย", en: "Thai OCR" }, "Odoo 14", "Odoo 18"],
      problem: {
        th: "ฝ่ายบัญชีต้องตรวจสลิปโอน ใบหัก ณ ที่จ่าย และบิลค่าใช้จ่ายทีละใบด้วยตา",
        en: "The accounting team checked transfer slips, withholding tax certificates and expense bills one by one by eye."
      },
      solution: {
        th: [
          "ตรวจสอบการโอน: AI อ่านสลิปแล้วจับคู่กับรายการเดินบัญชีธนาคารที่ดึงจาก Google Sheets",
          "ใบหัก ณ ที่จ่ายต้องผ่าน AI ก่อนบันทึก: เป็นใบ 50 ทวิจริง ผู้หักและผู้ถูกหักตรง ยอดและอัตราถูก",
          "ลงข้อมูลเคลียร์เงินทดรอง: OCR ภาษาไทยในเครื่อง + AI ร่างรายการ แล้วสร้างใบและหนังสือหัก ณ ที่จ่ายให้",
          "ลงเลขใบกำกับภาษีจากไฟล์แนบ อ่านวันที่โอนจากสลิป และตรวจหมายเหตุการจัดส่ง"
        ],
        en: [
          "Transfer verification: AI reads the slip and matches it to bank statement lines pulled from Google Sheets",
          "Withholding certificates must pass AI before saving: a genuine 50 Tawi form, correct payer and payee, correct amount and rate",
          "Advance clearing entry: on-premise Thai OCR + AI drafts the lines, then the system creates the document and the withholding certificate",
          "Tax invoice numbers read from attachments, transfer dates read from slips, delivery remarks checked for meaning"
        ]
      },
      result: {
        th: [
          "ถ้า AI ใช้ไม่ได้ ระบบแจ้งพนักงานและไม่ให้บันทึก (ไม่ปล่อยผ่านเงียบ)",
          "ซิงก์รายการเดินบัญชีเข้า Odoo 18 ได้ 9,244 แถว ตรงกับระบบเดิม"
        ],
        en: [
          "If the AI is unavailable, staff are told and saving is blocked — nothing passes silently",
          "Synced 9,244 bank statement lines into Odoo 18, matching the old system"
        ]
      },
      details: {
        th: [
          "บทเรียนสำคัญ: ถ้าส่งชื่อลูกค้าในระบบไปพร้อมรูป AI จะลอกชื่อนั้นมาตอบว่า \"ตรง\" ทั้งที่เป็นใบของคนอื่น จึงแยกเป็น 2 ขั้น อ่านเอกสารโดยไม่เห็นข้อมูลระบบ แล้วเทียบชื่อด้วยข้อความล้วน",
          "OCR รันเป็นบริการแยกในเครื่อง (ONNX) เพราะ Python ของ Odoo 14 โหลดไลบรารีรุ่นใหม่ไม่ได้",
          "ต่อ Google Sheets ด้วยการเซ็น JWT เอง ไม่ต้องติดตั้งไลบรารีเพิ่มใน container"
        ],
        en: [
          "Key lesson: sending the customer name from the system with the image made the AI copy that name and answer \"match\" even for someone else's form. The check is now two steps: read the document blind, then compare names as plain text",
          "OCR runs as a separate local service (ONNX) because Odoo 14's Python cannot load newer libraries",
          "Google Sheets access signs its own JWT, so no extra library is needed in the container"
        ]
      },
    },
    {
      id: "ai-it",
      icon: "message",
      kicker: { th: "AI · ลดงาน IT", en: "AI · fewer IT tickets" },
      title: { th: "ตัวช่วย AI-IT ในแชทของ Odoo", en: "AI-IT assistant inside Odoo chat" },
      metric: { value: "8", label: { th: "หัวข้อในแชท", en: "chat topics" } },
      tags: ["Odoo 14", "Odoo 18", "OWL", "Gemini"],
      problem: {
        th: "ปัญหาซ้ำ ๆ เช่น สต๊อกไม่พอ วันที่เอกสารผิด VAT ปัดเศษไม่ตรง ต้องรอทีม IT แก้ให้ทีละเรื่อง",
        en: "Recurring issues — stock shortages, wrong document dates, VAT rounding — waited for the IT team to fix them one at a time."
      },
      solution: {
        th: [
          "แท็บแชทให้พนักงานเลือกหัวข้อ 8 เรื่อง: สต๊อกไม่พอ แก้วันที่ใบแจ้งหนี้ แก้วันคืนสินค้า แก้สถานะการเช่า ปัดเศษ VAT ตรวจค่าใช้จ่าย ช่วยปิดงบ ปรับปรุงสต๊อก",
          "ระบบตรวจเงื่อนไขและถามยืนยันก่อนแก้ทุกครั้ง แล้วบันทึกประวัติไว้ในเอกสาร",
          "ถามข้อมูลค่าใช้จ่ายด้วยภาษาพูด: AI แปลงคำถามเป็นแผนค้นข้อมูล ระบบตรวจแผนก่อนรันแบบอ่านอย่างเดียว"
        ],
        en: [
          "A chat tab where staff pick one of 8 topics: stock shortage, invoice date, return date, rental status, VAT rounding, expense lookup, year-end closing help, stock adjustment",
          "The system checks conditions and asks for confirmation before every change, then logs it on the document",
          "Ask about expenses in plain language: AI turns the question into a query plan, which the system validates before running read-only"
        ]
      },
      result: {
        th: [
          "ใช้ได้ทั้ง Odoo 14 (5 ฐาน) และ Odoo 18 ที่เขียนหน้าแชทใหม่ด้วย OWL",
          "ช่องข้อมูลใหม่ค้นได้ทันทีโดยไม่ต้องแก้โค้ด"
        ],
        en: [
          "Runs on Odoo 14 (5 databases) and Odoo 18, with the chat UI rewritten in OWL",
          "New fields are searchable immediately, no code changes"
        ]
      },
      details: {
        th: [
          "แผนค้นข้อมูลที่ AI ส่งมา ต้องผ่านรายการโมเดล ช่อง และเงื่อนไขที่อนุญาต จำกัดความลึกและจำนวนแถว ก่อนรันจริง",
          "ปรับสต๊อกได้เฉพาะคลังของสาขาที่ล็อกอิน ลดได้ไม่เกินของที่ว่าง และต้องใส่หมายเหตุ"
        ],
        en: [
          "The AI's query plan must pass an allow-list of models, fields and operators, with depth and row limits, before it runs",
          "Stock adjustments only touch the warehouse of the user's branch, cannot go below available stock, and need a note"
        ]
      },
      shots: [
        { src: "o18-ai-it.jpg", ar: 1.94, v: "18", cap: { th: "แท็บตัวช่วย AI-IT ในกล่องข้อความ: เลือกหัวข้อปัญหาแล้วคุยกับผู้ช่วย", en: "AI-IT tab in the messaging menu: pick a topic, then chat with the assistant" } }
      ]
    },
    {
      id: "fraud",
      icon: "shield",
      kicker: { th: "ขนส่ง · ตรวจอัตโนมัติ", en: "Logistics · automatic checks" },
      title: { th: "ตรวจความถูกต้องของค่าเที่ยวคนขับอัตโนมัติ", en: "Automatic checks on driver trip pay" },
      metric: { value: "14", label: { th: "กฎ + สรุปด้วย AI", en: "rules + AI summary" } },
      tags: ["Odoo 18", "Python", "AI"],
      problem: {
        th: "ค่าเที่ยวและเบี้ยเลี้ยงคนขับขึ้นกับระยะทางและเงื่อนไขหลายข้อ ถ้าตรวจด้วยคนทุกเที่ยวจะช้าและพลาดได้ง่าย",
        en: "Driver trip pay and allowances depend on distance and several conditions; checking every trip by hand is slow and error-prone."
      },
      solution: {
        th: [
          "ตรวจทุกเที่ยวตอนกดเสร็จสิ้น ทั้งจากหน้าจอ Odoo และจากแอปคนขับ ซึ่งผ่านทางเดียวกัน",
          "กฎ 14 ข้อ เช่น ระยะทางกับประเภทเงินที่จ่ายต้องสอดคล้องกัน และไม่จ่ายซ้ำซ้อน",
          "ล็อกค่าเที่ยวให้เท่ากับคำสั่งขนส่งเสมอ ไม่ว่าจะเขียนมาจากทางไหน ผู้ได้รับยกเว้นแก้ได้แต่ระบบบันทึกว่าใครแก้จากเท่าไรเป็นเท่าไร"
        ],
        en: [
          "Every trip is checked when marked done — from the Odoo screen or the driver app, both of which go through the same path",
          "14 rules, e.g. distance and type of pay must agree, and no double payment",
          "Trip pay is locked to the shipping order no matter where the write comes from; exempted users can edit, but the system logs who changed what"
        ]
      },
      result: {
        th: ["ตรวจแล้ว 3,079 เที่ยว (ณ 8 ธ.ค. 2569)", "ค่าเที่ยวยึดตามคำสั่งขนส่งเสมอ แก้ได้เฉพาะผู้ได้รับสิทธิ์และมีประวัติ", "ข้อมูลที่ผ่านการตรวจไหลต่อไปคิดเงินเดือน"],
        en: ["3,079 trips checked (as of 8 Dec 2026)", "Trip pay always follows the shipping order; only authorised users can override, with a history", "Only checked trips flow on into payroll"]
      },
      details: {
        th: ["AI ช่วยเขียนสรุปความผิดปกติให้คนตรวจอ่านง่าย ส่วนการตัดสินใช้กฎที่ตรวจสอบได้"],
        en: ["AI writes a readable summary for reviewers; the decision itself comes from auditable rules"]
      }
    },
    {
      id: "tax",
      icon: "file",
      kicker: { th: "บัญชี · ภาษีไทย", en: "Accounting · Thai tax" },
      title: { th: "บัญชีและภาษีไทย", en: "Thai accounting and tax" },
      metric: { value: "1%", label: { th: "e-WHT ตามเกณฑ์ 2569", en: "e-WHT under 2026 rules" } },
      tags: ["Odoo 14", "Odoo 18", "Python", "SOAP"],
      problem: {
        th: "งานภาษีไทยมีรายละเอียดที่ Odoo มาตรฐานไม่ครอบคลุม และเอกสารต้องพิมพ์ตรงแบบฟอร์มเดิมของบริษัท",
        en: "Thai tax has details standard Odoo does not cover, and documents must print exactly in the company's existing formats."
      },
      solution: {
        th: [
          "หัก ณ ที่จ่ายอัตโนมัติตามเกณฑ์ปี 2569 (ขั้นต่ำ 1,000 บาท สัญญาต่อเนื่อง e-WHT 1%) และออกเลขหนังสือแยกบริษัท",
          "VAT ปัดเศษฐาน/ภาษีให้ตรงยอดรวม เลขใบกำกับภาษีแยกเล่ม เมนูใบกำกับภาษีขาย/ซื้อ และ GL แตกตามใบกำกับ",
          "ดึงชื่อ สาขา และที่อยู่จากเลขผู้เสียภาษีผ่านบริการของกรมสรรพากร"
        ],
        en: [
          "Automatic withholding tax under the 2026 rules (1,000-baht threshold, continuing contracts, 1% e-WHT) with certificate numbers per company",
          "VAT base/tax rounding that matches totals, separate tax invoice number books, sales/purchase tax invoice menus, and a general ledger split by tax invoice",
          "Company name, branch and address looked up from a tax ID via the Revenue Department's service"
        ]
      },
      result: {
        th: ["ค้นหาเลขเอกสารได้ทุกประเภทจากช่องเดียว และดูเอกสารที่เชื่อมโยงกัน (รับชำระ ↔ ใบแจ้งหนี้ ↔ ใบสั่งขาย)"],
        en: ["Find any document number from one search box and see linked documents (payment ↔ invoice ↔ sales order)"]
      },
      details: {
        th: [
          "ดึงข้อมูลกรมสรรพากรด้วยปุ่ม เติมลงฟอร์มฝั่งหน้าจอได้โดยไม่ต้องบันทึกก่อน"
        ],
        en: [
          "The Revenue Department lookup fills the form on the client side, without saving first"
        ]
      },
    },
    {
      id: "rental",
      icon: "package",
      kicker: { th: "เช่า · ขาย · ทุกสาขา", en: "Rental · sales · every branch" },
      title: { th: "ระบบเช่าอุปกรณ์ครบวงจร ตั้งแต่ใบเสนอราคาถึงคืนเงินประกัน", en: "End-to-end equipment rental, from quotation to deposit refund" },
      metric: { value: "3,000+", label: { th: "ใบเช่าต่อเดือน (พ.ย. 2569)", en: "rental orders a month (Nov 2026)" } },
      tags: ["Odoo 14", "Odoo 18", "Python", "PostgreSQL", "JasperReports"],
      problem: {
        th: "ใบเช่า 1 ใบมีหลายขั้นที่ Odoo มาตรฐานไม่มี ทั้งเงินประกัน การส่งและรับคืนของ ของหายหรือชำรุด หนี้ส่วนต่าง และสถานะที่ต้องเปลี่ยนตามวันครบกำหนด ทุกสาขาต้องทำแบบเดียวกัน",
        en: "A rental order goes through steps standard Odoo doesn't have — deposits, delivery and pick-up, lost or damaged items, the balance owed, and a status that moves with the due date — and every branch must run it the same way."
      },
      flowTitle: { th: "เส้นทางของใบเช่า 1 ใบในระบบ", en: "The life of one rental order" },
      flow: {
        th: ["ใบเสนอราคา + ผู้อนุมัติ", "ใบสั่งเช่า + เงินประกัน", "ตัดสต๊อก + จองรถส่ง", "ระหว่างเช่า: ใกล้ครบ / เกินกำหนด", "รับคืน: ครบ / หาย / ชำรุด", "แจ้งหนี้ส่วนต่าง + รับชำระ", "คืนเงินประกัน → ปิดบิล"],
        en: ["Quotation + approver", "Rental order + deposit", "Stock out + truck booking", "In rent: nearly due / overdue", "Return: complete / lost / damaged", "Bill the difference + collect", "Refund deposit → close"]
      },
      result: {
        th: [
          "สถานะการเช่าเปลี่ยนเองตามวันที่และการชำระเงิน: ทำราคา → อยู่ระหว่างการเช่า → ใกล้ครบกำหนด → ครบกำหนด → เกินกำหนด → ปิดบิล",
          "ราคาเช่าบน Odoo 18 ตรงกับ Odoo 14 ทุกบรรทัด และรายการราคาแยกบริษัท/สาขาตรงกันครบ",
          "ทดสอบครบวงจรบน Odoo 18 แล้ว ตั้งแต่ใบเสนอราคาจนถึงคืนเงินประกัน"
        ],
        en: [
          "Rental status moves by itself with dates and payments: pricing → in rent → nearly due → due → overdue → closed",
          "Rental prices on Odoo 18 match Odoo 14 on every line, and pricelists per company/branch match in full",
          "Tested end to end on Odoo 18, from quotation to deposit refund"
        ]
      },
      solution: {
        th: [
          "ใบเสนอราคาต้องมีข้อมูลลูกค้าครบ (เลขผู้เสียภาษี สาขา ดึงจากกรมสรรพากรได้) ก่อนแปลงเป็นใบสั่ง และเลือกผู้อนุมัติตามสาขา",
          "แยกใบเช่ากับใบขาย ใบขายเลือกสินค้าปกติหรือขายตามสภาพ ราคาตามรายการราคาของแต่ละบริษัทและสาขา",
          "เงินประกันออกเป็นเอกสารแยกผูกกับใบเช่า ติดตามการคืน 4 ขั้น: ลูกค้ายังไม่คืนสินค้า → สาขายังไม่สร้างการคืนเงิน → รอการเงินคืนเงิน → เสร็จสิ้น",
          "ตัดและคืนสต๊อกอัตโนมัติ ของหายหรือชำรุดแยกเข้าคลังเฉพาะ แล้วดึงเป็นรายการค่าปรับในใบแจ้งหนี้",
          "รายงานภาพรวมสต็อกเช่าแยกสาขา และตรวจใบส่งของที่ยังรับคืนไม่ครบ",
          "เอกสารเช่าทั้งชุดเป็น Jasper: ใบเสนอราคา สัญญาเช่า ใบกำกับการเช่า ใบคืนการเช่า ใบแจ้งหนี้ค่าปรับ/ส่วนต่าง และใบเสร็จ"
        ],
        en: [
          "Quotations need complete customer data (tax ID and branch, fetchable from the Revenue Department) before they become orders, with the approver chosen per branch",
          "Rental and sales orders are separate; sales lines are regular or as-is stock, priced from each company's and branch's pricelist",
          "Deposits are a separate document tied to the rental, tracked through 4 refund steps: items not returned → branch has not created the refund → waiting for finance → done",
          "Stock goes out and comes back automatically; lost or damaged items go to dedicated locations and become penalty lines on the invoice",
          "Rental stock overview per branch, plus a check for delivery slips not fully returned",
          "The full set of rental documents in Jasper: quotation, rental contract, rental invoice, return form, penalty/difference invoices and receipts"
        ]
      },
      details: {
        th: [
          "กับดักตอนพอร์ต: บน Odoo 18 สูตรสถานะการเช่าไม่ได้ขึ้นกับการชำระ รับเงินแล้วสถานะไม่ขยับ ระบบเดิมอยู่ได้เพราะมีตัวขับกระจายอยู่หลายจุด จึงรวบมาไว้ที่เดียว ทำงานทั้งตามเวลาและตอนรับชำระ",
          "ราคาเช่าคิดแบบถอด VAT จากราคารวม เพื่อให้ยอดทุกบรรทัดเท่าระบบเดิม",
          "ส่วนที่มีอยู่แล้วใน Odoo 14 พอร์ตขึ้น Odoo 18 และเทียบผลให้ตรงกัน ส่วนที่สร้างเองตั้งแต่ Odoo 14 เช่น ตรวจใบที่ยังคืนไม่ครบ ตรวจเงินประกันเบิกเกิน ใบขายตามสภาพ และดึงข้อมูลกรมสรรพากร รวมถึงเครื่องมือยกใบเช่าที่ยังเปิดอยู่มา Odoo 18"
        ],
        en: [
          "Porting gotcha: on Odoo 18 the rental status formula did not depend on payments, so paying did not move it. The old system only worked because several scattered triggers pushed it, so they were consolidated into one that runs on a schedule and on payment",
          "Rental prices are computed VAT-exclusive from the gross price so every line equals the old system",
          "Existing Odoo 14 features were ported to Odoo 18 and checked for identical results. Pieces I built myself, starting on Odoo 14, include the incomplete-return check, the deposit over-use check, as-is sales and the Revenue Department lookup — plus the tool that carries open rentals over to Odoo 18"
        ]
      },
      shots: [
        { src: "o18-rental-stock.jpg", ar: 1.94, v: "18", cap: { th: "รายงานภาพรวมสต็อกเช่าแยกสาขา: ตั้งต้น คงเหลือ ถูกเช่า หาย ชำรุด ย้าย", en: "Rental stock overview by branch: opening, on hand, rented, lost, damaged, transfers" } }
      ]
    },
    {
      id: "debt",
      icon: "briefcase",
      kicker: { th: "ขาย · หนี้ · ค่าคอม", en: "Sales · receivables · commissions" },
      title: { th: "ติดตามหนี้ลูกค้า และค่าคอมมิชชั่นตามยอดเช่า", en: "Customer debt follow-up and rental-based commissions" },
      tags: ["Odoo 14", "Odoo 18", "QWeb", "Python"],
      problem: {
        th: "ลูกค้าบางรายค้างหลายสัญญาและทยอยจ่ายเป็นงวด ฝ่ายขายต้องรู้ยอดค้างรวมทันที และค่าคอมมิชชั่นต้องคิดจากยอดเช่าที่เก็บเงินได้จริง",
        en: "Some customers owe on several contracts and pay in installments. Sales needed the total outstanding at a glance, and commissions had to follow rental revenue actually collected."
      },
      result: {
        th: [
          "สรุปหนี้รายลูกค้าอัตโนมัติ พร้อมหนังสือแจ้งให้ชำระหนี้ค้างตามสัญญาเช่า",
          "ค่าคอมมิชชั่นสาขาคิดจากยอดเช่าสุทธิรายเดือน แล้วส่งเข้าสลิปเงินเดือนเอง"
        ],
        en: [
          "Automatic debt summaries per customer, with a payment notice for overdue rental contracts",
          "Branch commissions are computed from net monthly rental revenue and land on the payslip by themselves"
        ]
      },
      solution: {
        th: [
          "รวมหนี้ลูกค้าจากทุกใบแจ้งหนี้ที่ค้าง และรับชำระหนี้แบบแบ่งงวดพร้อมใบเสร็จ",
          "ค่าคอมของพนักงานที่ตามหนี้ได้ คิดจากยอดก่อน VAT และต้องผ่านการอนุมัติก่อนจ่าย",
          "แคมเปญส่งฟรีตามระยะทาง และค่าขนส่งพิเศษที่เป็น 0 หรือต่ำกว่า 30% ของค่าขนส่ง ต้องผ่านการอนุมัติก่อนยืนยันใบสั่งขาย",
          "ตรวจรายการที่คืนหรือใช้เงินประกันการเช่าเกินยอดที่รับไว้"
        ],
        en: [
          "Debt consolidated from every open invoice, with installment payments and receipts",
          "Commission for staff who collect debts is based on the pre-VAT amount and needs approval before payout",
          "Free-delivery campaigns by distance; a special shipping charge of 0 or under 30% of the shipping cost needs approval before the order can be confirmed",
          "A check for deposit refunds or usage that exceed the deposit received"
        ]
      },
      details: {
        th: ["ชื่อพนักงานผู้ตามหนี้บันทึกบนใบแจ้งหนี้และใบรับชำระ แล้วระบบ HR ดึงไปคิดค่าคอมเอง ไม่ต้องกรอกซ้ำ"],
        en: ["The collector's name is stored on the invoice and payment, and the HR system picks it up for commission — no re-entry"]
      }
    },
    {
      id: "integration",
      icon: "link",
      kicker: { th: "เชื่อมระบบ", en: "Integrations" },
      title: { th: "เชื่อมระบบรอบ Odoo", en: "Integrations around Odoo" },
      metric: { value: "3", label: { th: "ระบบเชื่อมต่อ", en: "integrations" } },
      tags: ["Python", "MCP", "n8n", "Google Sheets"],
      problem: {
        th: "ผู้บริหารอยากถามข้อมูลจาก Odoo เอง ข้อมูลจากสเปรดชีตต้องเข้าระบบตามเวลา และระบบต้องพร้อมปล่อยเช่าให้บริษัทอื่น",
        en: "Management wanted to query Odoo themselves, spreadsheet data had to arrive on schedule, and the system had to be ready to rent out to other companies."
      },
      solution: {
        th: [
          "ตัวเชื่อม MCP ให้ผู้บริหารถามข้อมูล Odoo ผ่าน Claude และ n8n แยกชุดอ่านอย่างเดียว กับชุดเขียนที่ผ่านกฎของ Odoo พร้อมเก็บประวัติ",
          "ตั้งเวลาซิงก์ Google Sheets รายชีต นับถอยหลัง และกระจายเวลาไม่ให้ชนกัน",
          "ระบบปล่อยเช่า Odoo (SaaS): สร้าง ต่ออายุ และระงับฐานลูกค้า พร้อมจัดการรุ่นแอป HR"
        ],
        en: [
          "MCP connectors that let management query Odoo through Claude and n8n — a read-only set, and a write set that goes through Odoo's rules with an audit log",
          "Per-sheet Google Sheets sync schedules with countdowns, spread out so runs don't collide",
          "Odoo hosting for rent (SaaS): create, renew and suspend customer databases, plus HR app release management"
        ]
      },
      result: {
        th: ["ชุดอ่านอย่างเดียวใช้สิทธิ์ฐานข้อมูลแบบอ่าน จำกัดเวลาคิวรี และตัดตารางรหัสผ่านออกทั้งหมด"],
        en: ["The read-only connector uses a read-only database role with a query time limit and excludes every password table"]
      },
      details: {
        th: [
          "ชุดเขียนทำงานผ่าน Odoo เท่านั้น จึงได้เลขรัน ยอดรวม และการตรวจเงื่อนไขครบเหมือนคนกด และห้ามแตะรหัสผ่าน สิทธิ์ผู้ใช้ ตั้งค่าระบบ",
          "แยก URL ของชุดอ่านกับชุดเขียนออกจากกัน ปิดหรือเปลี่ยนคีย์ได้ทีละชุด"
        ],
        en: [
          "The write set only works through Odoo, so numbering, totals and validations behave as if a person clicked, and it cannot touch passwords, user rights or system settings",
          "Read and write connectors live on separate URLs, so each can be closed or re-keyed on its own"
        ]
      },
    },
    {
      id: "devops",
      wide: true,
      icon: "server",
      kicker: { th: "เซิร์ฟเวอร์ · สำรองข้อมูล", en: "Servers · backups" },
      title: { th: "วางระบบเซิร์ฟเวอร์ VPS และระบบสำรองข้อมูล", en: "VPS servers and the backup system" },
      metric: { value: "2", label: { th: "ระบบ production", en: "production systems" } },
      tags: ["VPS", "Docker", "nginx", "Linux", "Backup"],
      problem: {
        th: "ระบบที่หลายบริษัทใช้พร้อมกันต้องเสถียร ขึ้นของใหม่ได้บ่อย และกู้คืนได้ทันทีถ้ามีปัญหา",
        en: "A system used by several companies at once has to stay stable, take frequent releases and be recoverable right away if something breaks."
      },
      solution: {
        th: [
          "วางเซิร์ฟเวอร์ VPS สำหรับ Odoo ด้วย Docker แยกส่วนแอป ฐานข้อมูล และ reverse proxy (nginx + HTTPS)",
          "วางระบบสำรองข้อมูลอัตโนมัติทั้งฐานข้อมูลและไฟล์ และสำรองก่อนแก้ระบบทุกครั้ง",
          "ขั้นตอนขึ้นระบบ: ฐานสาธิต → ฐานทดสอบ → ฐานจริง",
          "เฝ้าระวังงานตั้งเวลาที่หยุดเงียบ ปิดหน้าจัดการฐานข้อมูลจากภายนอก และปรับขนาดเครื่องตามการใช้งาน"
        ],
        en: [
          "Set up VPS servers for Odoo with Docker, separating the app, the database and the reverse proxy (nginx + HTTPS)",
          "Automatic backups of both databases and files, plus a backup before every change",
          "Release path: demo database → test database → production",
          "Watchdog for scheduled jobs that stop silently, the database manager closed to the outside, and capacity tuned to usage"
        ]
      },
      result: {
        th: ["Odoo 14 (5 ฐาน) และ Odoo 18 ทำงานคู่กันจนถึงวันตัดระบบ"],
        en: ["Odoo 14 (5 databases) and Odoo 18 run side by side until cutover"]
      },
      details: {
        th: ["รายละเอียดเซิร์ฟเวอร์และระบบสำรองข้อมูลไม่เปิดเผยในหน้านี้ ด้วยเหตุผลด้านความปลอดภัย"],
        en: ["Server and backup specifics are left out of this page for security reasons"]
      }
    }
  ],

  apps: [
    {
      id: "hr-app",
      name: { th: "NPD HRMS — แอป HR สำหรับพนักงาน", en: "NPD HRMS — HR app for employees" },
      meta: [
        "Flutter / Dart",
        { th: "Android และ iOS · รุ่น 2.0.2", en: "Android and iOS · v2.0.2" },
        { th: "ต่อ Odoo 18 ผ่าน REST API", en: "Talks to Odoo 18 via REST API" }
      ],
      desc: {
        th: "แอปเดียวที่พนักงานทุกบริษัทในเครือใช้ลงเวลา ขอลา ขอเพิ่มเวลา ดูสลิปและเอกสารภาษี ข้อมูลเข้า Odoo ตรง และใช้คิดเงินเดือนต่อได้ทันที",
        en: "One app for staff across all group companies to clock in, request leave and time corrections, and view payslips and tax documents. Data goes straight into Odoo and feeds payroll immediately."
      },
      features: {
        th: [
          "ลงเวลาเข้า-ออกด้วยตำแหน่ง GPS ตรวจระยะจากสาขา",
          "ขอลาและขอเพิ่มเวลา แนบรูปหรือไฟล์ ย่อขนาดรูปให้อัตโนมัติ",
          "หัวหน้าอนุมัติคำขอได้ในแอป",
          "สิทธิ์การลาคงเหลือ ใบลา PDF สลิปเงินเดือน หนังสือ 50 ทวิ ใบเตือน",
          "เบิกค่ารักษาพยาบาลตามวงเงินต่อปี",
          "รองรับหลายองค์กร สีธีมตามองค์กร เข้าด้วย PIN 6 หลัก",
          "ออกแบบหน้าจอใหม่แนวพื้นขาวสะอาด แถบเมนูล่างไม่เกิน 5 ปุ่ม"
        ],
        en: [
          "Clock in/out with GPS, checked against distance from the branch",
          "Leave and time-correction requests with photo/file attachments, images resized automatically",
          "Managers approve requests in the app",
          "Leave balances, leave form PDF, payslips, 50 Tawi certificates, warnings",
          "Medical expense claims within a yearly limit",
          "Multi-organization, theme color per organization, 6-digit PIN sign-in",
          "Redesigned clean white UI with at most 5 bottom-bar buttons"
        ]
      },
      note: {
        th: "ภาพจากแอปจริงบนมือถือ Galaxy A14 ด้วยบัญชีพนักงานสาธิต (ข้อมูลทดสอบ) · เบลอแผนที่เพื่อปิดตำแหน่งจริง",
        en: "Screenshots from the real app on a Galaxy A14 using a demo employee account (test data) · map blurred to hide the real location"
      },
      shots: [
        { src: "hr-home.jpg", cap: { th: "หน้าแรก: เวลาปัจจุบัน กะวันนี้ และปุ่มลงเวลา", en: "Home: current time, today's shift and the clock-in button" } },
        { src: "hr-menu.jpg", cap: { th: "เมนูหลักและการลงเวลาล่าสุด", en: "Main menu and latest attendance" } },
        { src: "hr-checkin.jpg", cap: { th: "ลงเวลาด้วยตำแหน่งบนแผนที่", en: "Clock in with location on the map" } },
        { src: "hr-leave-form.jpg", cap: { th: "ฟอร์มขอลา เลือกวัน เวลา ประเภท แนบไฟล์", en: "Leave request: dates, times, type, attachment" } },
        { src: "hr-overtime.jpg", cap: { th: "ขอเพิ่มหรือแก้เวลาเข้า-ออกงาน", en: "Add or correct clock-in/out times" } },
        { src: "hr-leave-balance.jpg", cap: { th: "สิทธิ์การลาคงเหลือแยกตามประเภท", en: "Remaining leave by type" } },
        { src: "hr-leave-pdf.jpg", cap: { th: "ใบลา PDF ที่ Odoo สร้างให้ ดูและบันทึกในแอป", en: "Leave form PDF generated by Odoo, viewable in the app" } },
        { src: "hr-attendance.jpg", cap: { th: "ประวัติลงเวลา แจ้งเวลาสาย", en: "Attendance history with late flags" } },
        { src: "hr-profile.jpg", cap: { th: "ข้อมูลพนักงาน ใบเตือน และค่าตอบแทน", en: "Employee info, warnings and compensation" } },
        { src: "hr-theme.jpg", cap: { th: "เลือกสีธีมของแอปได้เอง", en: "Pick the app's theme color" } }
      ]
    },
    {
      id: "driver-app",
      name: { th: "NPD Logistics — แอปคนขับ", en: "NPD Logistics — driver app" },
      meta: [
        "Flutter / Dart",
        { th: "Android · รุ่น 1.2.9", en: "Android · v1.2.9" },
        { th: "ต่อระบบจองรถใน Odoo", en: "Connected to vehicle booking in Odoo" }
      ],
      desc: {
        th: "คนขับรับงานส่งของจากระบบจองรถ เปิดนำทาง ส่งตำแหน่งระหว่างทาง และปิดงานพร้อมหลักฐาน ข้อมูลเที่ยววิ่งกลับเข้า Odoo เพื่อคิดค่าเที่ยวในเงินเดือนและตรวจความผิดปกติ",
        en: "Drivers get delivery jobs from the booking system, navigate, share their location on the way and close jobs with proof. Trip data flows back into Odoo for trip pay and anomaly checks."
      },
      features: {
        th: [
          "รายการงานของฉัน เริ่มงาน และนำทางด้วย Google Maps",
          "ติดตามตำแหน่งเบื้องหลังระหว่างขนส่ง มีคิวเก็บข้อมูลเมื่อสัญญาณหลุด",
          "ปิดงานพร้อมรูปถ่ายและลายเซ็นผู้รับ",
          "ตรวจสภาพรถประจำวัน 20 รายการพร้อมรูป และดูประวัติย้อนหลัง",
          "ดูรายได้ค่าเที่ยวและประวัติการจัดส่ง",
          "แจ้งเตือนงานใหม่ และตรวจรุ่นแอปก่อนเข้าใช้"
        ],
        en: [
          "My jobs list, start job and navigate with Google Maps",
          "Background location tracking during delivery, with an offline queue when the signal drops",
          "Close jobs with photos and the recipient's signature",
          "Daily 20-point vehicle inspection with photos, plus history",
          "Trip earnings and delivery history",
          "New-job notifications and a version check before sign-in"
        ]
      },
      note: { th: "ภาพจากแอปจริงบนมือถือ เบลอชื่อคนขับและชื่อลูกค้าแล้ว", en: "Screenshots from the real app on a phone, with driver and customer names blurred" },
      shots: [
        { src: "drv-home.jpg", cap: { th: "หน้าหลัก: รายได้รอบนี้และเมนูงาน (เบลอชื่อคนขับ)", en: "Home: this cycle's earnings and job menu (driver name blurred)" } },
        { src: "drv-jobs.jpg", cap: { th: "งานของฉัน: ติดตามตำแหน่งสด ปุ่มนำทางและเสร็จสิ้น (เบลอชื่อลูกค้า)", en: "My jobs: live tracking, navigate and complete (customer blurred)" } },
        { src: "drv-inspect.jpg", cap: { th: "ตรวจสภาพรถประจำวัน 20 รายการพร้อมถ่ายรูป", en: "Daily 20-point vehicle check with photos" } },
        { src: "drv-income.jpg", cap: { th: "รายได้ค่าเที่ยวและเบี้ยเลี้ยงแยกตามรอบ", en: "Trip pay and allowances by pay cycle" } },
        { src: "drv-pin.jpg", cap: { th: "เข้าแอปด้วย PIN 6 หลัก", en: "6-digit PIN sign-in" } }
      ]
    }
  ],

  projects: [
    {
      id: "quote",
      name: { th: "เว็บคำนวณราคาขนส่งเหมาคัน", en: "Full-truckload price calculator (web)" },
      meta: [
        { th: "HTML · CSS · JavaScript ล้วน", en: "Plain HTML · CSS · JavaScript" },
        "Google Maps Routes API",
        { th: "มีชุดทดสอบสูตรราคา", en: "Unit tests for the pricing formula" }
      ],
      desc: {
        th: "หน้าเว็บให้ลูกค้าเช็กราคาส่งของเหมาคันได้เอง แยกจาก Odoo แต่ใช้สูตรคิดค่าขนส่งชุดเดียวกับระบบ ผลตรงกับใบขายจริงที่นำมาเทียบทั้ง 7 ใบ",
        en: "A page where customers price a full-truck delivery themselves. Separate from Odoo but using the same shipping formula — results matched all 7 real sales orders used for comparison."
      },
      features: {
        th: [
          "จุดรับ 1 จุด จุดส่งหลายจุด คิดระยะทางตามถนนจริง",
          "แนะนำประเภทรถ และหน้ารถพร้อมตารางค่าบริการ",
          "หน้าพื้นที่บริการพร้อมแผนที่สาขา 13 แห่ง",
          "ไม่มีฐานข้อมูล วางบนเว็บเซิร์ฟเวอร์ไหนก็ได้"
        ],
        en: [
          "One pickup, multiple drop-offs, distance by actual roads",
          "Vehicle suggestions and a fleet page with rate tables",
          "Service area page with a map of 13 branches",
          "No database — runs on any web server"
        ]
      },
      frame: "browser",
      shots: [
        { src: "web-quote.jpg", ar: 1.44, cap: { th: "หน้าคำนวณราคา", en: "Price calculator" } },
        { src: "web-fleet.jpg", ar: 1.44, cap: { th: "รถและค่าบริการ", en: "Vehicles and rates" } },
        { src: "web-area.jpg", ar: 1.44, cap: { th: "พื้นที่บริการและสาขา", en: "Service area and branches" } }
      ]
    },
    {
      id: "homehq",
      name: { th: "HomeHQ — ออฟฟิศเสมือนจริง 3D สำหรับทีมทำงานจากที่บ้าน", en: "HomeHQ — 3D virtual office for remote teams" },
      meta: [
        "TypeScript · React · Three.js",
        "Electron · Node.js · PostgreSQL · Socket.IO",
        { th: "431 commit (ต.ค.–พ.ย. 2569)", en: "431 commits (Oct–Nov 2026)" }
      ],
      link: { href: "https://homehqth.com", label: "homehqth.com" },
      desc: {
        th: "ผลิตภัณฑ์แบบเช่าใช้ (SaaS) แยกจาก Odoo: ออฟฟิศ 3D ที่สร้างตามแผนกอัตโนมัติ เดินเข้าไปคุยเป็นวง ประชุมเสียง แชร์จอ พร้อมระบบ HR ในตัว",
        en: "A subscription (SaaS) product separate from Odoo: a 3D office generated from departments — walk up to talk in groups, voice meetings, screen sharing — with HR built in."
      },
      features: {
        th: [
          "ออฟฟิศ 3D ทุกสาขา สร้างจากแผนก เลือกธีมฉากได้หลายแบบ",
          "วงสนทนาเสียง ห้องประชุมส่วนตัว แชร์จอพร้อมกันหลายคน",
          "ลงเวลา ลางาน เงินเดือน และประวัติการจ้างงาน",
          "ผู้ช่วย AI ตอบคำถามการใช้งาน เชื่อม LINE OA มี API/Webhooks และ SCIM",
          "แอป Windows/Mac (Electron) + เว็บสมัครสมาชิก + หน้าผู้ดูแลระบบ"
        ],
        en: [
          "3D office for every branch, built from departments, with several scene themes",
          "Proximity voice circles, private meeting rooms, several screen shares at once",
          "Attendance, leave, payroll and employment history",
          "AI assistant for how-to questions, LINE OA integration, API/Webhooks and SCIM",
          "Windows/Mac app (Electron) + sign-up website + admin console"
        ]
      },
      frame: "browser",
      shots: [
        { src: "homehq-hero.jpg", ar: 1.78, cap: { th: "ออฟฟิศ 3D แยกโซนตามแผนก", en: "3D office zoned by department" } },
        { src: "homehq-dashboard.jpg", ar: 1.78, cap: { th: "หน้าแรก: ลงเวลาและสถานะทีม", en: "Home: attendance and team status" } },
        { src: "homehq-hr.jpg", ar: 1.78, cap: { th: "ระบบ HR", en: "HR module" } },
        { src: "homehq-map.jpg", ar: 1.78, cap: { th: "แผนที่สาขา", en: "Branch map" } },
        { src: "homehq-avatar.jpg", ar: 1.78, cap: { th: "สตูดิโอแต่งตัวละคร", en: "Avatar studio" } }
      ]
    },
    {
      id: "kluenta",
      name: { th: "KluenTa (คลื่นตา) — แอปตรวจจับกล้องแอบถ่ายและอุปกรณ์ติดตามตัว", en: "KluenTa — hidden-camera and tracker detector" },
      meta: [
        { th: "งานเสริม ทำในเวลาว่าง", en: "Side project, built in spare time" },
        "Flutter / Dart",
        "Android · iOS",
        { th: "อยู่บน Google Play", en: "On Google Play" }
      ],
      link: { href: "https://kluenta.netlify.app", label: "kluenta.netlify.app" },
      desc: {
        th: "แอปช่วยตรวจหากล้องแอบถ่ายและอุปกรณ์ติดตามตัว เช่น ในห้องพัก ห้องน้ำ ห้องลองเสื้อ หรือในรถ ใช้สัญญาณ Wi-Fi Bluetooth เซนเซอร์แม่เหล็ก และกล้องของมือถือ พร้อมเว็บโปรโมตสองภาษา",
        en: "An app that helps find hidden cameras and trackers — in hotel rooms, restrooms, fitting rooms or cars — using Wi-Fi, Bluetooth, the magnetometer and the phone camera, with a bilingual promo website."
      },
      features: {
        th: [
          "สแกนเครือข่าย Wi-Fi หาอุปกรณ์ที่มีลักษณะเหมือนกล้อง",
          "โหมดตรวจด่วนห้องน้ำ/ห้องลองเสื้อ: ทำทีละขั้นพร้อมส่องหาเลนส์กล้อง",
          "ตรวจเครื่องติดตาม GPS แบบ AirTag / SmartTag ผ่าน Bluetooth",
          "เรดาร์สัญญาณ Wi-Fi / Bluetooth / มือถือรอบตัว และกราฟเซนเซอร์แบบสด",
          "บอกผลตามที่วัดได้จริง ไม่ใส่ค่าความปลอดภัยที่เครื่องมือวัดไม่ได้"
        ],
        en: [
          "Wi-Fi network scan for camera-like devices",
          "Quick restroom / fitting-room check, step by step, with a lens-glint finder",
          "Bluetooth detection of AirTag / SmartTag style trackers",
          "Radar of nearby Wi-Fi / Bluetooth / cell signals and live sensor graphs",
          "Honest readings only — no safety scores the phone cannot actually measure"
        ]
      },
      frame: "phone",
      shots: [
        { src: { th: "kluenta-scan-th.jpg", en: "kluenta-scan-en.jpg" }, cap: { th: "หน้าตรวจกล้องแอบถ่าย", en: "Hidden-camera scan" } },
        { src: { th: "kluenta-result-th.jpg", en: "kluenta-result-en.jpg" }, cap: { th: "ผลการสแกนเครือข่าย", en: "Network scan result" } },
        { src: { th: "kluenta-restroom-th.jpg", en: "kluenta-restroom-en.jpg" }, cap: { th: "ตรวจด่วนห้องน้ำ / ห้องลองเสื้อ", en: "Quick restroom / fitting-room check" } },
        { src: { th: "kluenta-tracker-th.jpg", en: "kluenta-tracker-en.jpg" }, cap: { th: "ตรวจเครื่องติดตาม GPS ในรถ", en: "GPS tracker check in a car" } },
        { src: { th: "kluenta-radar-th.jpg", en: "kluenta-radar-en.jpg" }, cap: { th: "เรดาร์สัญญาณรอบตัว", en: "Signal radar" } },
        { src: { th: "kluenta-live-th.jpg", en: "kluenta-live-en.jpg" }, cap: { th: "คลื่นสด: เสียงและสนามแม่เหล็ก", en: "Live waves: sound and magnetic field" } }
      ]
    },
    {
      id: "office3d",
      name: { th: "ออฟฟิศ 3D ภายใน Odoo 18", en: "3D office inside Odoo 18" },
      meta: ["Three.js · OWL", "Odoo 18"],
      desc: {
        th: "หน้าออฟฟิศ 3D ในระบบ Odoo สร้างโต๊ะตามจำนวนพนักงานจริง แบ่งโซนตามสาขาและกลุ่มโต๊ะตามแผนก อ่านข้อมูลสดทุก 60 วินาที เพิ่มหรือย้ายพนักงานแล้วออฟฟิศเปลี่ยนตามเอง",
        en: "A 3D office page inside Odoo with a desk for every real employee, zoned by branch and grouped by department. It re-reads data every 60 seconds, so adding or moving staff updates the office by itself."
      },
      features: {
        th: [
          "สถานะพนักงานสด: ว่าง ประชุม พัก ออฟไลน์",
          "นัดประชุม แชร์หน้าจอ และพิมพ์คุยในออฟฟิศได้",
          "จัดผังแผนก ย้ายสาขา และโหมดกราฟิกประหยัดสำหรับเครื่องสเปกต่ำ"
        ],
        en: [
          "Live staff status: available, in a meeting, on break, offline",
          "Book meetings, share screens and chat inside the office",
          "Department layout editor, branch switching and a low-graphics mode for older PCs"
        ]
      },
      frame: "browser",
      shots: [
        { src: "o18-office3d.jpg", ar: 1.94, v: "18", cap: { th: "สำนักงานใหญ่ในมุมกว้าง: แต่ละห้องคือแผนก (ข้อมูลจริง ใช้มุมกว้างให้ชื่ออ่านไม่ออก)", en: "Head office in wide view — each room is a department (wide angle keeps names unreadable)" } }
      ]
    },
    {
      id: "stock-count",
      name: { th: "แอปนับสต็อกด้วยกล้อง (ต้นแบบ)", en: "Camera stock counter (prototype)" },
      meta: ["Expo / React Native", "FastAPI · OpenCV"],
      desc: {
        th: "ถ่ายรูปกองเหล็กเส้นหรือท่อ แล้วนับหน้าตัดกลมอัตโนมัติ ลากกรอบเลือกพื้นที่นับได้ เก็บประวัติในเครื่อง เฟสถัดไปวางแผนเทรนโมเดล YOLO จากรูปสินค้าจริง",
        en: "Photograph a stack of rebar or pipes and count the round cross-sections automatically, with a drag-to-select area and on-device history. Next phase: train a YOLO model on real product photos."
      }
    }
  ],

  activity: {
    months: {
      th: ["พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."],
      en: ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    },
    o14: [71, 29, 38, 47, 68, 96, 92, 10],
    o18: [3, 13, 17, 2, 126, 191, 189, 18],
    note: {
      th: "จำนวน commit ใน repo Odoo 14 และ Odoo 18 ปี 2569 · ธ.ค. นับถึงวันที่ 8",
      en: "Commits in the Odoo 14 and Odoo 18 repositories, 2026 · December counted to the 8th"
    }
  },

  timeline: [
    { when: { th: "ม.ค. 2569", en: "Jan 2026" }, text: { th: "เริ่มพัฒนาแอปคนขับ (17 ม.ค.) และแอป HR (29 ม.ค.)", en: "Started the driver app (17 Jan) and the HR app (29 Jan)" } },
    { when: { th: "พ.ค. 2569", en: "May 2026" }, text: { th: "นำโค้ด Odoo 14 ทั้งหมดเข้า Git และตั้งโปรเจกต์ Odoo 18", en: "Brought all Odoo 14 code into Git and set up the Odoo 18 project" } },
    { when: { th: "ส.ค. 2569", en: "Aug 2026" }, text: { th: "วางแผนย้าย Odoo 14 → 18 เสนอผู้บริหาร · พอร์ตแกน HR ขึ้น Odoo 18 ทดสอบผ่าน 33/33", en: "Planned the Odoo 14 → 18 migration for management · ported the HR core to Odoo 18, 33/33 tests passing" } },
    { when: { th: "ก.ย. 2569", en: "Sep 2026" }, text: { th: "Odoo 18 เริ่มใช้จริง: ตัวช่วย AI-IT ตรวจสอบการโอนเงิน และตรวจความผิดปกติการจัดส่ง", en: "Odoo 18 in production: AI-IT assistant, transfer verification and delivery anomaly checks" } },
    { when: { th: "ต.ค. 2569", en: "Oct 2026" }, text: { th: "รวมลูกค้าซ้ำ 2,589 รายการ · ลงผังบัญชีรวม 5 บริษัท · เริ่มโปรเจกต์ HomeHQ", en: "Merged 2,589 duplicate customers · loaded the combined 5-company chart of accounts · started HomeHQ" } },
    { when: { th: "พ.ย. 2569", en: "Nov 2026" }, text: { th: "ยกสต๊อกจาก Odoo 14 ตามสาขา · อัปเกรดเซิร์ฟเวอร์ · เงินเดือน Odoo 18 ตรงกับระบบเดิมระดับสตางค์", en: "Imported stock from Odoo 14 by branch · server upgrade · Odoo 18 payroll matching the old system to the satang" } },
    { when: { th: "ธ.ค. 2569", en: "Dec 2026" }, text: { th: "แอป HR 2.0.2 ส่งขึ้นร้านค้า · ตัวเชื่อม MCP ชุดเขียน · เตรียมเปิดใช้ Odoo 18 เต็มรูปแบบ 1 ม.ค. 2570", en: "HR app 2.0.2 submitted to the stores · MCP write connector · preparing full Odoo 18 go-live on 1 Jan 2027" } }
  ],

  approach: [
    { icon: "chat", t: { th: "เริ่มจากคนใช้งานจริง", en: "Start with the people who use it" },
      d: { th: "คุยกับฝ่ายบัญชี HR ขนส่ง และสาขา แล้วสรุปโจทย์เป็นขั้นตอนที่ตรวจได้ก่อนลงมือเขียน", en: "Talk to accounting, HR, logistics and branch staff, then turn the request into steps that can be checked before writing code." } },
    { icon: "layers", t: { th: "ทดสอบก่อนขึ้นจริงทุกครั้ง", en: "Test before every release" },
      d: { th: "ขึ้นฐานสาธิต → ฐานทดสอบ → ฐานจริง และสำรองข้อมูลก่อนแก้ระบบทุกครั้ง", en: "Demo database → test database → production, with a backup before every change." } },
    { icon: "check", t: { th: "เทียบกับข้อมูลจริง", en: "Prove it against real data" },
      d: { th: "เทียบผลกับระบบเดิมระดับสตางค์ เช่น เงินเดือนและราคาเช่า ก่อนให้ผู้ใช้เปิดใช้", en: "Compare results with the old system to the satang — payroll, rental prices — before users switch over." } },
    { icon: "file", t: { th: "ทำเอกสารให้คนใช้ต่อได้", en: "Document it so others can run it" },
      d: { th: "คู่มือผู้ใช้ คู่มือติดตั้งสำหรับสาขา และเอกสารสรุปเป็นภาษาธุรกิจสำหรับผู้บริหาร", en: "User guides, branch installation manuals and business-language summaries for management." } },
    { icon: "sparkles", t: { th: "ใช้ AI แบบมีขั้นตอนตรวจ", en: "Use AI with checks in place" },
      d: { th: "AI ช่วยอ่านเอกสารและสรุปผล แต่การตัดสินใช้กฎที่ตรวจสอบได้ และระบบไม่ปล่อยผ่านเมื่อ AI ใช้งานไม่ได้", en: "AI reads documents and summarises, but decisions come from auditable rules, and nothing passes silently when AI is unavailable." } }
  ],

  skills: [
    { group: { th: "Odoo 14 และ 18", en: "Odoo 14 & 18" }, items: ["Python / ORM", "XML Views", "OWL / JavaScript", "QWeb", "JasperReports", "Security & Record Rules", "Multi-company / Multi-branch", "Cron", { th: "ย้ายรุ่น 14 → 18", en: "Migration 14 → 18" }] },
    { group: { th: "ข้อมูลและ API", en: "Data & APIs" }, items: ["PostgreSQL / SQL", "REST API", "XML-RPC / JSON-RPC", "SOAP", "Google Sheets API", "Google Maps Routes API"] },
    { group: { th: "แอปมือถือ", en: "Mobile" }, items: ["Flutter / Dart", "GPS & Background location", "Google Maps", "Push notification", "Google Play Console", "App Store Connect", "Codemagic CI"] },
    { group: { th: "เว็บ", en: "Web" }, items: ["TypeScript", "React", "Three.js", "Electron", "Node.js", "HTML / CSS"] },
    { group: "AI", items: ["Gemini", "DeepSeek", "Qwen", { th: "OCR ภาษาไทย", en: "Thai OCR" }, { th: "ออกแบบขั้นตอนตรวจผล AI", en: "Designing AI verification steps" }, "MCP (Claude / n8n)", "Claude Code"] },
    { group: { th: "ระบบและ DevOps", en: "Systems & DevOps" }, items: ["Docker / Compose", "nginx", "Linux server", "Git / GitHub", { th: "สำรองข้อมูลและขั้นตอน deploy", en: "Backups & release process" }] },
    { group: { th: "ความรู้ธุรกิจ", en: "Business domain" }, items: [
      { th: "VAT · หัก ณ ที่จ่าย · ภ.ง.ด. · ปิดงบ", en: "VAT · withholding tax · PND forms · year-end closing" },
      { th: "เงินเดือน · ประกันสังคม · ภาษีเงินได้", en: "Payroll · social security · income tax" },
      { th: "ธุรกิจเช่าอุปกรณ์", en: "Equipment rental business" },
      { th: "ขนส่งและค่าเที่ยวคนขับ", en: "Logistics and driver trip pay" }
    ] }
  ],

  categories: {
    ai: { th: "AI", en: "AI" },
    hr: { th: "HR & เงินเดือน", en: "HR & payroll" },
    accounting: { th: "บัญชี & ภาษี", en: "Accounting & tax" },
    sales: { th: "เช่า ขาย & ลูกค้า", en: "Rental, sales & customers" },
    logistics: { th: "ขนส่ง & คลัง", en: "Logistics & inventory" },
    forms: { th: "แบบฟอร์มเอกสาร", en: "Document templates" },
    system: { th: "ระบบ & เครื่องมือ", en: "Systems & tools" }
  }
};
