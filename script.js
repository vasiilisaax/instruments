/* ================= ДАННЫЕ ================= */
const TOOLS = [
  {
    id:1,
    name:'Плиткорез KRAFTOOL 1200',
    img:'https://www.tmktools.ru/upload/be/03/3f/be033f5ebe8a0a985461bcf7fdddbe7e4359e74c.jpg',
    price:1100,
    desc:'Ручной рельсовый плиткорез с длиной реза до 120 см. Чисто режет керамику и керамогранит без сколов и пыли. Идеален для ремонта ванной и укладки плитки.',
    specs:['Рез до 120 см','Керамика и керамогранит','Твёрдосплавный ролик','Вес 12 кг','Транспортировочные колёса']
  },
  {
    id:2,
    name:'Строительный миксер 1800 Вт',
    img:'https://avatars.mds.yandex.net/get-mpic/16294320/2a00000198a54040c2edeb38eebc33139a61/orig',
    price:550,
    desc:'Электрический миксер для замешивания штукатурки, клея, краски и бетонных растворов. Две скорости, плавный пуск, защита от перегрева.',
    specs:['Мощность 1800 Вт','2 скорости','Насадка-венчик в комплекте','Резьба M14','Плавный пуск']
  },
  {
    id:3,
    name:'Отбойный молоток PRO 25 кг',
    img:'https://cdn.vseinstrumenti.ru/images/goods/stroitelnyj-instrument/otbojnye-molotki/1708239/2400x1600/53195041.jpg',
    price:1200,
    desc:'Профессиональный электрический отбойный молоток для демонтажа бетона, кирпича, асфальта. Энергия удара 45 Дж — справится с любой задачей.',
    specs:['Энергия удара 45 Дж','Мощность 1700 Вт','Патрон SDS-max','Долото и лопатка в комплекте','Антивибрационная рукоять']
  },
  {
    id:4,
    name:'Монтажный пистолет газовый',
    img:'https://cdn.vseinstrumenti.ru/images/goods/stroitelnyj-instrument/akkumulyatornyj-instrument/812511/560x504/167429669.jpg',
    price:750,
    desc:'Аккумуляторный монтажный пистолет для крепления профилей, реек, кабелей к бетону и кирпичу. Работает на газовых картриджах — без проводов и шума.',
    specs:['Аккумулятор Li-Ion 18В','Газовые картриджи в комплекте','Глубина забивания до 27 мм','Вес 3.2 кг','Кейс в комплекте']
  },
  {
    id:5,
    name:'Сварочный инвертор 220А',
    img:'https://cdn.vseinstrumenti.ru/images/goods/stroitelnyj-instrument/svarochnoe-oborudovanie/3395526/560x504/59052144.jpg',
    price:800,
    desc:'Современный инверторный сварочный аппарат для ручной дуговой сварки (MMA). Компактный, лёгкий, с защитой от перегрева и залипания электрода.',
    specs:['Ток сварки до 220 А','Электроды 2–5 мм','Напряжение 220 В','Вес 5.5 кг','Кейс и кабели в комплекте']
  },
  {
    id:6,
    name:'Установка алмазного бурения',
    img:'https://avatars.mds.yandex.net/get-mpic/11408361/2a0000018e7ffcb989094bc4f5b6b242e09c/orig',
    price:3000,
    desc:'Профессиональная установка для алмазного бурения отверстий в бетоне, кирпиче, железобетоне. Диаметр бурения до 250 мм. Водяное охлаждение коронки.',
    specs:['Мощность 2500 Вт','Диаметр бурения до 250 мм','Патрон Hilti / SDS-max','Стойка и крепление в комплекте','Коронки в аренду отдельно']
  },
  {
    id:7,
    name:'Лазерный нивелир (уровень)',
    img:'https://ankar.pro/wp-content/uploads/2024/11/Screenshot_3.jpg',
    price:700,
    desc:'Самовыравнивающийся лазерный нивелир с построением горизонтальных и вертикальных линий. Дальность до 30 м, точность ±0.3 мм/м.',
    specs:['2 линии: горизонталь + вертикаль','Дальность 30 м','Самовыравнивание','Штатив в комплекте','Батарейки AA']
  },
  {
    id:8,
    name:'Строительный пылесос 35 л',
    img:'https://main-cdn.sbermegamarket.ru/big1/hlr-system/-20/040/343/002/206/100065722560b0.jpg',
    price:950,
    desc:'Промышленный пылесос для сухой и влажной уборки. Собирает строительную пыль, стружку, воду. Идеален для работы с электроинструментом.',
    specs:['Объём бака 35 л','Мощность 1400 Вт','Сухая и влажная уборка','Розетка для электроинструмента','HEPA-фильтр']
  },
  {
    id:9,
    name:'Мотобур бензиновый 52 см³',
    img:'https://cdn.vseinstrumenti.ru/images/goods/sadovaya-tehnika-i-instrument/sadovaya-tehnika-/19663500/2400x1600/199751124.jpg',
    price:1300,
    desc:'Бензиновый мотобур для бурения лунок под столбы, сваи, деревья. Диаметр шнека до 250 мм. Лёгкий запуск, антивибрационная система.',
    specs:['Двигатель 52 см³, 2.2 л.с.','Шнек 200 мм в комплекте','Глубина бурения до 1 м','Вес 10 кг','Топливный бак 1.2 л']
  },
  {
    id:10,
    name:'Бензиновый генератор 6.5 кВт',
    img:'https://cdn.vseinstrumenti.ru/images/goods/stroitelnyj-instrument/generatory/18107322/2400x1600/189699114.jpg',
    price:1800,
    desc:'Мощный бензиновый генератор для обеспечения электричеством стройплощадки, дачи или мероприятия. Запуск электростартером.',
    specs:['Мощность 6.5 кВт','Напряжение 220/380 В','Бак 25 л — до 10 ч работы','Электростартер + ручной','Колёса для транспортировки']
  },
  {
    id:11,
    name:'Строительные леса (секция)',
    img:'https://avatars.mds.yandex.net/i?id=ea39c1f3f40d91a479964b0dc2009de3_l-5869570-images-thumbs&n=13',
    price:450,
    desc:'Рамные строительные леса высотой 2 м. Модульная система — можно собирать любую высоту и конфигурацию. Нагрузка до 200 кг/м².',
    specs:['Высота секции 2 м','Ширина 1 м','Нагрузка до 200 кг/м²','Оцинкованная сталь','Настил и ограждение в комплекте']
  },
  {
    id:12,
    name:'Осушитель воздуха промышленный',
    img:'https://ballurussia.ru/wp-content/uploads/2024/12/src-1054.jpg',
    price:1100,
    desc:'Промышленный осушитель воздуха для удаления влаги после затоплений, при отделочных работах и сушке стяжки. Производительность до 50 л/сутки.',
    specs:['Производительность 50 л/сутки','Объём помещения до 150 м²','Автоматический режим','Колёса для перемещения','Бак 8 л + слив']
  },
];

/* ================= ХРАНИЛИЩЕ (localStorage) ================= */
const load  = (k, def) => JSON.parse(localStorage.getItem(k)) || def;
const save  = (k, v)   => localStorage.setItem(k, JSON.stringify(v));
let bookings = load('rent_bookings', []);
let reviews  = load('rent_reviews', [
  { id:1, toolId:3, author:'Артём', rating:5, text:'Отбойник мощный, бетон крошил как масло. Брал на 2 дня для демонтажа стены.', date:'2026-11-20' },
  { id:2, toolId:1, author:'Марина', rating:5, text:'Плиткорез ровный, без сколов. Плитка 60×60 режется идеально.', date:'2026-12-01' },
  { id:3, toolId:4, author:'Сергей', rating:4, text:'Монтажный пистолет удобный, но картриджи расходуются быстро. Для разовых работ — топ.', date:'2026-12-05' },
  { id:4, toolId:10, author:'Дмитрий', rating:5, text:'Генератор тянул болгарку и перфоратор одновременно. Заводился с первого раза.', date:'2026-12-10' },
  { id:5, toolId:7, author:'Ольга', rating:5, text:'Нивелир точный, линии яркие. Делали ремонт в ванной — всё ровно.', date:'2026-12-12' },
]);
save('rent_reviews', reviews);
let profileName = localStorage.getItem('rent_name') || '';
let selectedTool = null;
let range = { start:null, end:null };
let monthOffset = 0;
let chosenRating = 0;

/* ================= УТИЛИТЫ ================= */
const $ = s => document.querySelector(s);
const fmt = d => d.toISOString().slice(0,10);
const toRu = s => s ? s.split('-').reverse().join('.') : '';
const daysBetween = (a,b) => Math.round((new Date(b)-new Date(a))/864e5)+1;
const toolById = id => TOOLS.find(t => t.id===+id);

function avgRating(id){
  const r = reviews.filter(x=>x.toolId===id);
  return r.length ? (r.reduce((s,x)=>s+x.rating,0)/r.length).toFixed(1) : null;
}
function isBooked(toolId, dateStr){
  return bookings.some(b => b.toolId===toolId && dateStr>=b.start && dateStr<=b.end);
}
function toast(msg){
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 2500);
}

/* ================= НАВИГАЦИЯ ================= */
function showPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  $('#page-'+name).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b=>
    b.classList.toggle('active', b.dataset.page===name));
  if(name==='catalog') renderCatalog();
  if(name==='booking') renderBooking();
  if(name==='profile') renderProfile();
  if(name==='reviews') renderReviews();
  window.scrollTo({top:0, behavior:'smooth'});
}
document.querySelectorAll('[data-page]').forEach(b=>
  b.addEventListener('click', ()=>showPage(b.dataset.page)));

/* ================= КАТАЛОГ ================= */
function renderCatalog(){
  const q = $('#search').value.toLowerCase();
  $('#catalog-grid').innerHTML = TOOLS
    .filter(t=>t.name.toLowerCase().includes(q))
    .map(t=>{
      const r = avgRating(t.id);
      return `<div class="tool-card" data-id="${t.id}">
        <div class="tool-img"><img src="${t.img}" alt="${t.name}" onerror="this.style.display='none'"></div>
        <div class="tool-body">
          <h3>${t.name}</h3>
          <p>${t.desc}</p>
          <div class="tool-meta">
            <span class="price">${t.price} ₽/день</span>
            <span class="rating">${r ? '★ '+r : 'нет отзывов'}</span>
          </div>
        </div>
      </div>`;
    }).join('') || '<p style="color:var(--muted)">Ничего не найдено</p>';
  document.querySelectorAll('.tool-card').forEach(c=>
    c.addEventListener('click', ()=>openTool(+c.dataset.id)));
}
$('#search').addEventListener('input', renderCatalog);

/* ================= СТРАНИЦА ИНСТРУМЕНТА ================= */
function openTool(id){
  selectedTool = id;
  const t = toolById(id);
  const r = avgRating(id);
  const toolReviews = reviews.filter(x=>x.toolId===id);
  $('#tool-detail').innerHTML = `
    <div class="card detail">
      <div class="detail-img"><img src="${t.img}" alt="${t.name}" onerror="this.style.display='none'"></div>
      <div>
        <h2>${t.name}</h2>
        <p class="rating" style="margin:8px 0;color:var(--muted)">${r ? '★ '+r+' — '+toolReviews.length+' отзывов' : 'Отзывов пока нет'}</p>
        <p style="line-height:1.6">${t.desc}</p>
        <ul class="specs">${t.specs.map(s=>`<li>${s}</li>`).join('')}</ul>
        <p class="price" style="font-size:22px;margin:14px 0">${t.price} ₽ / день</p>
        <button class="btn" onclick="goBooking()">Забронировать</button>
      </div>
    </div>
    <h3>Отзывы (${toolReviews.length})</h3>
    ${toolReviews.map(rv=>`
      <div class="card review-item">
        <div><div class="stars">${'★'.repeat(rv.rating)}${'☆'.repeat(5-rv.rating)}</div>
        <p>${rv.text}</p></div>
        <div class="meta">${rv.author}<br>${toRu(rv.date)}</div>
      </div>`).join('') || '<p class="subtitle">Станьте первым!</p>'}`;
  showPage('tool');
}
window.goBooking = function(){ range={start:null,end:null}; monthOffset=0; showPage('booking'); };

/* ================= БРОНИРОВАНИЕ + КАЛЕНДАРЬ ================= */
function renderBooking(){
  const t = selectedTool ? toolById(selectedTool) : null;
  if(!t){ $('#booking-wrap').innerHTML =
    '<p class="subtitle">Сначала выберите инструмент в <a href="#" onclick="showPage(\'catalog\');return false" style="color:var(--accent)">каталоге</a>.</p>'; return; }
  $('#booking-wrap').innerHTML = `
    <div class="card">
      <h3>${t.name} — ${t.price} ₽/день</h3>
      <div class="calendar">
        <div class="cal-head">
          <button id="cal-prev">‹</button>
          <span id="cal-title"></span>
          <button id="cal-next">›</button>
        </div>
        <div class="cal-grid" id="cal-grid"></div>
        <div class="legend">
          <span class="l-free">свободно</span>
          <span class="l-booked">занято</span>
        </div>
      </div>
      <label class="field-label">Ваше имя</label>
      <input type="text" id="bk-name" value="${profileName}" placeholder="Имя">
      <div class="summary" id="bk-summary">Выберите даты в календаре</div>
      <button class="btn" id="bk-confirm" disabled>Подтвердить бронь</button>
    </div>`;
  $('#cal-prev').onclick  = ()=>{ monthOffset--; drawCalendar(t.id); };
  $('#cal-next').onclick  = ()=>{ monthOffset++; drawCalendar(t.id); };
  $('#bk-confirm').onclick = confirmBooking;
  drawCalendar(t.id);
}

function drawCalendar(toolId){
  const today = new Date(); today.setHours(0,0,0,0);
  const m = new Date(today.getFullYear(), today.getMonth()+monthOffset, 1);
  $('#cal-title').textContent =
    m.toLocaleDateString('ru-RU',{month:'long', year:'numeric'});
  let html = ['Пн','Вт','Ср','Чт','Пт','Сб','Вс']
    .map(d=>`<div class="cal-dow">${d}</div>`).join('');
  let first = (m.getDay()+6)%7;
  const last = new Date(m.getFullYear(), m.getMonth()+1, 0).getDate();
  for(let i=0;i<first;i++) html += '<div></div>';
  for(let d=1; d<=last; d++){
    const date = new Date(m.getFullYear(), m.getMonth(), d);
    const ds = fmt(date);
    let cls = 'cal-day';
    if(date<today) cls += ' disabled';
    else if(isBooked(toolId, ds)) cls += ' booked';
    else{
      if(range.start && ds===range.start || range.end && ds===range.end) cls += ' selected';
      else if(range.start && range.end && ds>range.start && ds<range.end) cls += ' in-range';
    }
    html += `<div class="${cls}" data-date="${ds}">${d}</div>`;
  }
  $('#cal-grid').innerHTML = html;
  $('#cal-grid').querySelectorAll('.cal-day:not(.disabled):not(.booked)')
    .forEach(el=>el.onclick = ()=>pickDate(el.dataset.date, toolId));
  updateSummary(toolId);
}

function pickDate(ds, toolId){
  if(!range.start || (range.start && range.end)) range = {start:ds, end:null};
  else if(ds <= range.start) range = {start:ds, end:null};
  else range.end = ds;
  if(range.end){
    let d = new Date(range.start);
    while(fmt(d) <= range.end){
      if(isBooked(toolId, fmt(d))){ toast('В периоде есть занятые даты'); range={start:null,end:null}; break; }
      d.setDate(d.getDate()+1);
    }
  }
  drawCalendar(toolId);
}

function updateSummary(toolId){
  const t = toolById(toolId);
  const sum = $('#bk-summary'), btn = $('#bk-confirm');
  if(!range.start){ sum.textContent='Выберите даты в календаре'; btn.disabled=true; return; }
  if(!range.end){ sum.innerHTML = `Начало: <b>${toRu(range.start)}</b> — выберите дату возврата`; btn.disabled=true; return; }
  const days = daysBetween(range.start, range.end);
  sum.innerHTML = `${toRu(range.start)} → ${toRu(range.end)} · ${days} дн. · Итого: <b>${days*t.price} ₽</b>`;
  btn.disabled = false;
}

function confirmBooking(){
  const name = $('#bk-name').value.trim();
  if(!name) return toast('Укажите имя');
  const t = toolById(selectedTool);
  const days = daysBetween(range.start, range.end);
  bookings.push({ id:Date.now(), toolId:t.id, start:range.start, end:range.end,
                  name, total:days*t.price, createdAt:new Date().toISOString() });
  save('rent_bookings', bookings);
  profileName = name; localStorage.setItem('rent_name', name);
  range = {start:null,end:null};
  toast('Бронь оформлена');
  showPage('profile');
}

/* ================= ПРОФИЛЬ ================= */
function renderProfile(){
  $('#profile-name').value = profileName;
  const today = fmt(new Date());
  const list = [...bookings].sort((a,b)=>a.start<b.start?1:-1);
  $('#my-bookings').innerHTML = list.length ? list.map(b=>{
    const t = toolById(b.toolId);
    const active = b.end >= today;
    return `<div class="card booking-item">
      <div>
        <b>${t.name}</b><br>
        <span class="meta" style="color:var(--muted);font-size:13px">${toRu(b.start)} → ${toRu(b.end)} · ${b.total} ₽ · ${b.name}</span>
      </div>
      <div style="display:flex;gap:10px;align-items:center">
        <span class="badge ${active?'':'done'}">${active?'Активна':'Завершена'}</span>
        ${active ? `<button class="btn btn-sm btn-danger" data-cancel="${b.id}">Отменить</button>` : ''}
      </div>
    </div>`;
  }).join('') : '<p class="subtitle">Бронирований пока нет.</p>';
  document.querySelectorAll('[data-cancel]').forEach(btn=>
    btn.onclick = ()=>{
      bookings = bookings.filter(x=>x.id !== +btn.dataset.cancel);
      save('rent_bookings', bookings);
      toast('Бронь отменена'); renderProfile();
    });
}
$('#save-name').onclick = ()=>{
  profileName = $('#profile-name').value.trim();
  localStorage.setItem('rent_name', profileName);
  toast('Имя сохранено');
};

/* ================= ОТЗЫВЫ ================= */
$('#rev-tool').innerHTML = TOOLS.map(t=>`<option value="${t.id}">${t.name}</option>`).join('');
document.querySelectorAll('#stars-input span').forEach(s=>
  s.onclick = ()=>{
    chosenRating = +s.dataset.star;
    document.querySelectorAll('#stars-input span').forEach(x=>
      x.classList.toggle('on', +x.dataset.star <= chosenRating));
  });

$('#rev-submit').onclick = ()=>{
  const text = $('#rev-text').value.trim();
  if(!chosenRating) return toast('Поставьте оценку');
  if(!text) return toast('Напишите текст отзыва');
  reviews.unshift({ id:Date.now(), toolId:+$('#rev-tool').value,
    author: profileName || 'Аноним', rating:chosenRating, text, date:fmt(new Date()) });
  save('rent_reviews', reviews);
  $('#rev-text').value=''; chosenRating=0;
  document.querySelectorAll('#stars-input span').forEach(x=>x.classList.remove('on'));
  toast('Спасибо за отзыв'); renderReviews();
};

function renderReviews(){
  $('#reviews-list').innerHTML = reviews.map(rv=>{
    const t = toolById(rv.toolId);
    return `<div class="card review-item">
      <div>
        <b>${t.name}</b>
        <div class="stars">${'★'.repeat(rv.rating)}${'☆'.repeat(5-rv.rating)}</div>
        <p>${rv.text}</p>
      </div>
      <div class="meta">${rv.author}<br>${toRu(rv.date)}</div>
    </div>`;
  }).join('') || '<p class="subtitle">Отзывов пока нет.</p>';
}

/* ================= СТАРТ ================= */
renderCatalog();