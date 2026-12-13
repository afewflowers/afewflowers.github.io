const orderForm = document.querySelector('.order-form');
const orderSize = orderForm.elements.size;
const summary = document.querySelector('#order-summary');
const message = document.querySelector('.order-message');
const status = document.querySelector('#order-status');

for (const card of document.querySelectorAll('[data-size]')) {
  const size = card.dataset.size;
  const price = card.querySelector('span').textContent;
  orderSize.add(new Option(`${size} · ${price}`, size));

  card.addEventListener('click', () => {
    orderSize.value = size;
    message.hidden = true;
    status.textContent = '';
    document.querySelector('#order-form').focus({ preventScroll: true });
  });
}

orderForm.addEventListener('input', () => {
  message.hidden = true;
  status.textContent = '';
});

orderForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(orderForm);
  const lines = [
    '您好！我想詢問几朵花禮',
    `尺寸與參考價　${orderSize.selectedOptions[0].textContent}`,
    `希望日期　${fields.get('date')}`,
    `取花方式　${fields.get('delivery')}`,
    `花禮類型　${fields.get('flowers')}`,
  ];
  for (const [key, label] of [['occasion', '用途'], ['budget', '預算'], ['notes', '其他需求']]) {
    const value = fields.get(key).trim();
    if (value) lines.push(`${label}　${value}`);
  }
  summary.value = lines.join('\n');
  message.hidden = false;
  summary.focus();
});

document.querySelector('#copy-order').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(summary.value);
    status.textContent = '已複製　開啟官方 LINE 後貼上送出';
  } catch {
    summary.select();
    status.textContent = '已選取訊息　請手動複製';
  }
});

// No past dates in the date picker (local time, not UTC)
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
orderForm.elements.date.min = today.toISOString().slice(0, 10);

orderForm.hidden = false;
