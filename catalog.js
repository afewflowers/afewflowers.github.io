const bouquets = [
  ['01', '春日來信', 'fresh', '粉白花材搭配米色包裝與珍珠細節'],
  ['02', '野地微風', 'fresh', '白色小花、淺粉點綴與自然伸展的枝葉'],
  ['03', '玫瑰晨霧', 'fresh', '奶油與裸粉色玫瑰並搭配白色包裝'],
  ['05', '白月輕舞', 'fresh', '白花與淡紫色點綴並搭配垂墜花材與珍珠'],
  ['orchid', '緋蘭盛放', 'stand', '桃紅花朵襯著深綠葉片與垂墜白蘭的高架花禮', 'stands'],
  ['07', '花園野餐', 'fresh', '粉白配色搭配藤編提籃'],
  ['10', '深紅告白', 'fresh', '紅玫瑰、白色包裝與黑色緞帶'],
  ['04', '金米色桌花', 'preserved', '金色與米白枝材的桌花'],
  ['08', '奶油白花束', 'preserved', '奶油白花材搭配白色包裝'],
  ['09', '粉玫瑰玻璃鐘罩', 'preserved', '粉色玫瑰搭配玻璃罩與金色底座'],
  ['teddy', '奶油抱抱', 'preserved', '奶油白花材搭配兩隻玩偶與白色包裝'],
  ['latte', '奶茶木語', 'crafted', '米棕與象牙色的手作花形搭配奶茶色包裝'],
  ['blue', '藍霧星河', 'preserved', '藍紫色玫瑰與棉花搭配黑色包裝'],
  ['peach', '蜜桃晨光', 'preserved', '蜜桃色玫瑰與白色花材搭配麻布包裝'],
  ['ice', '冰藍微光', 'preserved', '冰藍玫瑰與銀色包裝襯出冷色層次'],
  ['blush', '粉雲情書', 'preserved', '粉白玫瑰搭配輕盈白色枝材與緞帶'],
  ['pink-basket', '粉白花信', 'fresh', '粉白花材搭配藤編花籃與細緞帶'],
  ['spring-vase', '春光入瓶', 'fresh', '黃白花材與淡藍點綴搭配白色花器'],
  ['sun-orchid', '金陽白蘭', 'stand', '明黃色花材與垂墜白蘭襯著寬葉', 'stands'],
  ['pink-ribbon', '甜粉花籃', 'fresh', '粉色花朵搭配藤籃與長緞帶'],
  ['violet-celebration', '紫緞花禮', 'fresh', '紫白花材搭配層疊紫色緞帶'],
  ['orange-stand', '橙光正盛', 'stand', '橙黃花材與自然枝葉組成高架花禮', 'stands'],
  ['red-stand', '紅宴花禮', 'stand', '深紅花材襯著向兩側伸展的葉片', 'stands'],
  ['gold-stand', '金橙朝陽', 'stand', '橙黃與白色花材搭配深綠寬葉及長緞帶', 'stands'],
  ['blush-stand', '粉霞花禮', 'stand', '粉色與白色花材搭配深綠寬葉', 'stands'],
  ['blue-stand', '藍調花禮', 'stand', '藍白花材搭配綠葉與長緞帶', 'stands'],
  ['table', '暖白桌景', 'event', '黃白花材沿著白色桌布自然垂落', 'events'],
  ['venue', '白綠花境', 'event', '白花與綠葉勾勒出場地入口與拍照區', 'events'],
  ['red-display', '深紅告白・場景照', 'fresh', '紅玫瑰與白色包裝在室內陳列的樣子'],
];

const categoryLabels = {
  fresh: '鮮花',
  preserved: '永生花',
  crafted: '乾燥／手作花材',
  stand: '高架花禮',
  event: '花藝佈置',
};

const galleries = {
  gifts: document.querySelector('#gallery'),
  stands: document.querySelector('#stand-gallery'),
  events: document.querySelector('#event-gallery'),
};
const detail = document.querySelector('#detail');

for (const [id, name, type, description, section = 'gifts'] of bouquets) {
  const card = document.createElement('article');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'card';
  button.innerHTML = `<img src="work-${id}.webp" alt="" loading="lazy"><span class="card-name">${name}</span><span class="card-category">${categoryLabels[type]}</span>`;
  button.addEventListener('click', () => {
    const photo = document.querySelector('#detail-photo');
    photo.src = `work-${id}.webp`;
    photo.alt = name;
    document.querySelector('#detail-category').textContent = categoryLabels[type];
    document.querySelector('#detail-title').textContent = name;
    document.querySelector('#detail-description').textContent = description;
    detail.showModal();
  });
  card.dataset.category = type;
  card.append(button);
  galleries[section].append(card);
}

// Tap the dark area around the popup to close it
detail.addEventListener('click', (event) => {
  if (event.target === detail) detail.close();
});

// "LINE 詢問" in the popup copies the work's name so it can be pasted into LINE
const detailLine = detail.querySelector('a.button');
detailLine.addEventListener('click', () => {
  const name = document.querySelector('#detail-title').textContent;
  navigator.clipboard?.writeText(`您好！我想詢問「${name}」這款花禮`).catch(() => {});
});

const filters = document.querySelectorAll('.portfolio-filters button');
const galleryStatus = document.querySelector('#gallery-status');

for (const filter of filters) {
  filter.addEventListener('click', () => {
    const category = filter.dataset.filter;
    for (const option of filters) {
      option.setAttribute('aria-pressed', String(option === filter));
    }

    let visibleCount = 0;
    for (const card of galleries.gifts.children) {
      card.hidden = category !== 'all' && card.dataset.category !== category;
      if (!card.hidden) visibleCount++;
    }
    galleryStatus.textContent = `顯示 ${visibleCount} 件花禮作品`;
  });
}
