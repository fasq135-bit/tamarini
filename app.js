'use strict';
/* ---------- words ---------- */
const T = {
  ar: { app: 'Wajood Workout App', back: 'رجوع', day: 'اليوم {n}', today: 'تمرين اليوم', next: 'التمرين القادم', rest_day: 'اليوم راحة', rest_day2: 'لا تتمرني يومين متتاليين. المشي الخفيف مناسب إذا كنتِ بخير.',
    done_today: 'أنهيتِ تمرين اليوم', open: 'ابدئي التمرين', cont: 'أكملي التمرين', view: 'شاهدي التمرين', all_days: 'أيام البرنامج', last: 'آخر مرة: {d}', never: 'لم تبدئيه بعد',
    doc: 'لا تبدئي هذا البرنامج قبل موافقة طبيبكِ. تجربة التطبيق نفسه لا مشكلة فيها.', doc_ok: 'طبيبي وافق على البرنامج', soon: 'قريبًا', before: 'انتبهي', warmup: 'الإحماء', walk: 'المشي الأساسي', cooldown: 'التهدئة', min: 'دقائق', step: '{a} من {b}', reps_way: 'لكل اتجاه', right_way: 'الاتجاه الأول', left_way: 'الاتجاه الثاني', swap_way: 'بدّلي الاتجاه', skipmove: 'تخطّي هذه الحركة', from_warm: 'ابدئي بالإحماء', then_ex: 'بعد المشي', nocool: 'إنهاء بدون تهدئة', tip: 'سهل جدًا؟ إذا استطعتِ أكثر من ٥ عدّات إضافية، فزيدي الوزن درجة صغيرة واحدة في المرة القادمة.', ex: 'التمارين',
    easy: 'أسهل', inside: 'ماذا يحدث في الداخل', floor: 'عضلات قاع الحوض ترتفع عند الشدّ وتنزل عند الإرخاء', baby: 'الطفل', bladder: 'المثانة', frontbone: 'عظمة أمامية', tailbone: 'العصعص',
    sets: 'مجموعات', reps: 'عدّات', reps_leg: 'لكل رجل', reps_arm: 'لكل ذراع', reps_side: 'لكل جهة', secs: 'ثانية', breaths: 'أنفاس', of: 'من {n}', works: 'العضلة التي تعمل', front: 'من الأمام', backv: 'من الخلف', turn: 'حرّكي الصورة بإصبعكِ لتريها من جهة أخرى', right_side: 'الجهة اليمنى', left_side: 'الجهة اليسرى', swap_side: 'بدّلي الجهة', voice: 'صوت يرشدكِ ويعدّ معكِ', voice_p: 'يعمل بدون إنترنت، وبنفس لغة التطبيق.', voice_try: 'جرّبي الصوت', rest: 'راحة (ثانية)', how: 'طريقة التمرين', feel: 'تشعرين به في: {x}', start: 'ابدئي', again: 'أعيدي التمرين', weight: 'الوزن', kg: 'كجم',
    set_of: 'المجموعة {a} من {b}', ready: 'استعدّي', left: 'باقي', pause: 'إيقاف مؤقت', resume: 'متابعة', set_done: 'أنهيتُ المجموعة', move_done: 'انتهيتُ', right_leg: 'الرجل اليمنى', left_leg: 'الرجل اليسرى', right_arm: 'الذراع اليمنى', left_arm: 'الذراع اليسرى', swap_leg: 'بدّلي الرجل', swap_arm: 'بدّلي الذراع', each_hand: 'الوزن في كل يد', im_ready: 'أنا جاهزة',
    resting: 'راحة', more: '+١٥ ثانية', skip: 'تخطّي الراحة', rest_hint: 'تنفّسي واشربي ماء. خذي وقتًا أطول إذا أردتِ.', finish: 'إنهاء وحفظ', finished: 'أحسنتِ', saved: 'حُفظ تمرينكِ في هذا الهاتف.', home: 'الرئيسية', nextex: 'التمرين التالي', back_day: 'رجوع إلى اليوم',
    warn: 'متى أتوقف؟', warn_h: 'توقفي واتصلي بطبيبكِ فورًا', warn_p: 'إذا شعرتِ بأيٍّ من هذه العلامات. وإذا لم تستطيعي الوصول إليه بسرعة فاذهبي إلى المستشفى.', amb: 'اتصلي بالإسعاف', settings: 'الإعدادات', language: 'اللغة', gymdays: 'أيام النادي', gymdays_p: 'اتركي يوم راحة على الأقل بين كل يومين.', adj: 'هذا اليوم ملاصق ليوم نادٍ آخر. ألغي اليوم الآخر أولًا.',
    sound: 'صوت عند انتهاء الراحة', history: 'السجل', hist0: 'ستظهر تمارينكِ المحفوظة هنا.', sets_done: 'المجموعات المنجزة: {n}', off_ok: 'جاهز للعمل بدون إنترنت', off_wait: 'يجري التجهيز للعمل بدون إنترنت. أبقي التطبيق مفتوحًا.', off_no: 'لم يجهز للعمل بدون إنترنت. اتصلي بالإنترنت وأعيدي فتح التطبيق.', preview: 'هذه نسخة للمعاينة فقط',
    inst_h: 'ثبّتي التطبيق أولًا', inst: 'في سفاري: اضغطي النقاط الثلاث إن ظهرت، ثم «مشاركة»، ثم «إضافة إلى الشاشة الرئيسية». بعدها افتحيه من الأيقونة.', updated: 'تم تحديث البرنامج', trial: 'تجربة', where: 'أين ستتمرنين؟', sub_gym: 'أجهزة وكيبلات', sub_home: 'بما لديكِ في البيت', saf: 'انتبهي', at_gym: 'في النادي', at_home: 'في البيت', other: 'طرق أخرى لهذا التمرين', other_gym: 'الجهاز غير متوفر؟ طرق أخرى', other_h: 'اختاري طريقة أخرى', other_p: 'معظمها لنفس الجزء من الجسم. سيتذكر التطبيق اختياركِ، ويمكنكِ تغييره في أي وقت.', needs: 'تحتاجين: {x}', nosave: 'تعذّر الحفظ على هذا الهاتف', plan: 'نسخة البرنامج {v}', err: 'تعذّر فتح البرنامج. اتصلي بالإنترنت وأعيدي المحاولة.', retry: 'إعادة المحاولة' },
  en: { app: 'Wajood Workout App', back: 'Back', day: 'Day {n}', today: "Today's workout", next: 'Next workout', rest_day: 'Rest day', rest_day2: 'Do not train two days in a row. An easy walk is fine if you feel well.',
    done_today: "Today's workout is done", open: 'Start workout', cont: 'Continue workout', view: 'See the workout', all_days: 'Program days', last: 'Last time: {d}', never: 'Not started yet',
    doc: 'Do not start this program until your doctor approves it. Trying out the app itself is fine.', doc_ok: 'My doctor approved the program', soon: 'Soon', before: 'Take care', warmup: 'Warm-up', walk: 'Main walk', cooldown: 'Cool-down', min: 'minutes', step: '{a} of {b}', reps_way: 'each way', right_way: 'First direction', left_way: 'Second direction', swap_way: 'Change direction', skipmove: 'Skip this move', from_warm: 'Start with the warm-up', then_ex: 'After the walk', nocool: 'Finish without the cool-down', tip: 'Too easy? If you could do more than 5 extra reps, go up one small weight step next time.', ex: 'Exercises',
    easy: 'Easier', inside: 'What happens inside', floor: 'The pelvic floor muscles lift when you squeeze and drop when you let go', baby: 'Baby', bladder: 'Bladder', frontbone: 'Front bone', tailbone: 'Tailbone',
    sets: 'sets', reps: 'reps', reps_leg: 'each leg', reps_arm: 'each arm', reps_side: 'each side', secs: 'seconds', breaths: 'breaths', of: 'of {n}', works: 'The muscle that works', front: 'Front', backv: 'Back', turn: 'Drag the picture to see it from another side', right_side: 'Right side', left_side: 'Left side', swap_side: 'Change sides', voice: 'A voice that guides you and counts', voice_p: 'Works without internet, in the same language as the app.', voice_try: 'Try the voice', rest: 'rest (sec)', how: 'How to do it', feel: 'You feel it in: {x}', start: 'Start', again: 'Do it again', weight: 'Weight', kg: 'kg',
    set_of: 'Set {a} of {b}', ready: 'Get ready', left: 'left', pause: 'Pause', resume: 'Resume', set_done: 'I finished the set', move_done: 'Done', right_leg: 'Right leg', left_leg: 'Left leg', right_arm: 'Right arm', left_arm: 'Left arm', swap_leg: 'Change legs', swap_arm: 'Change arms', each_hand: 'Weight in each hand', im_ready: "I'm ready",
    resting: 'Rest', more: '+15 seconds', skip: 'Skip rest', rest_hint: 'Breathe and drink some water. Take longer if you want.', finish: 'Finish and save', finished: 'Well done', saved: 'Your workout is saved on this phone.', home: 'Home', nextex: 'Next exercise', back_day: 'Back to the day',
    warn: 'When to stop', warn_h: 'Stop and call your doctor right away', warn_p: 'If you notice any of these signs. If you cannot reach your doctor quickly, go to the hospital.', amb: 'Call an ambulance', settings: 'Settings', language: 'Language', gymdays: 'Gym days', gymdays_p: 'Leave at least one rest day between gym days.', adj: 'That day is next to another gym day. Turn the other one off first.',
    sound: 'Sound when rest ends', history: 'History', hist0: 'Your saved workouts will show here.', sets_done: 'Sets done: {n}', off_ok: 'Ready to use without internet', off_wait: 'Getting ready to work without internet. Keep the app open.', off_no: 'Not ready for offline use. Connect to the internet and open the app again.', preview: 'This is only a preview',
    inst_h: 'Install the app first', inst: 'In Safari, tap the three dots if you see them, then Share, then "Add to Home Screen". Then open it from the icon.', updated: 'Your program was updated', trial: 'Trial', where: 'Where are you training?', sub_gym: 'Machines and cables', sub_home: 'With what you have at home', saf: 'Take care', at_gym: 'At the gym', at_home: 'At home', other: 'Other ways to do this', other_gym: 'Machine not there? Other ways', other_h: 'Choose another way', other_p: 'Most of them work the same part of the body. The app remembers your choice, and you can change it any time.', needs: 'You need: {x}', nosave: 'Could not save on this phone', plan: 'Program version {v}', err: 'Could not open the program. Connect to the internet and try again.', retry: 'Try again' }
};
const ICON = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/></svg>',
  voice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9.2a4 4 0 010 5.6M18 6.8a7.4 7.4 0 010 10.4"/></svg>',
  mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/></svg>',
  warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l9.5 16h-19zM12 10.5v4M12 17.3v.1"/></svg>'
};
/* ---------- saved on the phone ---------- */
const KEY = 'my-workouts', PLANKEY = 'my-workouts-plan';
let canSave = true;
const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); canSave = true; } catch { canSave = false; } };
// sessions are stored by exercise id, so changing the plan never breaks old progress
// choices: for each exercise in the plan, the other way she picked when a machine isn't there
const db = Object.assign({ place: 'gym', choices: {}, lang: null, gymDays: [0, 2, 4], sound: true, voice: true, approved: {}, weights: {}, sessions: [], current: null }, read(KEY));
const save = () => write(KEY, db);

/* ---------- helpers ---------- */
let plan, pics = { ex: {}, muscles: {} }, view = { name: 'place' }, loop = 0, play = null, offline = 'wait';
const $ = s => document.querySelector(s), app = $('#app');
const L = o => o[db.lang] || o.en;
const num = n => db.lang === 'ar' ? String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace('.', '٫') : String(n);
const t = (k, v = {}) => T[db.lang || 'ar'][k].replace(/\{(\w)\}/g, (_, x) => typeof v[x] === 'number' ? num(v[x]) : v[x]);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const loc = () => db.lang === 'ar' ? 'ar-u-ca-gregory-nu-arab' : 'en-GB';
const nice = s => { const [y, m, d] = s.split('-'); return new Date(y, m - 1, d).toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' }); };
const phase = () => plan.phases.find(p => p.id === plan.activePhase) || plan.phases[0];
const dayOf = id => phase().days.find(d => d.id === id);
const dayNo = id => phase().days.findIndex(d => d.id === id) + 1;
const done = () => db.sessions.filter(s => s.phase === phase().id);
const planned = () => [...itemsOf(dayOf(view.id)), ...warm(), ...cool()].find(i => i.ex === view.ex); // the list entry, which holds all the ways
const isSoon = i => !i.ex || !plan.exercises[i.ex]; // no figure for it yet
// An exercise in a day can have other ways to do it (alts). Progress is counted under the
// planned exercise (slot), so switching in the middle of a workout loses nothing.
// A day can have its own home version; without one, the gym list is used.
const hasHome = () => phase().days.some(d => d.home);
const place = () => db.place === 'home' && hasHome() ? 'home' : 'gym';
const list = d => place() === 'home' && d.home || d.items;
// 3 sets, for later (moreSets in the plan): the first three exercises for 3 workouts, then all five. A workout already open keeps its sets.
const more = () => phase().moreSets && (!db.current || db.current.more) ? done().filter(s => s.more).length >= 3 ? 9 : 3 : 0;
const itemsOf = d => { const m = more(); return list(d).map((i, k) => k < m && i.sets === 2 ? { ...i, sets: 3 } : i); };
// The warm-up and cool-down moves are the same every day. They are ticked off, but a workout only counts once an exercise is done.
const warm = () => phase().warmup || [], cool = () => phase().cooldown || [], isMove = id => [...warm(), ...cool()].some(i => i.ex === id);
const exSets = c => Object.entries(c.sets).filter(([k]) => !isMove(k)), worked = c => exSets(c).length > 0;
const ways = i => [i, ...(i.alts || []).map(a => ({ sets: i.sets, reps: i.reps, secs: i.secs, rest: i.rest, ...a }))].filter(w => w.ex && plan.exercises[w.ex]);
const choiceKey = slot => place() + ':' + slot;
const pick = i => isSoon(i) ? i : { ...(ways(i).find(x => x.ex === db.choices[choiceKey(i.ex)]) || i), slot: i.ex };
const placePick = () => hasHome() ? `<div class="seg white">${['gym', 'home'].map(p => `<button data-place="${p}" aria-pressed="${place() === p}" class="${place() === p ? 'on' : ''}">${t('at_' + p)}</button>`).join('')}</div>` : '';
const pic = id => pics.ex[id] ? `<img src="${pics.ex[id]}" alt="" draggable="false">` : '';

function nextIndex() {
  const s = done(), last = s[s.length - 1], i = last ? phase().days.findIndex(d => d.id === last.day) : -1;
  return (i + 1) % phase().days.length;
}
// When a planned exercise is replaced (was = the old id), her choice and an open workout move to the new one.
function follow() {
  let moved = false; const move = (o, a, b) => { if (o && o[a] !== undefined) { if (o[b] === undefined) o[b] = o[a]; delete o[a]; moved = true; } };
  for (const d of phase().days) for (const [pl, list] of [['gym', d.items], ['home', d.home || []]]) for (const i of list) if (i.was) {
    move(db.choices, pl + ':' + i.was, pl + ':' + i.ex); const c = db.current;
    if (c && c.day === d.id && (c.place || 'gym') === pl && c.sets[i.was]) { c.did = { ...c.did, [i.was]: (c.did || {})[i.was] || i.was }; move(c.sets, i.was, i.ex); move(c.did, i.was, i.ex); }
  }
  if (moved) save();
}
function closeOld() { // a workout left open since another day is kept, not lost
  const c = db.current;
  if (c && c.date !== ymd(new Date())) { if (worked(c)) db.sessions.push(c); db.current = null; save(); }
}
function current(dayId) {
  if (!db.current || db.current.day !== dayId) {
    if (db.current && worked(db.current)) db.sessions.push(db.current);
    db.current = { date: ymd(new Date()), phase: phase().id, day: dayId, place: place(), sets: {}, trial: !db.approved[phase().id], ...(phase().moreSets && { more: 1 }) };
    save();
  }
  return db.current;
}
const setsDone = (dayId, ex) => db.current && db.current.day === dayId ? db.current.sets[ex] || 0 : 0;

/* ---------- screens ---------- */
const top_ = (back, more = '') => `<div class="bar">${back ? `<button class="icon back" data-go="${back}" aria-label="${t('back')}">${ICON.back}</button>` : `<button class="icon" data-go="settings" aria-label="${t('settings')}">${ICON.gear}</button>`}${more}
  <button class="icon warn" data-go="warn">${ICON.warn}<span>${t('warn')}</span></button></div>`;

const brand = '<p class="brand" lang="en" dir="ltr">Wajood Workout App</p>';

const S = {
  lang: () => `<div class="lang"><img class="emblem" src="${window.EMBLEM || 'emblem.jpg'}" alt="" width="640" height="640">${brand}<h1 lang="ar">اختاري اللغة</h1><h1 lang="en" dir="ltr">Choose your language</h1>
    <button class="btn" data-lang="ar" lang="ar">العربية</button><button class="btn alt" data-lang="en" lang="en">English</button></div>`,

  place: () => top_() + `<div class="mid"><h1 class="center">${t('where')}</h1><div class="places">${['gym', 'home'].map(p => `<button data-place="${p}" data-enter="1"><span class="stage">${pic(plan.placePics[p])}</span><b>${t('at_' + p)}</b><span class="soft small">${t('sub_' + p)}</span></button>`).join('')}</div></div>`,

  home() {
    closeOld();
    const now = new Date(), today = ymd(now), days = phase().days, s = done();
    const doneToday = s.some(x => x.date === today), yest = s.some(x => x.date === ymd(addDays(now, -1)));
    const open = db.current, gym = db.gymDays.includes(now.getDay()) && !yest;
    const next = open ? dayOf(open.day) || days[nextIndex()] : days[nextIndex()];
    let k = nextIndex(); const week = [];
    for (let i = 0; i < 7; i++) {
      const d = addDays(now, i - now.getDay()), id = ymd(d), was = s.filter(x => x.date === id).pop();
      let label = '';
      if (was) label = '✓'; else if (id >= today && db.gymDays.includes(d.getDay()) && !s.some(x => x.date === ymd(addDays(d, -1)))) label = t('day', { n: k++ % days.length + 1 });
      week.push(`<div class="wd ${id === today ? 'today' : ''} ${was ? 'done' : ''}">${d.toLocaleDateString(loc(), { weekday: 'short' })}<b>${num(d.getDate())}</b><i>${label}</i></div>`);
    }
    const resting = !open && (doneToday || !gym);
    return top_() + `${brand}<h1>${open ? t('day', { n: dayNo(next.id) }) : doneToday ? t('done_today') : gym ? t('today') : t('rest_day')}</h1>
      <div class="week">${week.join('')}</div>${install()}${doctor()}
      ${resting ? `<p class="soft">${t('rest_day2')}</p>` : ''}
      <section class="card stack"><div><p class="soft small">${resting ? t('next') : L(phase().name)}</p><h2>${t('day', { n: dayNo(next.id) })}</h2></div>
      ${placePick()}<p>${itemsOf(next).map(pick).filter(i => !isSoon(i)).map(i => esc(L(plan.exercises[i.ex].name))).join('<br>')}</p>
      <button class="btn" data-go="day" data-id="${next.id}">${open ? t('cont') : resting ? t('view') : t('open')}</button></section>
      <h2>${t('all_days')}</h2><ul class="list">${days.map((d, i) => { const l = s.filter(x => x.day === d.id).pop();
        return `<li><button class="item" data-go="day" data-id="${d.id}"><span class="t"><b>${t('day', { n: i + 1 })}</b><span class="soft small">${l ? t('last', { d: nice(l.date) }) : t('never')}</span></span></button></li>`; }).join('')}</ul>${offlineLine()}`;
  },

  day() {
    const d = dayOf(view.id), c = db.current && db.current.day === d.id, begin = warm().length && !(c && Object.keys(db.current.sets).length) && `<button class="btn" data-go="ex" data-id="${d.id}" data-ex="${warm()[0].ex}">${t('from_warm')}</button>`;
    return top_('home') + `<div><h1>${t('day', { n: dayNo(d.id) })}</h1><p class="soft">${esc(L(phase().note))}</p></div>${placePick()}${doctor()}${begin || ''}${place() === 'home' && phase().homeNotes ? `<section class="note"><ul class="plain">${phase().homeNotes.map(x => `<li>${esc(L(x))}</li>`).join('')}</ul></section>` : ''}
      ${notes('before').length ? `<section class="note"><h2>${t('before')}</h2>${lines(notes('before'))}</section>` : ''}
      ${warm().length ? `<h2>${t('warmup')}</h2>${rows(d, warm())}<h2>${t('walk')}</h2><section class="card">${lines(notes('walk'))}</section>` : ''}
      <h2>${t('ex')}</h2>${rows(d, itemsOf(d))}
      ${cool().length ? `<h2>${t('cooldown')}</h2>${rows(d, cool())}` : ''}
      ${c && worked(db.current) ? `<button class="btn" data-act="finish">${t('finish')}</button>` : ''}`;
  },

  ex() {
    const i = item(), e = plan.exercises[i.ex], n = setsDone(view.id, i.slot), w = weightOf(i.ex), step = e.load === 'dumbbell' ? .5 : 2.5;
    const list = [warm(), cool()].find(l => l.some(x => x.ex === i.slot));
    return top_(view.from || 'day') + `<div>${list ? `<p class="soft small">${t(list === warm() ? 'warmup' : 'cooldown')} ${t('step', { a: list.findIndex(x => x.ex === i.slot) + 1, b: list.length })}</p>` : ''}<h1>${esc(L(e.name))}</h1><p class="soft">${esc(L(e.what))}</p></div>${e.only ? `<p class="only">${esc(L(e.only))}</p>` : ''}
      <div><div class="stage fig" id="fig" role="img" aria-label="${esc(L(e.name))}">${pic(i.ex)}</div><p class="soft small center" id="turn" hidden>${t('turn')}</p></div>
      ${e.diagram ? `<section class="card stack"><h2>${t('inside')}</h2><div class="dia" id="dia">${diagram()}</div><p class="cue center" id="diacue"></p></section>` : ''}
      ${e.feel ? `<p class="feel">${t('feel', { x: esc(L(e.feel)) })}</p>` : ''}
      <div class="card nums">${list ? '' : `<div><b>${num(i.sets)}</b>${t('sets')}</div>`}<div><b>${num(size(i))}</b>${unit(i)}${e.sides ? ' ' + t('reps_' + e.sides) : ''}</div>${i.sets > 1 ? `<div><b>${num(i.rest)}</b>${t('rest')}</div>` : ''}</div>
      <button class="btn" data-act="play">${n >= i.sets ? t('again') : t('start')}</button>
      ${list ? `<button class="btn alt" data-act="skipmove">${t('skipmove')}</button>` : ''}
      ${ways(planned()).length > 1 ? `<button class="btn alt" data-go="alts">${t(place() === 'gym' ? 'other_gym' : 'other')}</button>` : ''}
      ${e.load ? `<div class="card stepper"><b>${t(e.load === 'dumbbell' ? 'each_hand' : 'weight')}</b><div class="ctl"><button data-w="${-step}" aria-label="−">−</button><output>${num(w)} ${t('kg')}</output><button data-w="${step}" aria-label="+">+</button></div></div>${e.load === true ? `<p class="soft">${t('tip')}</p>` : ''}` : ''}
      <section class="card stack"><h2>${t('how')}</h2><ol class="steps">${e.steps.map((s, k) => `<li data-n="${num(k + 1)}"><span>${esc(L(s))}</span></li>`).join('')}</ol></section>
      <p class="note">${esc(L(e.care))}</p>${e.diagram || e.move ? '' : muscles(e)}`;
  },

  alts() {
    const now = item(), all = ways(planned());
    return top_('ex') + `<div><h1>${t('other_h')}</h1><p class="soft">${t('other_p')}</p></div>
      <ul class="list">${all.map(w => { const e = plan.exercises[w.ex], on = w.ex === now.ex; return `<li><button class="item ${on ? 'sel' : ''}" data-pick="${w.ex}" aria-pressed="${on}"><span class="pic">${pic(w.ex)}</span><span class="t"><b>${esc(L(e.name))}</b><span class="soft small">${esc(L(e.what))}<br>${e.only ? `<b class="only">${esc(L(e.only))}</b>` : ''}${e.needs ? `<b class="needs">${t('needs', { x: esc(L(e.needs)) })}</b>` : ''}${amount(w)}${w.easy ? ` <b class="easy">${t('easy')}</b>` : ''}</span></span>${on ? '<span class="tag ok">✓</span>' : ''}</button></li>`; }).join('')}</ul>
      ${phase().altSafety ? `<section class="note"><h2>${t('saf')}</h2><ul class="plain">${phase().altSafety.map(x => `<li>${esc(L(x))}</li>`).join('')}</ul></section>` : ''}`;
  },

  play() {
    const i = item(), e = plan.exercises[i.ex], p = play, side = e.sides ? `${t((p.side ? 'left_' : 'right_') + e.sides)}` : '';
    const dots = `<div class="dots" aria-hidden="true">${Array.from({ length: i.sets }, (_, k) => `<i class="${k < p.set || (k === p.set && p.mode === 'rest') ? 'f' : k === p.set ? 'c' : ''}"></i>`).join('')}</div>`;
    const head = top_('ex', `<button class="icon" data-act="voice" aria-pressed="${db.voice}" aria-label="${t('voice')}">${db.voice ? ICON.voice : ICON.mute}</button>`) + `<h2>${esc(L(e.name))}</h2>${e.move ? '' : dots}<p class="soft">${[e.move ? '' : t('set_of', { a: p.set + 1, b: i.sets }), side && p.mode !== 'rest' ? '<b>' + side + '</b>' : ''].filter(Boolean).join(' · ') || '\u00a0'}</p>`;
    if (p.mode === 'rest' || p.mode === 'swap') return head + `<div class="mid"><h1>${p.mode === 'rest' ? t('resting') : t('swap_' + e.sides)}</h1>${p.mode === 'rest' ? `<div class="big" id="big"></div><div class="track"><i id="track"></i></div><p class="soft">${t('rest_hint')}</p>` : `<h1>${side}</h1>`}</div>
      ${p.mode === 'rest' ? `<div class="row"><button class="btn alt" data-act="more">${t('more')}</button><button class="btn" data-act="skip">${t('skip')}</button></div>` : `<button class="btn" data-act="skip">${t('im_ready')}</button>`}`;
    return head + `<div class="stage fig" id="fig" aria-hidden="true">${e.diagram ? diagram() : pic(i.ex)}</div><div class="mid"><div class="big" id="big"></div><p class="soft of" id="of"></p><p class="cue" id="cue"></p></div>
      <div class="row"><button class="btn alt" data-act="pause">${p.paused ? t('resume') : t('pause')}</button><button class="btn" data-act="setdone">${t(e.move ? 'move_done' : 'set_done')}</button></div>`;
  },

  exdone() {
    const { n: x, walk, cooling } = upcoming(), n = x && pick(x), done = plan.exercises[item().ex], go = n && `<button class="btn" data-go="ex" data-id="${view.id}" data-ex="${n.slot}">${t(cooling ? 'cooldown' : walk ? 'then_ex' : 'nextex')}: ${esc(L(plan.exercises[n.ex].name))}</button>`, home = `<button class="btn alt" data-go="day" data-id="${view.id}">${t('back_day')}</button>`;
    const end = db.current && worked(db.current);
    return top_('day') + `<div class="mid center">${view.skipped ? '' : `<h1>${t('finished')}</h1><h2>${esc(L(done.name))} ✓</h2>`}</div>
      ${walk && notes('walk').length ? `<section class="card stack"><h2>${t('walk')}</h2>${lines(notes('walk'))}</section>` : ''}
      ${n ? go + (cooling ? `<button class="btn alt" data-act="finish">${t('nocool')}</button>` : home) : end ? `<button class="btn" data-act="finish">${t('finish')}</button>` : home}`;
  },

  finished: () => `${top_('home')}<div class="mid center"><h1>${t('finished')}</h1><p>${canSave ? t('saved') : t('nosave')}</p></div><button class="btn" data-go="home">${t('home')}</button>`,

  warn: () => { const w = phase().warnings; return `<div class="bar"><button class="icon back" data-go="_back" aria-label="${t('back')}">${ICON.back}</button></div>
    <h1>${t('warn_h')}</h1><p>${t('warn_p')}</p><div class="stopbox"><h2>${t('amb')}</h2><p>${esc(L(w.ambulance))}</p></div>
    <section class="card"><ul class="signs">${w.stop.map(x => `<li>${esc(L(x))}</li>`).join('')}</ul></section>`; },

  settings: () => { const s = [...db.sessions].reverse().slice(0, 30); return top_('home') + `<h1>${t('settings')}</h1>
    <section class="card stack"><h2>${t('language')}</h2><div class="seg"><button data-lang="ar" class="${db.lang === 'ar' ? 'on' : ''}">العربية</button><button data-lang="en" class="${db.lang === 'en' ? 'on' : ''}">English</button></div></section>
    <section class="card stack"><div><h2>${t('gymdays')}</h2><p class="soft small">${t('gymdays_p')}</p></div><div class="days">${[0, 1, 2, 3, 4, 5, 6].map(d => `<button data-gym="${d}" aria-pressed="${db.gymDays.includes(d)}" class="${db.gymDays.includes(d) ? 'on' : ''}">${new Date(2026, 1, 1 + d).toLocaleDateString(loc(), { weekday: 'short' })}</button>`).join('')}</div></section>
    <section class="card stack"><div><button class="check ${db.voice ? 'on' : ''}" data-act="voice" role="checkbox" aria-checked="${db.voice}"><span class="box">${db.voice ? '✓' : ''}</span>${t('voice')}</button><p class="soft small">${t('voice_p')}</p></div>${db.voice ? `<button class="btn alt" data-act="voicetry">${t('voice_try')}</button>` : ''}
    <button class="check ${db.sound ? 'on' : ''}" data-act="sound" role="checkbox" aria-checked="${db.sound}"><span class="box">${db.sound ? '✓' : ''}</span>${t('sound')}</button>
    <button class="check ${db.approved[phase().id] ? 'on' : ''}" data-act="approve" role="checkbox" aria-checked="${!!db.approved[phase().id]}"><span class="box">${db.approved[phase().id] ? '✓' : ''}</span>${t('doc_ok')}</button></section>
    <section class="card stack"><h2>${t('history')}</h2>${s.length ? `<ul class="signs">${s.map(x => { const n = (plan.phases.find(p => p.id === x.phase) || { days: [] }).days.findIndex(d => d.id === x.day) + 1;
      return `<li><b>${nice(x.date)}</b><br><span class="soft small">${n ? t('day', { n }) + ' · ' : ''}${x.place ? t('at_' + x.place) + ' · ' : ''}${t('sets_done', { n: exSets(x).reduce((a, b) => a + b[1], 0) })}${x.trial ? ' · ' + t('trial') : ''}</span></li>`; }).join('')}</ul>` : `<p class="soft">${t('hist0')}</p>`}</section>
    ${offlineLine()}<p class="soft small">${t('plan', { v: plan.version })}</p>`; }
};
const weightOf = ex => db.weights[ex] ?? (plan.exercises[ex].load === 'dumbbell' ? 2 : 0);
const long = i => i.secs >= 120; // a walk: shown in minutes
const size = i => plan.exercises[i.ex].timed ? long(i) ? i.secs / 60 : i.secs || 20 : i.reps, unit = i => t(plan.exercises[i.ex].timed ? long(i) ? 'min' : 'secs' : plan.exercises[i.ex].unit === 'breath' ? 'breaths' : 'reps');
// The second picture: a plain figure, front and back, showing only the muscles that work.
const muscles = e => { const p = pics.muscles[(e.muscles || []).join('+')]; return p ? `<section class="card stack muscles"><h2>${t('works')}</h2><ul class="chips">${e.muscles.filter(m => plan.muscles[m]).map(m => `<li>${esc(L(plan.muscles[m]))}</li>`).join('')}</ul><img src="${p}" alt="" draggable="false"><div class="sides" dir="ltr"><span dir="auto">${t('front')}</span><span dir="auto">${t('backv')}</span></div></section>` : ''; };
const amount = i => isMove(i.ex) ? `${num(size(i))} ${unit(i)}${plan.exercises[i.ex].sides ? ' ' + t('reps_' + plan.exercises[i.ex].sides) : ''}` : `${t('sets')}: ${num(i.sets)} · ${unit(i)}: ${num(size(i))}${plan.exercises[i.ex].sides ? ' ' + t('reps_' + plan.exercises[i.ex].sides) : ''}`;
const item = () => pick(planned());
const notes = k => place() === 'home' && phase()[k + 'Home'] || phase()[k] || [];
const lines = a => `<ul class="plain">${a.map(x => `<li>${esc(L(x))}</li>`).join('')}</ul>`;
const rows = (d, list) => `<ul class="list">${list.map(pick).map(i => isSoon(i) ? `<li class="item soon"><span class="t">${esc(L(i.soon || { ar: i.ex, en: i.ex }))}${i.what ? `<br><span class="small">${esc(L(i.what))}</span>` : ''}</span><span class="tag">${t('soon')}</span></li>`
  : `<li><button class="item" data-go="ex" data-id="${d.id}" data-ex="${i.slot}"><span class="pic">${pic(i.ex)}</span><span class="t"><b>${esc(L(plan.exercises[i.ex].name))}</b><span class="soft small">${esc(L(plan.exercises[i.ex].what))}<br>${amount(i)}</span></span>${setsDone(d.id, i.slot) ? `<span class="tag ${setsDone(d.id, i.slot) >= i.sets ? 'ok' : ''}">${setsDone(d.id, i.slot) >= i.sets ? '✓' : num(setsDone(d.id, i.slot)) + ' / ' + num(i.sets)}</span>` : ''}</button></li>`).join('')}</ul>`;
// What comes next: the warm-up in order, the exercises still open, then the cool-down. A move she skipped does not come back.
function upcoming() {
  const open = i => setsDone(view.id, i.ex) < i.sets, rest = l => l.slice(l.findIndex(i => i.ex === view.ex) + 1).find(open), main = itemsOf(dayOf(view.id)).filter(i => !isSoon(i)), first = main.find(open);
  if (warm().some(i => i.ex === view.ex)) { const n = rest(warm()); return n ? { n } : { n: first, walk: true }; }
  if (cool().some(i => i.ex === view.ex)) return { n: rest(cool()) };
  return first ? { n: first } : { n: cool().find(open), cooling: true };
}
const doctor = () => db.approved[phase().id] ? '' : `<section class="note"><p>${t('doc')}</p><button class="check" data-act="approve" role="checkbox" aria-checked="false"><span class="box"></span>${t('doc_ok')}</button></section>`;
const standalone = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const install = () => window.PREVIEW || standalone() ? '' : `<section class="card"><h2>${t('inst_h')}</h2><p>${t('inst')}</p></section>`;
const offlineLine = () => `<p class="soft small" id="off">${window.PREVIEW ? t('preview') : (offline === 'ok' ? '✓ ' : '') + t('off_' + offline)}</p>`;

function render(keep) {
  cancelAnimationFrame(loop);
  const name = db.lang ? view.name : 'lang', html = document.documentElement;
  html.lang = db.lang || 'ar'; html.dir = db.lang === 'en' ? 'ltr' : 'rtl'; document.title = t('app');
  app.className = name === 'play' ? 'play' : '';
  app.innerHTML = S[name]();
  if (!keep) scrollTo(0, 0);
  if (name === 'ex') demo(); if (name === 'play') tick();
}
function go(name, extra = {}) {
  if (name === 'warn') { if (play) play.paused = true; hush(); view = { name, back: view }; return render(); }
  if (name === '_back') { view = view.back || { name: 'home' }; if (view.name === 'play' && play) resync(); return render(); }
  if (view.name === 'play') { play = null; lock(false); hush(); }
  view = { ...view, from: null, ...extra, name }; render();
}
function toast(s) { const o = $('.toast'); if (o) o.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = s; document.body.append(d); setTimeout(() => d.remove(), 3500); }

/* ---------- the 3D woman ---------- */
const ASSETS = window.ASSETS; // the preview carries its files inside the page
const bytes = b => Uint8Array.from(atob(b), c => c.charCodeAt(0)).buffer;
async function asset(f, kind) {
  if (kind === 'texture') { const i = new Image(); i.src = ASSETS ? `data:image/${f.endsWith('jpg') ? 'jpeg' : 'png'};base64,${ASSETS[f]}` : f; await i.decode(); return Figure.texture(i); }
  if (ASSETS) return kind === 'json' ? JSON.parse(new TextDecoder().decode(bytes(ASSETS[f]))) : bytes(ASSETS[f]);
  const r = await fetch(f); return kind === 'json' ? r.json() : r.arrayBuffer();
}
// The pelvic floor squeeze cannot be seen from outside, so this drawing shows it: a side view of the
// pelvis, where the muscle hangs between two bones like a hammock and lifts when she squeezes.
const diagram = () => `<svg viewBox="0 0 360 300" role="img" aria-label="${t('floor')}"><rect x="40" y="262" width="230" height="13" rx="6" fill="#33425C"/>
  <path d="M96 0C78 60 88 100 76 150C62 196 58 262 104 262L352 262L352 196L292 192C318 150 316 60 262 26C246 14 238 8 236 0Z" fill="#F3D9C6"/>
  <path d="M112 0C100 60 112 110 106 158C104 180 112 196 124 206" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/><ellipse cx="262" cy="196" rx="13" ry="19" transform="rotate(-24 262 196)" fill="#fff"/>
  <g id="organs"><ellipse cx="206" cy="92" rx="74" ry="80" fill="#F6B9B4"/><circle cx="200" cy="130" r="27" fill="#FBE3D9"/><path d="M226 118C258 96 250 42 212 36C178 32 166 62 178 90C184 104 190 108 196 110Z" fill="#FBE3D9"/><ellipse cx="232" cy="184" rx="21" ry="13" transform="rotate(18 232 184)" fill="#F4CF5B"/></g>
  <path id="floor" fill="none" stroke-width="13" stroke-linecap="round"/><g id="lift" fill="none" stroke="#C62F21" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M172 256V238M164 245L172 237L180 245M204 256V238M196 245L204 237L212 245"/></g>
  <g font-size="14" font-weight="700" fill="#1B2740" text-anchor="middle"><text x="155" y="295" fill="#C62F21">${L(plan.muscles.pelvicfloor)}</text><text x="206" y="66">${t('baby')}</text><text x="306" y="236">${t('frontbone')}</text><path d="M290 224L271 208" stroke="#1B2740" stroke-width="1.5"/><text x="42" y="196">${t('tailbone')}</text><path d="M68 197L114 203" stroke="#1B2740" stroke-width="1.5"/><text x="318" y="160">${t('bladder')}</text><path d="M290 160L250 180" stroke="#1B2740" stroke-width="1.5"/></g></svg>`;
function drawDiagram(e, ms) {
  const f = $('#floor'); if (!f) return; const s = Figure.step(e, ms), ease = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, up = s.i === 0 ? ease(s.ms / 1300) : s.i === 1 ? 1 : s.i === 2 ? 1 - ease(s.ms / 1600) : 0;
  f.setAttribute('d', `M124 208Q190 ${258 - 52 * up} 256 210`); f.setAttribute('stroke', up > .5 ? '#D8402F' : '#E79086'); f.setAttribute('stroke-width', 12 + 5 * up);
  $('#organs').setAttribute('transform', `translate(0 ${-7 * up})`); $('#lift').setAttribute('opacity', up);
}
let no3d = false;
// Puts her on the page. Until she is ready, or on a phone that can't show 3D, the still picture stays.
async function animate(e) {
  const el = $('#fig'); if (!el || no3d) return false;
  try { await Figure.load(asset); } catch (x) { no3d = true; console.error(x); return false; }
  if ($('#fig') !== el) return false;
  Figure.mount(el, e); const h = $('#turn'); if (h) h.hidden = false;
  return true;
}
// The second side is a mirror picture. For circles, the second direction is the same circle played backward.
const show = (e, ms, second) => e.sides === 'way' ? Figure.draw(second ? Figure.total(e) - ms : ms, false) : Figure.draw(ms, !!second);
function demo() {
  const e = plan.exercises[item().ex], el = $('#fig'), one = Figure.total(e); let t0 = 0, last = 0, ok3d = false;
  const f = n => {
    if ($('#fig') !== el) return; t0 = t0 || n;
    if (n - last > 28 && (e.diagram || el.getBoundingClientRect().bottom > 0)) { last = n; const x = n - t0; if (ok3d) show(e, x % one, e.sides && Math.floor(x / one) % 4 > 1);
      if (e.diagram) { const m = x % one, s = Figure.step(e, m); drawDiagram(e, m); const c = $('#diacue'), w = L(s.m.cue) || '\u00a0'; if (c && c.textContent !== w) c.textContent = w; } }
    loop = requestAnimationFrame(f);
  };
  if (e.diagram) loop = requestAnimationFrame(f);
  animate(e).then(ok => { ok3d = ok; if (ok && !e.diagram) loop = requestAnimationFrame(f); });
}
/* ---------- guided set: ready, reps, change legs, rest ---------- */
const READY = -3500; // time to get into position
function startPlay() {
  const i = item(), n = setsDone(view.id, view.ex);
  if (n >= i.sets) { current(view.id).sets[view.ex] = 0; save(); }
  play = { set: n >= i.sets ? 0 : n, side: 0, mode: 'reps', ms: READY, last: 0, paused: false };
  view = { ...view, name: 'play' }; lock(true); wakeSound(); render();
}
const resync = () => { play.last = 0; };
function tick() {
  const p = play, i = item(), e = plan.exercises[i.ex], one = Figure.total(e), n = size(i), walk = long(i), all = e.timed ? (walk ? i.secs : n) * 1000 : n * one;
  const big = $('#big'), cue = $('#cue'), of = $('#of'), track = $('#track'), here = `${p.set}/${p.side}/`; let shown = false, last = 0;
  const set = (el, s) => { if (el && el.textContent !== s) el.textContent = s; };
  const once = (key, line) => { if (p.said !== here + key) { p.said = here + key; say(line); } }; // a redraw never repeats a line
  const held = ms => { const a = e.moves[0].ms, z = e.moves.at(-1).ms, left = all - ms; return ms < a ? ms : left < z ? one - left : a; }; // a stretch goes in once, stays still, and comes out at the end
  if (p.mode === 'reps' && !e.diagram) animate(e).then(ok => { shown = ok; });
  const f = now => {
    if (play !== p || view.name !== 'play') return;
    if (p.mode === 'rest') {
      const left = Math.max(0, p.until - Date.now()); set(big, num(Math.ceil(left / 1000))); track.style.width = left / p.span * 100 + '%';
      if (left < 9000 && left > 6000 && p.span > 20000) once('soon', 'soon');
      if (!left) { beep(); return nextSet(); }
    } else if (p.mode === 'reps') {
      if (p.last && !p.paused) p.ms += walk ? now - p.last : Math.min(now - p.last, 250); // never jumps ahead after a stall
      p.last = now; const first = L(e.moves[0].cue);
      if (p.ms >= all) return sideOrSet();
      if (p.ms < 0) { set(big, num(Math.min(3, Math.ceil(-p.ms / 1000)))); set(of, '\u00a0'); set(cue, e.timed ? first : t('ready')); if (!p.paused) once('ready', e.timed ? 'c:' + first : 'ready'); }
      else {
        const k = Math.floor(p.ms / one), s = Figure.step(e, p.ms % one), words = L(s.m.cue), sec = Math.floor(p.ms / 1000) + 1;
        const count = s.m.count ? Math.max(0, Math.min(s.m.count, Math.floor((s.ms - 700) / 1000) + 1)) : 0; // seconds of a hold, counted aloud
        if (!walk) set(big, num(e.timed ? sec : k + 1)); if (walk) { const left = Math.ceil((all - p.ms) / 1000); set(big, num(`${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`)); set(of, t('left')); set(cue, first); }
        else { set(of, t('of', { n }) + (e.timed || e.unit ? ' ' + unit(i) : '')); set(cue, (e.timed ? first : words) + (count ? ' ' + num(count) : '')); }
        if (!p.paused) { if (e.timed) { if (!walk) once(sec, String(sec)); } else if (count) once(`${k}/${s.i}/${count}`, String(count)); else once(`${k}/${s.i}`, words ? 'c:' + words : String(k + 1)); }
      }
      if (e.diagram) drawDiagram(e, p.ms < 0 ? 0 : p.ms % one);
      if (shown && now - last > 28) { last = now; show(e, p.ms < 0 ? 0 : e.stay ? held(p.ms) : p.ms % one, p.side); }
    }
    loop = requestAnimationFrame(f);
  };
  f(performance.now());
}
function sideOrSet() {
  const p = play, i = item();
  if (plan.exercises[i.ex].sides && p.side === 0) { p.side = 1; p.mode = 'swap'; beep(); say('swap_' + plan.exercises[i.ex].sides); return render(); }
  const c = current(view.id); c.sets[i.slot] = p.set + 1; if (i.ex !== i.slot) c.did = { ...c.did, [i.slot]: i.ex }; else if (c.did) delete c.did[i.slot]; save(); // saved after every set
  if (!canSave && !window.PREVIEW) toast(t('nosave'));
  if (p.set + 1 >= i.sets) { play = null; lock(false); view = { ...view, name: 'exdone', skipped: false }; beep(); say('done'); return render(); }
  Object.assign(p, { mode: 'rest', span: i.rest * 1000, until: Date.now() + i.rest * 1000 }); beep(); say('rest'); render();
}
function nextSet() { Object.assign(play, { set: play.set + 1, side: 0, mode: 'reps', ms: READY, last: 0, paused: false }); render(); }

/* ---------- screen stays on, soft beep ---------- */
let wl = null, ac = null;
async function lock(on) { try { if (on) { if (!wl || wl.released) wl = await navigator.wakeLock.request('screen'); } else if (wl) { await wl.release(); wl = null; } } catch { /* not supported */ } }
function wakeSound() {
  if (!db.sound && !db.voice) return;
  try { if (navigator.audioSession) navigator.audioSession.type = db.voice ? 'playback' : 'ambient'; ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch { /* no sound */ }
  loadVoice();
}
function beep() { if (!db.sound || !ac || (db.voice && voice[db.lang])) return; try { const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime; o.frequency.value = 660; g.gain.setValueAtTime(.0001, n); g.gain.exponentialRampToValueAtTime(.25, n + .03); g.gain.exponentialRampToValueAtTime(.0001, n + .45); o.connect(g).connect(ac.destination); o.start(n); o.stop(n + .5); } catch { /* no sound */ } }
/* ---------- the voice: recorded lines, one file for each language ---------- */
const voice = {}, clips = {}; let talking = null, wanted = 0;
async function loadVoice() { const l = db.lang; if (!db.voice || voice[l]) return; try { voice[l] = window.VOICE ? window.VOICE[l] : await (await fetch(`voice-${l}.json`)).json(); } catch { /* the screen still shows every word */ } }
async function say(line) {
  hush(); const me = wanted; if (!db.voice || !ac) return; await loadVoice(); const l = db.lang, v = voice[l] && voice[l][line]; if (!v) return;
  try {
    const b = clips[l + line] || (clips[l + line] = await new Promise((ok, no) => ac.decodeAudioData(bytes(v[1]), ok, no)));
    if (me !== wanted) return; const s = ac.createBufferSource(); s.buffer = b; s.connect(ac.destination); s.start(); talking = s; if (window.SAID) window.SAID.push([line, Math.round(performance.now()), v[0]]);
  } catch { /* no sound */ }
}
function hush() { wanted++; if (talking) { try { talking.stop(); } catch { /* already ended */ } talking = null; } }
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hush(); if (play && play.mode === 'reps' && !long(item())) play.paused = true; } // a walk goes on while the phone is locked
  else if (play) { lock(true); if (view.name === 'play') { if (!long(item())) resync(); render(true); } }
  else if (['home', 'place'].includes(view.name)) { render(true); checkPlan(); }
});

/* ---------- taps ---------- */
const ACT = {
  play: startPlay,
  pause() { play.paused = !play.paused; if (play.paused) hush(); resync(); wakeSound(); render(true); },
  setdone: () => sideOrSet(),
  skipmove() { const u = upcoming(); if (u.n && !u.walk) go('ex', { ex: u.n.ex }); else { view = { ...view, name: 'exdone', skipped: true }; render(); } },
  more() { play.until += 15000; play.span = Math.max(play.span, play.until - Date.now()); },
  skip() { wakeSound(); if (play.mode === 'swap') { Object.assign(play, { mode: 'reps', ms: READY, last: 0, paused: false }); render(); } else nextSet(); },
  finish() { if (db.current) { db.sessions.push(db.current); db.current = null; save(); } view = { name: 'finished' }; say('all_done'); render(); },
  approve() { const id = phase().id; db.approved[id] = db.approved[id] ? null : ymd(new Date()); if (db.current) db.current.trial = !db.approved[id]; save(); render(true); },
  sound() { db.sound = !db.sound; save(); render(true); },
  voice() { db.voice = !db.voice; save(); if (db.voice) wakeSound(); else hush(); render(true); },
  voicetry() { wakeSound(); say('rest'); },
  retry: () => location.reload()
};
document.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.lang) { db.lang = d.lang; save(); render(true); }
  else if (d.place) { db.place = d.place; save(); if (d.enter) go('home'); else if (['ex', 'alts'].includes(view.name)) go('day'); else render(true); }
  else if (d.gym) { const n = +d.gym, has = db.gymDays.includes(n);
    if (!has && [(n + 1) % 7, (n + 6) % 7].some(x => db.gymDays.includes(x))) return toast(t('adj'));
    if (has && db.gymDays.length === 1) return;
    db.gymDays = has ? db.gymDays.filter(x => x !== n) : [...db.gymDays, n].sort(); save(); render(true); }
  else if (d.pick) { db.choices[choiceKey(view.ex)] = d.pick; save(); go('ex', { from: 'alts' }); } // back returns to the list of ways
  else if (d.w) { const x = item().ex; db.weights[x] = Math.max(0, Math.min(plan.exercises[x].load === 'dumbbell' ? phase().maxDumbbell || 5 : 200, weightOf(x) + +d.w)); save(); $('.stepper output').textContent = `${num(db.weights[x])} ${t('kg')}`; }
  else if (d.go) go(d.go, { ...(d.id && { id: d.id }), ...(d.ex && { ex: d.ex }) });
  else if (d.act) ACT[d.act]();
});

/* ---------- the plan: bundled copy first, then a newer one if online ---------- */
const goodPlan = p => { try { const ph = p.phases.find(x => x.id === p.activePhase); return Number.isInteger(p.version) && ph.days.length > 0 && ph.warnings.stop.length > 0 && !!ph.warnings.ambulance && ph.days.every(d => d.id && [...d.items, ...(d.home || [])].every(i => i.soon || [i, ...(i.alts || [])].every(w => p.exercises[w.ex].moves.length))); } catch { return false; } };
async function checkPlan() {
  if (window.PREVIEW) return;
  try {
    const r = await fetch('plan.json?check=' + Date.now(), { cache: 'no-store' }); if (!r.ok) return;
    const p = await r.json(); if (!goodPlan(p) || p.version <= plan.version) return;
    write(PLANKEY, p);
    if (['home', 'place'].includes(view.name) && !db.current) { plan = p; follow(); render(true); toast(t('updated')); } // otherwise used next time it opens
  } catch { /* offline: keep using the saved plan */ }
}
async function setupOffline() {
  if (window.PREVIEW) return;
  const show = s => { offline = s; const o = $('#off'); if (o && db.lang) o.outerHTML = offlineLine(); };
  if (!('serviceWorker' in navigator)) return show('no');
  const saved = async () => (await Promise.all(['./', 'app.js', 'figure.js', 'style.css', 'plan.json', 'pics.json', 'body.bin', 'body.json', 'skin.jpg', 'voice-ar.json'].map(f => caches.match(f)))).every(Boolean);
  try {
    if (navigator.serviceWorker.controller && await saved()) show('ok');
    const reg = await navigator.serviceWorker.register('sw.js'); reg.update().catch(() => {});
    const slow = setTimeout(() => offline !== 'ok' && show('no'), 120000);
    await navigator.serviceWorker.ready;
    const ok = await saved(); clearTimeout(slow); show(ok ? 'ok' : 'no');
  } catch { show(navigator.serviceWorker.controller ? 'ok' : 'no'); }
}
(async () => {
  try { plan = window.PLAN || await (await fetch('plan.json')).json(); } catch { plan = null; }
  try { pics = window.PICS || await (await fetch('pics.json')).json(); } catch { /* the words still work */ }
  const kept = read(PLANKEY); if (goodPlan(kept) && (!plan || kept.version > plan.version)) plan = kept;
  if (!goodPlan(plan)) { app.innerHTML = `<div class="mid"><p>${t('err')}</p><button class="btn" data-act="retry">${t('retry')}</button></div>`; return; }
  follow(); closeOld(); if (db.current || !hasHome()) view = { name: 'home' }; render(); setupOffline(); checkPlan();
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
})();
