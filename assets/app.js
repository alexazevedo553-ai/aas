// Troque pelo número real da loja, incluindo DDI (55) e DDD, somente números.
const WHATSAPP_NUMBER = '5541999999999';

document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

document.querySelectorAll('[data-whatsapp]').forEach(link => {
  const product = link.dataset.product;
  const message = product
    ? `Olá! Gostaria de consultar ${product}. Pode me ajudar?`
    : 'Olá! Gostaria de pedir um orçamento para minha obra.';
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  link.target = '_blank';
  link.rel = 'noopener';
});

const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');
if (menuButton && nav) menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.textContent = open ? '×' : '☰';
});

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  document.querySelectorAll('.product-card').forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
  });
}));

const form = document.querySelector('#quote-form');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const text = `Olá! Meu nome é ${data.get('nome')}.\nCidade: ${data.get('cidade')}\nTelefone: ${data.get('telefone')}\n\nPreciso de:\n${data.get('mensagem')}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});
