// 花禮型錄：六本相簿
// 每本相簿的第一張照片就是封面。新增作品：把照片存成 work-<id>.webp，再在對應相簿的 items 加一行 [id, 名稱, 描述]
const albums = [
  {
    id: 'fresh', name: '鮮花',
    price: 'NT$980 起', priceLines: ['小花束 NT$980 起', '中型花束 NT$2,000 起', '大型花束 NT$3,000 起'],
    items: [
      ['01', '春日來信', '粉白花材搭配米色包裝與珍珠細節'],
      ['02', '野地微風', '白色小花、淺粉點綴與自然伸展的枝葉'],
      ['03', '玫瑰晨霧', '奶油與裸粉色玫瑰並搭配白色包裝'],
      ['10', '深紅告白', '紅玫瑰、白色包裝與黑色緞帶'],
      ['spring-vase', '春光入瓶', '黃白花材與淡藍點綴搭配白色花器'],
      ['red-noir', '黑紅玫瑰花束', '深紅玫瑰搭配黑色包裝，經典濃烈'],
      ['rose-veil', '粉紗玫瑰花束', '粉玫瑰與白色小花，外層粉紗包裝'],
      ['tulip-daisy', '鬱金香雛菊花束', '粉色鬱金香與白色非洲菊，透明紗包裝'],
      ['pink-gerbera', '粉白甜心花束', '粉玫瑰與白色非洲菊，搭配滿天星'],
      ['polka-dot', '彩點繽紛花束', '粉、橘、白花材配上彩色圓點包裝'],
      ['dot-white', '黑點白玫瑰花束', '白玫瑰與蕾絲花，黑白圓點包裝'],
      ['wild-blush', '野花淡粉花束', '淡粉花材與尤加利，帶點田野氣息'],
      ['ivory-garden', '象牙白花園花束', '白玫瑰、桔梗與蕾絲花，點綴香檳色'],
      ['peach-cone', '香檳甜筒花束', '香檳玫瑰與白花，俐落的甜筒式包裝'],
    ],
  },
  {
    id: 'preserved', name: '永生花',
    price: 'NT$1,280 起', priceLines: ['小花束・桌花 NT$1,280 起', '玻璃鐘罩・中大型花束 NT$1,980 起'],
    items: [
      ['blush', '粉雲情書', '粉白玫瑰搭配輕盈白色枝材與緞帶'],
      ['teddy', '奶油抱抱', '奶油白花材搭配兩隻玩偶與白色包裝'],
      ['09', '粉玫瑰玻璃鐘罩', '粉色玫瑰搭配玻璃罩與金色底座'],
      ['08', '奶油白花束', '奶油白花材搭配白色包裝'],
      ['blue', '藍霧星河', '藍紫色玫瑰與棉花搭配黑色包裝'],
      ['ice', '冰藍微光', '冰藍玫瑰與銀色包裝襯出冷色層次'],
      ['peach', '蜜桃晨光', '蜜桃色玫瑰與白色花材搭配麻布包裝'],
      ['latte', '奶茶木語', '米棕與象牙色的手作花形搭配奶茶色包裝'],
    ],
  },
  {
    id: 'opening', name: '開幕花・花籃',
    price: 'NT$1,980 起', priceLines: ['花籃 NT$1,980 起', '高架開幕花禮 NT$3,000 起'],
    items: [
      ['orchid', '緋蘭盛放', '桃紅花朵襯著深綠葉片與垂墜白蘭的高架花禮'],
      ['sun-orchid', '金陽白蘭', '明黃色花材與垂墜白蘭襯著寬葉'],
      ['orange-stand', '橙光正盛', '橙黃花材與自然枝葉組成高架花禮'],
      ['red-stand', '紅宴花禮', '深紅花材襯著向兩側伸展的葉片'],
      ['gold-stand', '金橙朝陽', '橙黃與白色花材搭配深綠寬葉及長緞帶'],
      ['blush-stand', '粉霞花禮', '粉色與白色花材搭配深綠寬葉'],
      ['blue-stand', '藍調花禮', '藍白花材搭配綠葉與長緞帶'],
      ['violet-celebration', '紫緞開幕花禮', '紫粉花材搭配層疊紫粉包裝的開幕花架'],
      ['07', '花園野餐', '粉白配色搭配藤編提籃'],
      ['pink-basket', '粉白花信', '粉白花材搭配藤編花籃與細緞帶'],
      ['pink-ribbon', '甜粉花籃', '粉色花朵搭配藤籃與長緞帶'],
    ],
  },
  {
    id: 'bouquet', name: '捧花',
    price: 'NT$2,000 起', priceLines: ['新娘手捧花 NT$2,000 起', '依花材與造型報價'],
    items: [
      ['bouquet-orchid', '蝴蝶蘭瀑布捧花', '白色蝴蝶蘭垂墜，搭配淡紫花材與珍珠串'],
      ['bouquet-white', '純白雛菊捧花', '白色非洲菊、桔梗與滿天星，點綴淡粉玫瑰'],
      ['bouquet-pastel', '粉藍蕾絲捧花', '粉玫瑰與淡藍飛燕草，蕾絲緞帶加珍珠串'],
      ['bouquet-sunny', '暖陽橙黃捧花', '香檳玫瑰、黃色海芋與小非洲菊，清新明亮'],
      ['05', '白月輕舞', '白花與淡紫色點綴並搭配垂墜花材與珍珠'],
    ],
  },
  {
    id: 'event', name: '花藝佈置',
    price: '依場地報價', priceLines: ['婚禮・派對・店面佈置', '歡迎提供場地照片與預算評估'],
    items: [
      ['venue', '白綠花境', '白花與綠葉勾勒出場地入口與拍照區'],
      ['table', '暖白桌景', '黃白花材沿著白色桌布自然垂落'],
      ['pink-party', '粉色派對花境', '粉色花瀑搭配粉黑氣球、白色聖誕樹與迎賓牌的派對佈置'],
      ['pink-cascade', '粉色花瀑・細節', '粉玫瑰、康乃馨與百合層層堆疊，點綴暖光串燈'],
      ['04', '金米色桌花', '金色與米白乾燥花材的桌面花藝'],
      ['red-display', '紅玫瑰場景佈置', '大量紅玫瑰搭配層疊白色包裝與珍珠串'],
    ],
  },
  {
    id: 'class', name: '花藝課程',
    price: 'NT$990 起', priceLines: ['小瓶花 NT$990・花束 NT$1,980', '花籃 NT$2,500・盆花 NT$2,890'],
    // 封面用店內花材牆（不是作品，所以不放進 items）
    cover: 'thumbs/cover-class.webp?v=1',
    items: [
      ['christmas', '聖誕手作課程', '聖誕花圈 NT$2,680・永生聖誕樹 NT$1,980・聖誕蠟燭抱抱桶 NT$1,280　親手創造屬於你的聖誕儀式感'],
      ['class-workshop', '花藝體驗課程', '小瓶花設計 NT$990・花束設計含包裝 NT$1,980・花籃插花設計 NT$2,500・盆花設計 NT$2,890　適合初學者，作品課程結束後帶回'],
    ],
  },
];

// ?v= 讓修圖後的新照片不會被手機快取住舊版
const photoOf = (id) => `work-${id}.webp?v=2`;
// 相簿格子用小縮圖（tools/thumbs.py 產生），點開大圖才載原圖
const thumbOf = (id) => `thumbs/work-${id}.webp?v=2`;
const $ = (selector) => document.querySelector(selector);

// 圖片載好才淡入，不會一格一格跳出來
function fadeIn(img) {
  img.decoding = 'async';
  img.classList.add('fade');
  const show = () => img.classList.add('ready');
  if (img.complete && img.naturalWidth) show();
  else img.addEventListener('load', show, { once: true });
}
const albumGrid = $('#albums');
const albumDialog = $('#album');
const albumGallery = $('#album-gallery');
const detail = $('#detail');

function openDetail(album, [id, name, description]) {
  const photo = $('#detail-photo');
  // 先放已經載好的縮圖，原圖載完再換上，打開時不會空白
  photo.src = thumbOf(id);
  photo.dataset.id = id;
  const full = new Image();
  full.onload = () => { if (photo.dataset.id === id) photo.src = full.src; };
  full.src = photoOf(id);
  photo.alt = name;
  $('#detail-category').textContent = album.name;
  $('#detail-title').textContent = name;
  $('#detail-description').textContent = description;
  detail.dataset.ask = album.id === 'class'
    ? `您好！我想預約「${name}」`
    : `您好！我想詢問「${name}」這款花禮`;
  detail.showModal();
}

function openAlbum(album) {
  $('#album-title').textContent = album.name;
  $('#album-count').textContent = [album.items.length ? `${album.items.length} 件作品` : '', album.price ? `參考價 ${album.price}` : '']
    .filter(Boolean).join('・');
  albumGallery.replaceChildren();
  $('#album-empty').textContent = album.items.length ? '' : album.empty;
  for (const item of album.items) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'card';
    button.innerHTML = `<img src="${thumbOf(item[0])}" alt="" loading="lazy" width="600" height="750"><span class="card-name"></span>`;
    button.querySelector('.card-name').textContent = item[1];
    fadeIn(button.querySelector('img'));
    button.addEventListener('click', () => openDetail(album, item));
    albumGallery.append(button);
  }
  if (!albumDialog.open) albumDialog.showModal();
  albumDialog.scrollTop = 0;
  history.replaceState(null, '', `#album-${album.id}`);
}

for (const album of albums) {
  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = 'album-tile';
  const cover = album.cover || thumbOf(album.items[0][0]);
  tile.innerHTML = `<img src="${cover}" alt="" loading="lazy" width="600" height="750"><span class="album-name"></span><span class="album-count"></span>`;
  fadeIn(tile.querySelector('img'));
  tile.querySelector('.album-name').textContent = album.name;
  tile.querySelector('.album-count').textContent = album.items.length ? `${album.items.length} 件作品` : '歡迎詢問';
  tile.addEventListener('click', () => openAlbum(album));
  albumGrid.append(tile);
}

// 價目表：資料來自上面每本相簿的 price / priceLines，改價格只要改上面
const priceList = $('#price-list');
if (priceList) {
  for (const album of albums) {
    if (!album.price) continue;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'price-card';
    card.innerHTML = '<span class="price-name"></span><span class="price-from"></span><ul class="price-lines"></ul><span class="price-link">看作品</span>';
    card.querySelector('.price-name').textContent = album.name;
    card.querySelector('.price-from').textContent = album.price;
    for (const line of album.priceLines || []) {
      const li = document.createElement('li');
      // 價格（例如「NT$1,280 起」）不讓它斷成兩行
      for (const part of line.split(/(NT\$[\d,]+(?: 起)?)/)) {
        if (!part) continue;
        const span = document.createElement('span');
        span.textContent = part;
        if (part.startsWith('NT$')) span.className = 'nowrap';
        li.append(span);
      }
      card.querySelector('.price-lines').append(li);
    }
    card.addEventListener('click', () => openAlbum(album));
    priceList.append(card);
  }
}

// 直接用網址打開某本相簿，例如 #album-opening
function openFromHash() {
  const album = albums.find((a) => location.hash === `#album-${a.id}`);
  if (!album) return;
  $('#collection').scrollIntoView();
  openAlbum(album);
}
openFromHash();
window.addEventListener('hashchange', openFromHash);

albumDialog.addEventListener('close', () => {
  if (location.hash.startsWith('#album-')) history.replaceState(null, '', '#collection');
});

// 點視窗外的暗色區域就關閉
for (const dialog of [albumDialog, detail]) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

// 作品視窗的「LINE 詢問這款」會先複製作品名稱，到 LINE 貼上即可
detail.querySelector('a.button').addEventListener('click', () => {
  navigator.clipboard?.writeText(detail.dataset.ask).catch(() => {});
});
