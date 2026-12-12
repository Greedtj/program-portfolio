/* Program Portfolio mockup. Names come from data.js; every number here is generated from a fixed seed. */
(function () {
  'use strict';
  var D = window.PP_DATA, MAP = window.PP_MAP;
  var YEAR = 2569, G_SPLIT = 10, Q_SPLIT = 75, PAGE = 10;
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmt = function (n) { return Math.round(n).toLocaleString('en-US'); };
  var sign = function (g) { return (g > 0 ? '+' : g < 0 ? '−' : '') + Math.abs(g) + '%'; };
  var gClass = function (g) { return g >= G_SPLIT ? 'pos' : g < 0 ? 'neg' : ''; };
  var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };
  var avg = function (a) { return a.length ? sum(a) / a.length : 0; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) {
    var a = hash(String(seed));
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  /** Split a whole number by weights so the parts add up exactly. */
  function allocate(total, weights) {
    var s = sum(weights), raw = weights.map(function (w) { return total * w / s; }), out = raw.map(Math.floor);
    var left = total - sum(out);
    raw.map(function (v, i) { return [v - out[i], i]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, left).forEach(function (p) { out[p[1]]++; });
    return out;
  }

  /* University-wide figures supplied by the university (graduates of academic year 2568; intake 2569). */
  var U = { newStudents: 6974, employment: 71.66, salary: 18891.84,
    time: [['ก่อนจบ', 41.30], ['1–2 เดือน', 25.20], ['3–6 เดือน', 28.75], ['7–9 เดือน', 2.41], ['10–12 เดือน', 0.98], ['มากกว่า 1 ปี', 1.35]],
    c5: [['Character', 'คุณลักษณะและจริยธรรม', 4.53, 0.65, '#7C4DDB'], ['Collaboration', 'การทำงานร่วมกัน', 4.46, 0.63, '#2FB58E'], ['Critical Thinking', 'การคิดอย่างมีวิจารณญาณ', 4.29, 0.65, '#3F7FE8'], ['Communication', 'การสื่อสาร', 4.09, 0.72, '#F0519B'], ['Creativity', 'ความคิดสร้างสรรค์', 4.01, 0.74, '#F59A2E']],
    scores: [['สมรรถนะที่บัณฑิตแสดงออก', 4.37, '#7C4DDB'], ['สมรรถนะที่ผู้ใช้บัณฑิตต้องการ', 4.41, '#3F7FE8'], ['ความพร้อมในการทำงานและการเป็น Community change agent', 4.28, '#2FB58E']] };

  var SEG = {
    lead: { en: 'LEAD', th: 'ก้าวนำ', desc: 'ผลักดันสู่การเป็นหลักสูตรชั้นนำ', dot: '#2F8F5B', ink: '#1F6B43', soft: '#EEF8F2', chip: '#D5EEDF',
      rule: 'เติบโต ≥ ' + G_SPLIT + '% · คุณภาพ ≥ ' + Q_SPLIT, acts: ['เพิ่มที่นั่งรับเข้า', 'ขยายความร่วมมือต่างประเทศ', 'ผลักดันสู่การรับรองมาตรฐานสากล', 'เปิดหลักสูตรสองปริญญา'] },
    grow: { en: 'GROW', th: 'เติบโต', desc: 'ลงทุนและส่งเสริมศักยภาพ', dot: '#3F6FD8', ink: '#2A52A8', soft: '#EFF4FE', chip: '#D6E3FB',
      rule: 'เติบโต ≥ ' + G_SPLIT + '% · คุณภาพ < ' + Q_SPLIT, acts: ['เพิ่มอัตราอาจารย์', 'ลงทุนห้องปฏิบัติการ', 'จับคู่พันธมิตรภาคอุตสาหกรรม', 'เร่งยกระดับผลลัพธ์การเรียนรู้'] },
    sustain: { en: 'SUSTAIN', th: 'รักษาความเข้มแข็ง', desc: 'รักษาเสถียรภาพและประสิทธิภาพ', dot: '#B98F1F', ink: '#836308', soft: '#FCF7E8', chip: '#F3E6BD',
      rule: 'เติบโต < ' + G_SPLIT + '% · คุณภาพ ≥ ' + Q_SPLIT, acts: ['คงแผน ปรับรายวิชาให้ทันสมัย', 'เพิ่มสหกิจศึกษา', 'เพิ่มรายวิชาด้านดิจิทัล', 'คงแผนการรับ'] },
    transform: { en: 'TRANSFORM', th: 'ปรับเปลี่ยน', desc: 'ทบทวนและปรับรูปแบบการดำเนินงาน', dot: '#C8554F', ink: '#9E3530', soft: '#FDF1F0', chip: '#F6D5D3',
      rule: 'เติบโต < ' + G_SPLIT + '% · คุณภาพ < ' + Q_SPLIT, acts: ['ทบทวนและปรับปรุงหลักสูตร', 'ปรับรูปแบบการจัดการเรียนการสอน', 'บูรณาการกับหลักสูตรใกล้เคียง', 'ทบทวนแผนการรับ'] }
  };
  var KEYS = ['lead', 'grow', 'sustain', 'transform'];
  var segVars = function (k) { var s = SEG[k]; return '--c:' + s.dot + ';--ink-c:' + s.ink + ';--soft-c:' + s.soft + ';--chip-c:' + s.chip; };
  var segChip = function (k) { var s = SEG[k]; return '<span class="chipseg" style="background:' + s.chip + ';color:' + s.ink + '"><i style="background:' + s.dot + '"></i>' + s.en + '</span>'; };
  var WEIGHTS = [['อัตราการคงอยู่', 25], ['ภาวะการมีงานทำ', 25], ['ความพึงพอใจผู้เรียน', 20], ['คุณวุฒิอาจารย์', 15], ['ผลประเมินหลักสูตร', 15]];

  /* ---------- regions (totals are given; provinces and schools are split by weight) ---------- */
  var REGION_COLOR = { north: '#4B2FD6', northeast: '#8463E6', central: '#A98BEF', west: '#4E97E6', east: '#6FAEEC', south: '#8FC3F2' };
  var REGIONS = D.regions.map(function (r) {
    var counts = allocate(r.total, r.provinces.map(function (p) { return p.w; }));
    var provinces = r.provinces.map(function (p, i) {
      var rnd = rng('school' + p.en), total = counts[i];
      var named = Math.round(total * (0.64 + rnd() * 0.18));
      var parts = allocate(named, p.schools.map(function (_, j) { return p.schools.length - j + rnd() * 1.6; }));
      var schools = p.schools.map(function (n, j) { return { name: 'โรงเรียน' + n, n: parts[j] }; }).filter(function (s) { return s.n >= 5; });
      schools.sort(function (a, b) { return b.n - a.n; });
      return { en: p.en, th: p.th, n: total, region: r.id, schools: schools, others: total - sum(schools.map(function (s) { return s.n; })) };
    }).sort(function (a, b) { return b.n - a.n; });
    return { id: r.id, name: r.name, total: r.total, color: REGION_COLOR[r.id], provinces: provinces };
  });
  var PROV = {}; REGIONS.forEach(function (r) { r.provinces.forEach(function (p) { PROV[p.en] = p; }); });
  var REGION = {}; REGIONS.forEach(function (r) { REGION[r.id] = r; });
  var TOTAL_STUDENTS = sum(REGIONS.map(function (r) { return r.total; })) + D.foreign;

  /* ---------- programmes ---------- */
  var P = D.programmes.map(function (p, order) {
    var r = rng(p[0]);
    var quality = Math.round(58 + (r() + r() + r()) / 3 * 42);
    var growth = clamp(Math.round(-38 + (r() + r()) / 2 * 80 + (quality - 76) * 0.2 + (r() < 0.12 ? 16 : 0)), -28, 48);
    var seg = growth >= G_SPLIT ? (quality >= Q_SPLIT ? 'lead' : 'grow') : (quality >= Q_SPLIT ? 'sustain' : 'transform');
    var hasGrads = p[4].indexOf('หลักสูตรใหม่') !== 0;
    return { code: p[0], name: p[1], degree: p[2], fac: String(p[3]), faculty: D.faculties[p[3]], edition: p[4], full: p[5], quality: quality, growth: growth, seg: seg,
      raw: 150 + Math.pow(r(), 2.1) * 900,
      retention: clamp(Math.round(58 + quality * 0.38 + r() * 6), 62, 98),
      emp: hasGrads ? clamp(Math.round(26.5 + quality * 0.5 + r() * 12), 40, 97) : null,
      sat: clamp(2.6 + quality / 50 + r() * 0.3, 3.2, 4.8),
      action: SEG[seg].acts[Math.floor(r() * 4)], order: order };
  });
  allocate(TOTAL_STUDENTS, P.map(function (p) { return p.raw; })).forEach(function (n, i) { P[i].students = n; });
  allocate(U.newStudents, P.map(function (p) { return p.students * (1 + p.growth / 300); })).forEach(function (n, i) { P[i].intake = n; });
  P.forEach(function (p, i) { p.rank = i + 1; }); // table order follows the university's public list
  P.slice().sort(function (a, b) { return b.quality - a.quality || b.students - a.students; }).forEach(function (p, i) { p.qrank = i + 1; });
  var BY_CODE = {}; P.forEach(function (p) { BY_CODE[p.code] = p; });
  var link = function (p) { return '#/programme/' + encodeURIComponent(p.code); };

  function summarise(list) {
    var total = sum(list.map(function (p) { return p.students; }));
    return KEYS.map(function (k) {
      var ps = list.filter(function (p) { return p.seg === k; }), st = sum(ps.map(function (p) { return p.students; }));
      return { k: k, count: ps.length, students: st, share: total ? st / total * 100 : 0,
        quality: ps.length ? avg(ps.map(function (p) { return p.quality; })).toFixed(1) : '–',
        growth: ps.length ? Math.round(avg(ps.map(function (p) { return p.growth; }))) : null };
    });
  }

  var state = { fac: '', seg: 'all', page: 1, q: '', dfac: '', region: 'north', prov: 'Phayao' };
  var facOptions = function (sel) {
    return '<option value="">ทุกคณะ</option>' + D.faculties.map(function (name, i) {
      return '<option value="' + i + '"' + (String(i) === sel ? ' selected' : '') + '>' + esc(name) + '</option>';
    }).join('');
  };
  var track = function (pct, color) { return '<div class="track"><i style="width:' + clamp(pct, 0, 100).toFixed(1) + '%' + (color ? ';background:' + color : '') + '"></i></div>'; };

  /* ---------- sidebar ---------- */
  function side() {
    var segs = summarise(P);
    $('#nav-count').textContent = P.length;
    $('#side-mini').innerHTML = '<div class="mini-head"><span>สถานะพอร์ต ' + YEAR + '</span><span>' + P.length + ' หลักสูตร</span></div>'
      + '<div class="mini-bar">' + segs.map(function (s) { return '<div style="width:' + s.count / P.length * 100 + '%;background:' + SEG[s.k].chip + '"></div>'; }).join('') + '</div>'
      + '<div class="mini-grid">' + segs.map(function (s) { return '<div><i style="background:' + SEG[s.k].chip + '"></i><span>' + SEG[s.k].en + '</span><b class="num">' + s.count + '</b></div>'; }).join('') + '</div>';
  }

  /* ---------- dashboard ---------- */
  function dashList() { return state.fac ? P.filter(function (p) { return p.fac === state.fac; }) : P; }

  function dashboard() {
    var list = dashList(), segs = summarise(list), emps = list.filter(function (p) { return p.emp !== null; });
    var total = sum(list.map(function (p) { return p.students; }));
    $('#top-tools').innerHTML = '<label for="f-fac">คณะ</label><select id="f-fac" class="field">' + facOptions(state.fac) + '</select>';
    var kpis = '<div class="kpis">'
      + '<div class="kpi hero"><div class="l">ดัชนีคุณภาพเฉลี่ย</div><div class="v">' + avg(list.map(function (p) { return p.quality; })).toFixed(1) + '<small> / 100</small></div><div class="s">เกณฑ์ผ่าน ' + Q_SPLIT + ' · ต่ำกว่าเกณฑ์ ' + list.filter(function (p) { return p.quality < Q_SPLIT; }).length + ' หลักสูตร</div></div>'
      + '<div class="kpi"><div class="l">ผู้เรียนรวม</div><div class="v">' + fmt(total) + '<small> คน</small></div><div class="s">' + (state.fac ? 'ทุกชั้นปี ' + list.length + ' หลักสูตร' : 'นิสิตใหม่ ' + fmt(U.newStudents) + ' คน สูงที่สุดในรอบ 7 ปี') + '</div></div>'
      + '<div class="kpi"><div class="l">อัตราการคงอยู่</div><div class="v">' + avg(list.map(function (p) { return p.retention; })).toFixed(1) + '%</div><div class="s">เฉลี่ยทุกหลักสูตร</div></div>'
      + '<div class="kpi"><div class="l">ภาวะการมีงานทำ</div><div class="v">' + (!state.fac ? U.employment.toFixed(2) + '%' : emps.length ? avg(emps.map(function (p) { return p.emp; })).toFixed(1) + '%' : '–') + '</div><div class="s">ภายใน 1 ปี · ' + emps.length + ' หลักสูตรที่มีผู้จบ</div></div>'
      + '<div class="kpi"><div class="l">ความพึงพอใจผู้เรียน</div><div class="v">' + avg(list.map(function (p) { return p.sat; })).toFixed(2) + '<small> / 5</small></div><div class="s">แบบประเมินปลายภาค</div></div></div>';

    var cards = '<div class="segs">' + segs.map(function (s) {
      var g = SEG[s.k];
      return '<div class="seg" style="' + segVars(s.k) + '"><div class="seg-top"><div><div class="seg-en">' + g.en + '</div><div class="seg-th">' + g.th + '</div></div><span class="small muted">' + s.count + ' หลักสูตร</span></div>'
        + '<div class="seg-big"><b class="num">' + fmt(s.students) + '</b><span class="small muted">คน · ' + s.share.toFixed(1) + '% ของผู้เรียน</span></div>'
        + '<div class="pair"><div><div class="l">ดัชนีคุณภาพ</div><div class="v">' + s.quality + '</div></div><div><div class="l">การเติบโต</div><div class="v ' + (s.growth === null ? '' : gClass(s.growth)) + '">' + (s.growth === null ? '–' : sign(s.growth)) + '</div></div></div>'
        + '<div class="seg-act">แนวทาง: ' + g.desc + '</div></div>';
    }).join('') + '</div>';

    var GMIN = -30, GMAX = 50, xs = (G_SPLIT - GMIN) / (GMAX - GMIN) * 100, ys = (100 - Q_SPLIT) / 60 * 100;
    var ql = function (k, pos) {
      var s = segs[KEYS.indexOf(k)];
      return '<div class="ql" style="' + pos + '"><b class="t" style="color:' + SEG[k].ink + '">' + SEG[k].en + ' · ' + SEG[k].th + '</b><b>' + s.count + '</b> หลักสูตร' + (s.growth === null ? '' : ' · เติบโต <b class="' + gClass(s.growth) + '">' + sign(s.growth) + '</b>') + '</div>';
    };
    var matrix = '<section class="card grow3"><div class="card-h"><h3>เมทริกซ์พอร์ตหลักสูตร</h3><span class="hint">ขนาดวงกลม = จำนวนผู้เรียน · ตัวเลข = ลำดับในตาราง · กดเพื่อดูรายละเอียด</span></div>'
      + '<div class="matrix-wrap"><div class="matrix">'
      + '<div class="q" style="left:0;top:0;width:' + xs + '%;height:' + ys + '%;background:' + SEG.sustain.soft + '"></div>'
      + '<div class="q" style="left:' + xs + '%;top:0;right:0;height:' + ys + '%;background:' + SEG.lead.soft + '"></div>'
      + '<div class="q" style="left:0;top:' + ys + '%;width:' + xs + '%;bottom:0;background:' + SEG.transform.soft + '"></div>'
      + '<div class="q" style="left:' + xs + '%;top:' + ys + '%;right:0;bottom:0;background:' + SEG.grow.soft + '"></div>'
      + '<div class="q" style="left:' + xs + '%;top:0;bottom:0;border-left:1px dashed #A3A3A3"></div><div class="q" style="left:0;right:0;top:' + ys + '%;border-top:1px dashed #A3A3A3"></div>'
      + ql('sustain', 'left:10px;top:8px') + ql('lead', 'right:10px;top:8px;text-align:right') + ql('transform', 'left:10px;bottom:8px') + ql('grow', 'right:10px;bottom:8px;text-align:right')
      + list.map(function (p) {
        var size = Math.round(15 + Math.sqrt(p.students) * 0.55);
        return '<a class="dot" href="' + link(p) + '" data-tip="p:' + p.code + '" aria-label="' + esc(p.name + ' ผู้เรียน ' + fmt(p.students) + ' คุณภาพ ' + p.quality + ' เติบโต ' + sign(p.growth)) + '" style="left:' + ((p.growth - GMIN) / (GMAX - GMIN) * 100).toFixed(1) + '%;bottom:' + ((p.quality - 40) / 60 * 100).toFixed(1) + '%;width:' + size + 'px;height:' + size + 'px;background:' + SEG[p.seg].dot + '">' + p.rank + '</a>';
      }).join('')
      + '<span class="axis-y" style="top:-8px">100</span><span class="axis-y" style="top:calc(' + ys + '% - 8px);font-weight:600;color:#404040">' + Q_SPLIT + '</span><span class="axis-y" style="bottom:-8px">40</span></div>'
      + '<div class="axis-x"><span class="neg">' + GMIN + '%</span><span>+' + G_SPLIT + '% (เกณฑ์)</span><span class="pos" style="font-weight:600">+' + GMAX + '%</span></div>'
      + '<div class="axis-note"><span>แกนตั้ง: ดัชนีคุณภาพ (เกณฑ์ ' + Q_SPLIT + ')</span><span>แกนนอน: อัตราเติบโตของผู้เรียน 3 ปี</span></div></div></section>';

    var pick = function (k, sorter, n) { return list.filter(function (p) { return p.seg === k; }).sort(sorter).slice(0, n); };
    var issues = pick('transform', function (a, b) { return a.quality - b.quality; }, 2).map(function (p) { return [p, 'ภายใน มี.ค. ' + (YEAR + 1), 'ดัชนีคุณภาพ ' + p.quality + ' ต่ำกว่าเกณฑ์ ผู้เรียน ' + sign(p.growth) + ' ใน 3 ปี']; })
      .concat(pick('lead', function (a, b) { return b.growth - a.growth; }, 1).map(function (p) { return [p, 'รอบรับสมัคร ' + (YEAR + 1), 'เติบโต ' + sign(p.growth) + ' และดัชนีคุณภาพ ' + p.quality + ' ผ่านเกณฑ์']; }))
      .concat(pick('grow', function (a, b) { return b.growth - a.growth; }, 1).map(function (p) { return [p, 'งบประมาณ ' + (YEAR + 1), 'เติบโต ' + sign(p.growth) + ' แต่ดัชนีคุณภาพ ' + p.quality + ' ยังไม่ถึงเกณฑ์']; }));
    var decisions = '<section class="card grow2"><div class="card-h"><h3>ประเด็นที่ต้องตัดสินใจ</h3><span class="mock">' + issues.length + ' รายการ</span></div><div class="card-b stack">'
      + (issues.length ? issues.map(function (it) {
        var p = it[0];
        return '<a class="decide" href="' + link(p) + '" style="' + segVars(p.seg) + '"><div class="k"><span>' + SEG[p.seg].en + ' · ' + SEG[p.seg].th + '</span><span>' + it[1] + '</span></div><div class="n">#' + p.rank + ' ' + esc(p.name) + '</div><div class="small muted">' + it[2] + '</div><div class="p">ข้อเสนอ: ' + esc(p.action) + '</div></a>';
      }).join('') : '<p class="muted small">ไม่มีประเด็นในคณะนี้</p>') + '</div></section>';

    var now = segs.map(function (s) { return s.share; }), drift = [-2.6, -1.4, 1.2, 2.8];
    var mixRows = [4, 3, 2, 1, 0].map(function (back) {
      var v = now.map(function (x, i) { return Math.max(0, x + drift[i] * back); }), t = sum(v) || 1;
      return { year: YEAR - back, v: v.map(function (x) { return x / t * 100; }) };
    });
    var mix = '<section class="card grow3"><div class="card-h"><h3>สัดส่วนผู้เรียนตามกลุ่ม · 5 ปี</h3><div class="legend">' + KEYS.map(function (k) { return '<span><i style="background:' + SEG[k].dot + '"></i>' + SEG[k].en + '</span>'; }).join('') + '</div></div><div class="card-b stack">'
      + mixRows.map(function (m) {
        return '<div class="mixrow"><span class="y num">' + m.year + '</span><div class="mixbar">' + m.v.map(function (x, i) { return x > 0 ? '<div style="width:' + x.toFixed(1) + '%;background:' + SEG[KEYS[i]].dot + '">' + (x >= 9 ? Math.round(x) + '%' : '') + '</div>' : ''; }).join('') + '</div></div>';
      }).join('')
      + '<p class="small muted">สัดส่วนผู้เรียนในกลุ่ม ' + SEG.lead.en + ' เพิ่มจาก ' + Math.round(mixRows[0].v[0]) + '% เป็น ' + Math.round(mixRows[4].v[0]) + '% ใน 5 ปี ส่วนกลุ่ม ' + SEG.transform.en + ' ลดจาก ' + Math.round(mixRows[0].v[3]) + '% เหลือ ' + Math.round(mixRows[4].v[3]) + '%</p></div></section>';

    var criteria = '<section class="card grow2"><div class="card-h"><h3>เกณฑ์การจัดกลุ่ม</h3></div><div class="card-b stack"><div class="crit">'
      + KEYS.map(function (k) { return '<div style="background:' + SEG[k].soft + '"><b style="color:' + SEG[k].ink + '">' + SEG[k].en + ' · ' + SEG[k].th + '</b><br>' + SEG[k].rule + '</div>'; }).join('') + '</div>'
      + '<div class="small" style="font-weight:600;margin-top:4px">ดัชนีคุณภาพ (0–100) คำนวณจาก</div>'
      + WEIGHTS.map(function (w) { return '<div class="wrow"><span class="n">' + w[0] + '</span>' + track(w[1] * 4) + '<span class="p num">' + w[1] + '%</span></div>'; }).join('') + '</div></section>';

    $('#view').innerHTML = '<div class="pagehead"><div><h2>ภาพรวมพอร์ตหลักสูตร</h2><p>ปีการศึกษา ' + YEAR + ' · ' + (state.fac ? esc(D.faculties[state.fac]) : 'ทุกคณะ') + ' · ' + list.length + ' หลักสูตรระดับปริญญาตรี</p></div></div>'
      + kpis + cards + '<div class="row">' + matrix + decisions + '</div><div class="row">' + mix + criteria + '</div><section class="card" id="tbl"></section>';
    table();
  }

  function table() {
    var list = dashList(), rows = state.seg === 'all' ? list : list.filter(function (p) { return p.seg === state.seg; });
    var pages = Math.max(1, Math.ceil(rows.length / PAGE));
    state.page = clamp(state.page, 1, pages);
    var shown = rows.slice((state.page - 1) * PAGE, state.page * PAGE);
    var chips = [['all', 'ทั้งหมด', list.length]].concat(KEYS.map(function (k) { return [k, SEG[k].en, list.filter(function (p) { return p.seg === k; }).length]; }));
    $('#tbl').innerHTML = '<div class="card-h"><h3>ผลการดำเนินงานรายหลักสูตร</h3><div class="chips" role="group" aria-label="กรองตามกลุ่ม">'
      + chips.filter(function (c) { return c[2] > 0; }).map(function (c) { return '<button type="button" class="chip" data-seg="' + c[0] + '" aria-pressed="' + (c[0] === state.seg) + '">' + c[1] + ' (' + c[2] + ')</button>'; }).join('') + '</div></div>'
      + '<div class="tablewrap"><table style="min-width:1040px"><thead><tr><th>#</th><th>หลักสูตร</th><th>กลุ่ม</th><th class="r">ผู้เรียน</th><th class="r">เติบโต 3 ปี</th><th class="r">คงอยู่</th><th class="r">มีงานทำ</th><th class="r">พึงพอใจ</th><th>ดัชนีคุณภาพ</th><th>ข้อเสนอการจัดการ</th></tr></thead><tbody>'
      + shown.map(function (p) {
        return '<tr class="link" data-go="' + link(p) + '"><td class="rank">' + String(p.rank).padStart(2, '0') + '</td><td><a class="pn" href="' + link(p) + '">' + esc(p.name) + '</a><div class="sub">' + esc(p.faculty) + '</div></td><td>' + segChip(p.seg) + '</td>'
          + '<td class="r num">' + fmt(p.students) + '</td><td class="r num ' + gClass(p.growth) + '" style="font-weight:600">' + sign(p.growth) + '</td><td class="r num">' + p.retention + '%</td>'
          + '<td class="r num">' + (p.emp === null ? '<span class="tiny muted">ยังไม่มีผู้จบ</span>' : p.emp + '%') + '</td><td class="r num">' + p.sat.toFixed(1) + '</td>'
          + '<td><div class="qbar">' + track(p.quality, SEG[p.seg].dot) + '<b class="num"' + (p.quality < Q_SPLIT ? ' style="color:#9E3530"' : '') + '>' + p.quality + '</b></div></td><td class="small">' + esc(p.action) + '</td></tr>';
      }).join('') + '</tbody></table></div>' + pager(rows.length, pages);
  }

  function pager(count, pages) {
    var from = (state.page - 1) * PAGE + 1, to = Math.min(count, state.page * PAGE), b = '';
    for (var i = 1; i <= pages; i++) b += '<button type="button" data-page="' + i + '"' + (i === state.page ? ' aria-current="page"' : '') + '>' + i + '</button>';
    return '<div class="pager"><span>แสดง ' + from + '–' + to + ' จาก ' + count + ' หลักสูตร</span>' + (pages > 1 ? '<div>' + b + '</div>' : '') + '</div>';
  }

  /* ---------- deep dive: list ---------- */
  function programmes() {
    $('#top-tools').innerHTML = '';
    $('#view').innerHTML = '<div class="pagehead"><div><h2>Program Deep Dive</h2><p>เลือกหลักสูตรเพื่อดูรายละเอียด · ' + P.length + ' หลักสูตรระดับปริญญาตรี</p></div></div>'
      + '<section class="card"><div class="card-h"><input id="p-q" class="field search" type="search" placeholder="ค้นหาชื่อหลักสูตรหรือคณะ" aria-label="ค้นหาชื่อหลักสูตรหรือคณะ" value="' + esc(state.q) + '"><select id="p-fac" class="field" aria-label="คณะ">' + facOptions(state.dfac) + '</select></div><div id="plist"></div></section>';
    plist();
  }
  function plist() {
    var q = state.q.trim().toLowerCase();
    var rows = P.filter(function (p) { return (!state.dfac || p.fac === state.dfac) && (!q || (p.full + ' ' + p.faculty).toLowerCase().indexOf(q) >= 0); })
      .sort(function (a, b) { return a.order - b.order; });
    $('#plist').innerHTML = rows.length ? '<div class="tablewrap"><table style="min-width:760px"><thead><tr><th>หลักสูตร</th><th>คณะ</th><th>กลุ่ม</th><th class="r">ผู้เรียน</th><th class="r">เติบโต 3 ปี</th><th>ดัชนีคุณภาพ</th></tr></thead><tbody>'
      + rows.map(function (p) {
        return '<tr class="link" data-go="' + link(p) + '"><td><a class="pn" href="' + link(p) + '">' + esc(p.name) + '</a><div class="sub">' + esc(p.degree) + '</div></td><td class="small">' + esc(p.faculty) + '</td><td>' + segChip(p.seg) + '</td><td class="r num">' + fmt(p.students) + '</td><td class="r num ' + gClass(p.growth) + '" style="font-weight:600">' + sign(p.growth) + '</td><td><div class="qbar">' + track(p.quality, SEG[p.seg].dot) + '<b class="num">' + p.quality + '</b></div></td></tr>';
      }).join('') + '</tbody></table></div><div class="pager"><span>' + rows.length + ' หลักสูตร</span></div>' : '<p class="empty">ไม่พบหลักสูตรที่ตรงกับคำค้น</p>';
  }

  /* ---------- deep dive: one programme ---------- */
  function barsSvg(labels, series) {
    var W = 560, H = 210, L = 40, B = 26, T = 10, max = Math.max.apply(null, series.map(function (s) { return Math.max.apply(null, s.v); })) * 1.1;
    var gw = (W - L - 8) / labels.length, bw = Math.min(26, (gw - 14) / series.length), out = '';
    [0, 0.5, 1].forEach(function (f) { var y = T + (H - T - B) * (1 - f); out += '<line x1="' + L + '" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="#E4E4E4"/><text x="' + (L - 6) + '" y="' + (y + 4) + '" text-anchor="end" font-size="10" fill="#525252">' + fmt(max * f) + '</text>'; });
    labels.forEach(function (lab, i) {
      var x0 = L + gw * i + (gw - bw * series.length) / 2;
      series.forEach(function (s, j) {
        var h = (H - T - B) * s.v[i] / max;
        out += '<rect x="' + (x0 + bw * j).toFixed(1) + '" y="' + (H - B - h).toFixed(1) + '" width="' + (bw - 3).toFixed(1) + '" height="' + h.toFixed(1) + '" rx="3" fill="' + s.c + '"><title>' + s.n + ' ' + lab + ': ' + fmt(s.v[i]) + '</title></rect>';
      });
      out += '<text x="' + (L + gw * i + gw / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="#404040">' + lab + '</text>';
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="กราฟแท่ง">' + out + '</svg>';
  }
  function lineSvg(labels, values, color) {
    var W = 420, H = 180, L = 40, B = 26, T = 22, lo = Math.floor((Math.min.apply(null, values) - 6) / 10) * 10, hi = Math.min(100, Math.ceil((Math.max.apply(null, values) + 4) / 10) * 10);
    var x = function (i) { return L + 24 + (W - L - 48) * i / (labels.length - 1); }, y = function (v) { return T + (H - T - B) * (1 - (v - lo) / (hi - lo)); };
    var out = [lo, (lo + hi) / 2, hi].map(function (v) { return '<line x1="' + L + '" x2="' + W + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#E4E4E4"/><text x="' + (L - 6) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="10" fill="#525252">' + v + '%</text>'; }).join('');
    out += '<polyline fill="none" stroke="' + color + '" stroke-width="2.5" stroke-linejoin="round" points="' + values.map(function (v, i) { return x(i).toFixed(1) + ',' + y(v).toFixed(1); }).join(' ') + '"/>';
    values.forEach(function (v, i) { out += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(v).toFixed(1) + '" r="4" fill="#fff" stroke="' + color + '" stroke-width="2"/><text x="' + x(i).toFixed(1) + '" y="' + (y(v) - 9).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="600" fill="#171717">' + v + '%</text><text x="' + x(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" fill="#404040">' + labels[i] + '</text>'; });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="กราฟเส้น">' + out + '</svg>';
  }

  function detail(code) {
    var p = BY_CODE[code];
    if (!p) { location.hash = '#/programmes'; return; }
    var r = rng('detail' + p.code), s = SEG[p.seg], years = [YEAR - 4, YEAR - 3, YEAR - 2, YEAR - 1, YEAR];
    $('#top-tools').innerHTML = '';
    var e69 = p.intake, rate = Math.pow(1 + p.growth / 100, 1 / 3);
    var enrolled = years.map(function (_, i) { return Math.max(8, Math.round(e69 / Math.pow(rate, 4 - i) * (0.95 + r() * 0.1))); });
    var plan = Math.ceil(e69 / clamp(0.55 + p.quality / 200 + p.growth / 150, 0.45, 1) / 5) * 5;
    var ratio = clamp(1.5 + p.growth / 18 + r() * 0.8, 1.1, 5.2);
    var applicants = enrolled.map(function (n, i) { return Math.round(n * ratio * (0.85 + i * 0.04 + r() * 0.1)); });
    var rounds = ['รอบ 1 Portfolio', 'รอบ 2 Quota', 'รอบ 3 Admission', 'รอบ 4 Direct Admission'];
    var rApp = allocate(applicants[4], [30 + r() * 15, 28 + r() * 14, 22 + r() * 12, 6 + r() * 8]), rEnr = allocate(enrolled[4], [34 + r() * 14, 30 + r() * 12, 20 + r() * 10, 5 + r() * 7]);
    var keep = p.retention / 100, levels = allocate(p.students, [enrolled[4], enrolled[3] * keep, enrolled[2] * keep * 0.96, enrolled[1] * keep * 0.93]);
    var origin = allocate(p.students, REGIONS.map(function (g) { return g.total * (0.7 + r() * 0.6); }).concat([D.foreign * (r() * 2)]));
    var staff = Math.max(5, Math.round(p.students / (14 + r() * 14))), ranks = allocate(staff, [0.3 + r() * 1.2, 2 + r() * 3 * p.quality / 80, 5 + r() * 4, 6 + r() * 6]);
    var comps = WEIGHTS.map(function () { return clamp(p.quality + Math.round((r() - 0.5) * 18), 40, 99); });
    var skills = ['การคิดเชิงวิเคราะห์', 'ความรู้ด้าน AI และข้อมูล', 'ความคิดสร้างสรรค์', 'ภาวะผู้นำและการทำงานร่วมกัน', 'การเรียนรู้ตลอดชีวิต', 'ทักษะดิจิทัล']
      .map(function (n) { return [n, clamp(Math.round(p.quality - 22 + r() * 40), 18, 98)]; }).sort(function (a, b) { return b[1] - a[1]; });
    var stat = function (l, v) { return '<div class="stat"><div class="l">' + l + '</div><div class="v">' + v + '</div></div>'; };
    var bar = function (n, v, max, text, color) { return '<div class="barrow"><span>' + esc(n) + '</span>' + track(v / max * 100, color) + '<b class="num">' + text + '</b></div>'; };

    var outcomes;
    if (p.emp === null) outcomes = '<p class="muted small">หลักสูตรเปิดใหม่ ยังไม่มีผู้สำเร็จการศึกษา จึงยังไม่มีข้อมูลภาวะการมีงานทำ</p>';
    else {
      var trend = years.map(function (_, i) { return clamp(p.emp - (4 - i) * Math.round(p.growth / 14) + Math.round((r() - 0.5) * 5), 45, 99); }); trend[4] = p.emp;
      outcomes = '<div class="row"><div class="grow1"><div class="statgrid">' + stat('มีงานทำภายใน 1 ปี', p.emp + '%') + stat('เงินเดือนเฉลี่ย', fmt(12800 + p.quality * 60 + r() * 2600) + ' บ.') + stat('ทำงานตรงสาขา', clamp(Math.round(p.emp - 14 + r() * 12), 35, 97) + '%') + stat('ศึกษาต่อ', Math.round(3 + r() * 14) + '%') + '</div></div>'
        + '<div class="grow1"><div class="small muted" style="margin-bottom:4px">อัตราการมีงานทำของบัณฑิต 5 รุ่น</div>' + lineSvg(years.map(function (y) { return y - 1; }), trend, s.dot) + '</div></div>';
    }

    $('#view').innerHTML = '<a class="back" href="#/programmes">← หลักสูตรทั้งหมด</a>'
      + '<div class="ddhead"><div><h2>' + esc(p.name) + '</h2><p class="muted">' + esc(p.degree) + ' · ' + esc(p.faculty) + '</p></div><div>' + segChip(p.seg) + '</div></div>'
      + '<div class="kpis"><div class="kpi hero"><div class="l">ดัชนีคุณภาพ</div><div class="v">' + p.quality + '<small> / 100</small></div><div class="s">เกณฑ์ผ่าน ' + Q_SPLIT + ' · อันดับ ' + p.qrank + ' จาก ' + P.length + '</div></div>'
      + '<div class="kpi"><div class="l">ผู้เรียน</div><div class="v">' + fmt(p.students) + '<small> คน</small></div><div class="s">ทุกชั้นปี ปีการศึกษา ' + YEAR + '</div></div>'
      + '<div class="kpi"><div class="l">เติบโต 3 ปี</div><div class="v ' + gClass(p.growth) + '">' + sign(p.growth) + '</div><div class="s">เกณฑ์ ' + G_SPLIT + '%</div></div>'
      + '<div class="kpi"><div class="l">อัตราการคงอยู่</div><div class="v">' + p.retention + '%</div><div class="s">ชั้นปีที่ 1 ขึ้นปีที่ 2</div></div>'
      + '<div class="kpi"><div class="l">ความพึงพอใจผู้เรียน</div><div class="v">' + p.sat.toFixed(2) + '<small> / 5</small></div><div class="s">แบบประเมินปลายภาค</div></div></div>'
      + '<div class="advice" style="' + segVars(p.seg) + '"><div class="k">' + s.en + ' · ' + s.th + ' — ' + s.desc + '</div><div class="t">ข้อเสนอการจัดการ: ' + esc(p.action) + '</div></div>'
      + '<section class="card"><div class="card-h"><h3>ข้อมูลทั่วไป</h3></div><div class="card-b"><dl class="facts"><div><dt>ชื่อหลักสูตร</dt><dd>' + esc(p.full) + '</dd></div><div><dt>คณะ</dt><dd>' + esc(p.faculty) + '</dd></div><div><dt>ฉบับ</dt><dd>' + esc(p.edition) + '</dd></div><div><dt>ระดับ</dt><dd>ปริญญาตรี</dd></div></dl></div></section>'
      + '<div class="row"><section class="card grow3"><div class="card-h"><h3>การรับเข้า · 5 ปี</h3><div class="legend"><span><i style="background:#D4CEFF"></i>แผนรับ</span><span><i style="background:#6149FE"></i>ผู้สมัคร</span><span><i style="background:#FD78D8"></i>รายงานตัว</span></div></div><div class="card-b">'
      + barsSvg(years, [{ n: 'แผนรับ', c: '#D4CEFF', v: years.map(function () { return plan; }) }, { n: 'ผู้สมัคร', c: '#6149FE', v: applicants }, { n: 'รายงานตัว', c: '#FD78D8', v: enrolled }]) + '</div></section>'
      + '<section class="card grow2"><div class="card-h"><h3>การรับสมัครตามรอบ · ปี ' + YEAR + '</h3></div><div class="tablewrap"><table><thead><tr><th>รอบ</th><th class="r">ผู้สมัคร</th><th class="r">รายงานตัว</th></tr></thead><tbody>'
      + rounds.map(function (n, i) { return '<tr><td>' + n + '</td><td class="r num">' + fmt(rApp[i]) + '</td><td class="r num">' + fmt(rEnr[i]) + '</td></tr>'; }).join('')
      + '<tr><td><b>รวม</b></td><td class="r num"><b>' + fmt(applicants[4]) + '</b></td><td class="r num"><b>' + fmt(enrolled[4]) + '</b></td></tr></tbody></table></div><p class="note">แผนรับ ' + fmt(plan) + ' คน · รับได้ ' + Math.round(enrolled[4] / plan * 100) + '% ของแผน · ผู้สมัคร ' + (applicants[4] / plan).toFixed(1) + ' เท่าของแผน</p></section></div>'
      + '<div class="row"><section class="card grow1"><div class="card-h"><h3>นิสิตตามชั้นปี</h3></div><div class="card-b stack">' + levels.map(function (n, i) { return bar('ชั้นปีที่ ' + (i + 1), n, Math.max.apply(null, levels), fmt(n) + ' คน', '#6149FE'); }).join('') + '</div></section>'
      + '<section class="card grow1"><div class="card-h"><h3>ภูมิลำเนาของนิสิต</h3><a class="small" href="#/journey">ดู Student Journey</a></div><div class="card-b stack">' + REGIONS.map(function (g, i) { return origin[i] >= 5 ? bar(g.name, origin[i], Math.max.apply(null, origin), fmt(origin[i]) + ' คน', g.color) : ''; }).join('') + (origin[6] >= 5 ? bar('ต่างชาติ', origin[6], Math.max.apply(null, origin), fmt(origin[6]) + ' คน', '#171717') : '') + '<p class="tiny muted">แสดงภูมิภาคที่มีนิสิตตั้งแต่ 5 คนขึ้นไป</p></div></section></div>'
      + '<section class="card"><div class="card-h"><h3>ผลลัพธ์บัณฑิต</h3></div><div class="card-b">' + outcomes + '</div></section>'
      + '<div class="row"><section class="card grow1"><div class="card-h"><h3>อาจารย์ประจำหลักสูตร</h3><span class="hint">' + staff + ' คน · นิสิตต่ออาจารย์ ' + (p.students / staff).toFixed(1) + '</span></div><div class="card-b stack">'
      + ['ศาสตราจารย์', 'รองศาสตราจารย์', 'ผู้ช่วยศาสตราจารย์', 'อาจารย์'].map(function (n, i) { return bar(n, ranks[i], staff, ranks[i] + ' คน', '#6149FE'); }).join('')
      + '<div class="statgrid" style="margin-top:6px">' + stat('วุฒิปริญญาเอก', clamp(Math.round(p.quality - 20 + r() * 25), 30, 98) + '%') + stat('ผลงานวิจัย 5 ปี', fmt(staff * (1.5 + r() * 5))) + '</div></div></section>'
      + '<section class="card grow1"><div class="card-h"><h3>ทักษะอนาคตที่หลักสูตรครอบคลุม</h3></div><div class="card-b stack">' + skills.map(function (k) { return bar(k[0], k[1], 100, k[1] + '%', s.dot); }).join('') + '</div></section>'
      + '<section class="card grow1"><div class="card-h"><h3>องค์ประกอบดัชนีคุณภาพ</h3></div><div class="card-b stack">' + WEIGHTS.map(function (w, i) { return bar(w[0], comps[i], 100, String(comps[i]), comps[i] < Q_SPLIT ? SEG.transform.dot : '#6149FE'); }).join('') + '<p class="tiny muted">เส้นเกณฑ์ ' + Q_SPLIT + ' · สีแดงคือองค์ประกอบที่ต่ำกว่าเกณฑ์</p></div></section></div>';
    window.scrollTo(0, 0);
  }

  /* ---------- student journey ---------- */
  var LABELS = { north: [-246, 24, 150, 118], northeast: [512, 176, 398, 282], central: [-246, 236, 212, 332], west: [-246, 392, 92, 402], east: [512, 420, 302, 470], south: [300, 640, 168, 762] }, LW = 236, LH = 94;
  function mixHex(hex, t) { var n = parseInt(hex.slice(1), 16); return 'rgb(' + [n >> 16, n >> 8 & 255, n & 255].map(function (c) { return Math.round(c + (255 - c) * t); }).join(',') + ')'; }
  function labelBox(x, y, color, title, value, attrs) {
    var w = LW, h = LH;
    return '<g ' + attrs + '><rect class="box" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/>'
      + '<path d="M' + x + ' ' + (y + 36) + 'V' + (y + 14) + 'a14 14 0 0 1 14-14H' + (x + w - 14) + 'a14 14 0 0 1 14 14V' + (y + 36) + 'Z" fill="' + color + '"/>'
      + '<text x="' + (x + w / 2) + '" y="' + (y + 25) + '" text-anchor="middle" font-size="20" font-weight="600" fill="#fff">' + title + '</text>'
      + '<text x="' + (x + w / 2) + '" y="' + (y + 77) + '" text-anchor="middle" font-size="34" font-weight="700" fill="#171717">' + value + '<tspan font-size="17" font-weight="500" dx="5">คน</tspan></text></g>';
  }
  function journey() {
    $('#top-tools').innerHTML = '';
    var steps = [['ผู้สมัคร', 41150], ['ผ่านการคัดเลือก', 16020], ['ยืนยันสิทธิ์', 9348], ['รายงานตัว (นิสิตใหม่)', U.newStudents], ['คงอยู่ขึ้นปีที่ 2', 6205], ['สำเร็จการศึกษา', 5340], ['มีงานทำใน 1 ปี', Math.round(5340 * U.employment / 100)]];
    var intake = [5120, 5385, 5290, 5730, 6105, 6480, U.newStudents], imax = U.newStudents;
    var top = Object.keys(PROV).map(function (k) { return PROV[k]; }).sort(function (a, b) { return b.n - a.n; })[0];
    $('#view').innerHTML = '<div class="pagehead"><div><h2>Student Journey</h2><p>เส้นทางของผู้เรียน ตั้งแต่ภูมิลำเนา การรับเข้า จนถึงการมีงานทำ · ปีการศึกษา ' + YEAR + '</p></div></div>'
      + '<div class="kpis"><div class="kpi hero"><div class="l">นิสิตปัจจุบัน</div><div class="v">' + fmt(TOTAL_STUDENTS) + '<small> คน</small></div><div class="s">จาก 77 จังหวัด และต่างชาติ</div></div>'
      + '<div class="kpi"><div class="l">มาจากภาคเหนือ</div><div class="v">' + (REGION.north.total / TOTAL_STUDENTS * 100).toFixed(1) + '%</div><div class="s">' + fmt(REGION.north.total) + ' คน</div></div>'
      + '<div class="kpi"><div class="l">จังหวัดที่มีนิสิตมากที่สุด</div><div class="v">' + esc(top.th) + '</div><div class="s">' + fmt(top.n) + ' คน</div></div>'
      + '<div class="kpi"><div class="l">นิสิตใหม่ ปีการศึกษา ' + YEAR + '</div><div class="v">' + fmt(U.newStudents) + '<small> คน</small></div><div class="s">สูงที่สุดในรอบ 7 ปี</div></div>'
      + '<div class="kpi"><div class="l">นิสิตต่างชาติ</div><div class="v">' + D.foreign + '<small> คน</small></div><div class="s">ทุกระดับชั้นปี</div></div></div>'
      + '<section class="card"><div class="card-h"><h3>เส้นทางผู้เรียน · รุ่นรับเข้า</h3><span class="hint">% = สัดส่วนที่ไปต่อจากขั้นก่อนหน้า</span></div><div class="card-b"><div class="funnel">'
      + steps.map(function (s, i) { return '<div class="fstep"><div class="l">' + (i + 1) + '. ' + s[0] + '</div><div class="v">' + fmt(s[1]) + '</div><div class="c">' + (i ? (s[1] / steps[i - 1][1] * 100).toFixed(1) + '%' : 'คน') + '</div>' + track(s[1] / steps[0][1] * 100, i < 4 ? '#6149FE' : '#FD78D8') + '</div>'; }).join('')
      + '</div></div></section>'
      + '<div class="row"><section class="card mapcard"><div class="card-h"><h3>ภูมิลำเนาของนิสิต</h3><span class="hint">กดป้ายภูมิภาคหรือจังหวัดบนแผนที่</span></div><div class="card-b" id="jmap"></div><p class="note">ขอบเขตจังหวัด: Natural Earth</p></section><div class="sidecards" id="jside"></div></div>'
      + '<div class="row"><section class="card grow1"><div class="card-h"><h3>นิสิตใหม่ · 7 ปี</h3><span class="hint">ปีการศึกษา ' + (YEAR - 6) + '–' + YEAR + '</span></div><div class="card-b stack">'
      + intake.map(function (n, i) { return '<div class="barrow"><span>' + (YEAR - 6 + i) + '</span>' + track(n / imax * 100, i === 6 ? '#FD78D8' : '#6149FE') + '<b class="num">' + fmt(n) + ' คน</b></div>'; }).join('') + '</div></section>'
      + '<section class="card grow1"><div class="card-h"><h3>ระยะเวลาได้งานทำของบัณฑิต</h3><span class="hint">บัณฑิตปีการศึกษา ' + (YEAR - 1) + '</span></div><div class="card-b stack">'
      + '<div class="statgrid">' + '<div class="stat"><div class="l">มีงานทำภายใน 1 ปี</div><div class="v">' + U.employment.toFixed(2) + '%</div></div><div class="stat"><div class="l">เงินเดือนเฉลี่ยของบัณฑิต</div><div class="v">' + U.salary.toLocaleString('en-US', { minimumFractionDigits: 2 }) + ' บ.</div></div></div>'
      + U.time.map(function (t) { return '<div class="barrow"><span>' + t[0] + '</span>' + track(t[1] / 45 * 100, '#6149FE') + '<b class="num">' + t[1].toFixed(2) + '%</b></div>'; }).join('') + '</div></section></div>'
      + '<section class="card"><div class="card-h"><h3>ผลการประเมินสมรรถนะ 5C ของบัณฑิต</h3><span class="hint">คะแนนเฉลี่ย ± ส่วนเบี่ยงเบนมาตรฐาน (เต็ม 5) · บัณฑิตปีการศึกษา ' + (YEAR - 1) + '</span></div><div class="card-b"><div class="row"><div class="grow3 stack">'
      + U.c5.map(function (c) { return '<div class="barrow c5"><span><b>' + c[0] + '</b><br><span class="tiny muted">' + c[1] + '</span></span>' + track(c[2] / 5 * 100, c[4]) + '<b class="num">' + c[2].toFixed(2) + ' <span class="tiny muted">± ' + c[3].toFixed(2) + '</span></b></div>'; }).join('')
      + '</div><div class="grow2 stack">' + U.scores.map(function (c) { return '<div class="stat"><div class="l">' + c[0] + '</div><div class="v">' + c[1].toFixed(2) + '<span class="small muted"> / 5</span></div>' + track(c[1] / 5 * 100, c[2]) + '</div>'; }).join('') + '</div></div></div></section>';
    jmap(); jside();
  }
  function jmap() {
    var svg = '';
    REGIONS.forEach(function (r) {
      var max = r.provinces[0].n;
      r.provinces.forEach(function (p) {
        svg += '<path class="prov' + (p.en === state.prov ? ' sel' : '') + '" data-prov="' + esc(p.en) + '" d="' + MAP.paths[p.en] + '" fill="' + mixHex(r.color, (1 - p.n / max) * 0.5) + '" data-tip="v:' + esc(p.en) + '" aria-label="' + esc(p.th) + ' ' + fmt(p.n) + ' คน"></path>';
      });
    });
    REGIONS.forEach(function (r) {
      var l = LABELS[r.id], right = l[0] > 250, ex = right ? l[0] : l[0] + LW, ey = l[1] + LH / 2;
      svg += '<polyline points="' + ex + ',' + ey + ' ' + (right ? ex - 26 : ex + 26) + ',' + ey + ' ' + l[2] + ',' + l[3] + '" fill="none" stroke="' + r.color + '" stroke-width="1.6"/><circle cx="' + l[2] + '" cy="' + l[3] + '" r="5" fill="#fff" stroke="' + r.color + '" stroke-width="2.5"/>';
      svg += labelBox(l[0], l[1], r.color, r.name, fmt(r.total), 'class="rlabel' + (r.id === state.region ? ' on' : '') + '" data-region="' + r.id + '" role="button" tabindex="0" aria-pressed="' + (r.id === state.region) + '" aria-label="' + r.name + ' ' + fmt(r.total) + ' คน"');
    });
    svg += labelBox(300, 770, '#3B4A63', 'นิสิตต่างชาติ', D.foreign, 'class="rstatic"').replace('class="box"', 'fill="#fff" stroke="#D1D1D1" stroke-width="1.2"');
    $('#jmap').innerHTML = '<svg class="mapsvg" viewBox="-252 0 1006 ' + MAP.h + '" role="group" aria-label="แผนที่ภูมิลำเนาของนิสิต">' + svg + '</svg>';
  }
  function jside() {
    var r = REGION[state.region], p = PROV[state.prov], max = r.provinces[0].n;
    var html = '<section class="card"><div class="rhead" style="background:' + r.color + '"><h3>' + r.name + '</h3><span><b class="num">' + fmt(r.total) + '</b> คน</span></div>'
      + r.provinces.map(function (x) { return '<button type="button" class="rowbtn" data-prov="' + esc(x.en) + '" aria-pressed="' + (x.en === state.prov) + '"><span>' + esc(x.th) + '</span>' + track(x.n / max * 100, r.color) + '<b class="num">' + fmt(x.n) + ' คน</b></button>'; }).join('')
      + '<p class="note">' + r.provinces.length + ' จังหวัด · กดชื่อจังหวัดเพื่อดูโรงเรียน</p></section>';
    if (p && p.region === r.id) {
      var smax = Math.max.apply(null, p.schools.map(function (s) { return s.n; }).concat([p.others]));
      html += '<section class="card"><div class="rhead" style="background:#FD78D8;color:#171717"><h3>จังหวัด' + esc(p.th) + '</h3><span><b class="num">' + fmt(p.n) + '</b> คน</span></div>'
        + p.schools.map(function (s) { return '<div class="schoolrow"><span>' + esc(s.name) + '</span><b class="num">' + fmt(s.n) + ' คน</b>' + track(s.n / smax * 100, '#FD78D8') + '</div>'; }).join('')
        + (p.others > 0 ? '<div class="schoolrow"><span class="muted">โรงเรียนอื่น ๆ</span><b class="num">' + fmt(p.others) + ' คน</b>' + track(p.others / smax * 100, '#D1D1D1') + '</div>' : '')
        + '<p class="note">แสดงโรงเรียนที่มีนิสิตตั้งแต่ 5 คนขึ้นไป</p></section>';
    }
    $('#jside').innerHTML = html;
  }

  /* ---------- tooltip ---------- */
  var tip = document.createElement('div');
  tip.className = 'tip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
  document.body.appendChild(tip);
  function tipHtml(key) {
    var id = key.slice(2), cell = function (l, v, cls) { return '<div><span>' + l + '</span><b class="num ' + (cls || '') + '">' + v + '</b></div>'; };
    if (key[0] === 'p') {
      var p = BY_CODE[id], g = SEG[p.seg];
      return '<div class="tip-k" style="color:' + g.chip + '"><i style="background:' + g.dot + '"></i>' + g.en + ' · ' + g.th + '<em>#' + p.rank + '</em></div><div class="tip-t">' + esc(p.name) + '</div><div class="tip-s">' + esc(p.faculty) + '</div>'
        + '<div class="tip-g">' + cell('ผู้เรียน', fmt(p.students)) + cell('ดัชนีคุณภาพ', p.quality, p.quality < Q_SPLIT ? 'warn' : '') + cell('เติบโต 3 ปี', sign(p.growth), p.growth >= G_SPLIT ? 'up' : p.growth < 0 ? 'down' : '') + '</div><div class="tip-f">กดเพื่อดูรายละเอียด</div>';
    }
    var v = PROV[id], r = REGION[v.region];
    return '<div class="tip-k" style="color:#fff"><i style="background:' + r.color + '"></i>' + r.name + '</div><div class="tip-t">จังหวัด' + esc(v.th) + '</div>'
      + '<div class="tip-g">' + cell('นิสิต', fmt(v.n) + ' คน') + cell('สัดส่วนในภาค', (v.n / r.total * 100).toFixed(1) + '%') + '</div><div class="tip-f">กดเพื่อดูโรงเรียน</div>';
  }
  function showTip(el) {
    tip.innerHTML = tipHtml(el.dataset.tip); tip.hidden = false;
    var b = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, above = b.top - h - 12 >= 8;
    tip.style.left = clamp(b.left + b.width / 2 - w / 2, 8, window.innerWidth - w - 8) + 'px';
    tip.style.top = (above ? b.top - h - 10 : b.bottom + 10) + 'px';
    tip.dataset.side = above ? 'top' : 'bottom';
    tip.style.setProperty('--arrow', clamp(b.left + b.width / 2 - parseFloat(tip.style.left), 14, w - 14) + 'px');
  }
  var hideTip = function () { tip.hidden = true; };
  ['mouseover', 'focusin'].forEach(function (ev) { document.addEventListener(ev, function (e) { var el = e.target.closest && e.target.closest('[data-tip]'); if (el) showTip(el); else hideTip(); }); });
  ['mouseout', 'focusout'].forEach(function (ev) { document.addEventListener(ev, function (e) { if (e.target.closest && e.target.closest('[data-tip]')) hideTip(); }); });
  window.addEventListener('scroll', hideTip, true);
  window.addEventListener('hashchange', hideTip);

  /* ---------- routing and events ---------- */
  function route() {
    var parts = location.hash.replace(/^#\/?/, '').split('/'), page = parts[0] || 'dashboard';
    var nav = page === 'programme' ? 'programmes' : page;
    document.querySelectorAll('[data-nav]').forEach(function (a) { if (a.dataset.nav === nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (page === 'programmes') programmes();
    else if (page === 'programme') detail(decodeURIComponent(parts.slice(1).join('/')));
    else if (page === 'journey') journey();
    else dashboard();
  }
  function selectProvince(en) { state.prov = en; state.region = PROV[en].region; jmap(); jside(); }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-seg],[data-page],[data-region],[data-prov],tr[data-go]');
    if (!t) return;
    if (t.dataset.seg) { state.seg = t.dataset.seg; state.page = 1; table(); }
    else if (t.dataset.page) { state.page = +t.dataset.page; table(); }
    else if (t.dataset.region) { state.region = t.dataset.region; state.prov = REGION[state.region].provinces[0].en; jmap(); jside(); }
    else if (t.dataset.prov) selectProvince(t.dataset.prov);
    else if (t.dataset.go && !e.target.closest('a')) location.hash = t.dataset.go;
  });
  document.addEventListener('keydown', function (e) {
    var t = e.target.closest && e.target.closest('.rlabel');
    if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'f-fac') { state.fac = e.target.value; state.seg = 'all'; state.page = 1; dashboard(); }
    if (e.target.id === 'p-fac') { state.dfac = e.target.value; plist(); }
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'p-q') { state.q = e.target.value; plist(); } });
  window.addEventListener('hashchange', route);
  side(); route();
})();
