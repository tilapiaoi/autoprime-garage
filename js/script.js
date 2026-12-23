/* AutoPrime Garage | JavaScript puro */
'use strict';

/* Dados para configurar */
const CONFIG = {
  // Somente dígitos: 55 + DDD + número. O valor atual é demonstrativo.
  whatsapp: '5500000000000',
  instagram: 'https://www.instagram.com/',
  greeting: 'Olá! Vim pelo site da AutoPrime Garage e gostaria de mais informações.'
};

document.documentElement.classList.add('js');

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const whatsappUrl = (message) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;

function initContactLinks() {
  $$('[data-whatsapp]').forEach((link) => {
    link.href = whatsappUrl(CONFIG.greeting);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });
  $$('[data-instagram]').forEach((link) => { link.href = CONFIG.instagram; });
  $('[data-year]').textContent = new Date().getFullYear();
}

function initMenu() {
  const toggle = $('.menu-toggle');
  const nav = $('#menu');

  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', (event) => {
    if (isOpen() && !event.target.closest('.header')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', () => setOpen(false));
}

/* Sombra no header e destaque da seção atual no menu */
function initScrollState() {
  const header = $('.header');
  const links = $$('.nav ul a');
  const sections = links.map((link) => $(link.getAttribute('href')));
  const float = $('.whatsapp-float');
  let waiting = false;

  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
    // No celular, o botão flutuante não cobre os botões da primeira tela
    float.classList.toggle('is-hidden',
      window.innerWidth <= 600 && window.scrollY < window.innerHeight * 0.6);
    const line = window.innerHeight * 0.4;
    const current = sections.filter((s) => s.getBoundingClientRect().top <= line).pop();
    links.forEach((link, i) => {
      if (sections[i] === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    waiting = false;
  };

  window.addEventListener('scroll', () => {
    if (!waiting) {
      waiting = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

function initReveal() {
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.05 });
  items.forEach((item) => observer.observe(item));
}

/* "Orçar" em um cartão já seleciona o serviço no formulário */
function initServiceShortcuts() {
  const select = $('#servico');
  $$('[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      select.value = link.dataset.service;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
  });
}

function formatPhone(value) {
  let d = value.replace(/\D/g, '');
  // Remove o código do país quando o número é colado ou preenchido com +55
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  const split = d.length === 11 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.slice(2, split)}-${d.slice(split)}`;
}

function validateField(field) {
  const value = field.value.trim();
  let error = '';
  if (!value) error = 'Preencha este campo.';
  else if (field.name === 'telefone' && !/^\d{10,11}$/.test(value.replace(/\D/g, ''))) {
    error = 'Informe o DDD e o número.';
  } else if (field.name === 'nome' && value.length < 2) error = 'Informe seu nome.';
  else if (field.name === 'descricao' && value.length < 10) {
    error = 'Descreva com pelo menos 10 caracteres.';
  }
  field.setAttribute('aria-invalid', String(Boolean(error)));
  $(`#${field.id}-erro`).textContent = error;
  return !error;
}

function buildMessage(data) {
  return [
    '*Solicitação de orçamento | AutoPrime Garage*',
    '',
    `Nome: ${data.nome}`,
    `Telefone: ${data.telefone}`,
    `Veículo: ${data.veiculo}`,
    `Serviço: ${data.servico}`,
    `Problema: ${data.descricao}`
  ].join('\n');
}

function initForm() {
  const form = $('#form-orcamento');
  const status = $('.form__status', form);
  const fields = $$('input, select, textarea', form);
  // maxlength maior evita cortar um número colado com +55 antes da máscara
  form.elements.telefone.maxLength = 20;

  fields.forEach((field) => {
    field.addEventListener('input', () => {
      if (field.name === 'telefone') field.value = formatPhone(field.value);
      if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      status.textContent = '';
    });
    field.addEventListener('change', () => {
      if (field.hasAttribute('aria-invalid')) validateField(field);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = fields.filter((field) => !validateField(field));
    if (invalid.length) {
      status.textContent = 'Confira os campos destacados.';
      invalid[0].focus();
      return;
    }

    const data = Object.fromEntries(
      [...new FormData(form)].map(([key, value]) => [key, value.trim()])
    );
    const url = whatsappUrl(buildMessage(data));
    const popup = window.open(url, '_blank');
    if (popup) popup.opener = null;

    // Nada foi enviado ainda: o envio acontece dentro do WhatsApp
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Abrir WhatsApp';
    status.replaceChildren(
      popup ? 'Mensagem pronta. Confirme o envio no WhatsApp. Não abriu? '
            : 'O navegador bloqueou a nova aba. Toque para continuar: ',
      link
    );
  });
}

function initLightbox() {
  const dialog = $('.lightbox');
  const triggers = $$('.gallery button');
  if (typeof dialog.showModal !== 'function') return;
  const image = $('img', dialog);
  const caption = $('figcaption', dialog);
  let index = 0;

  const show = (next) => {
    index = (next + triggers.length) % triggers.length;
    const { full, caption: text } = triggers[index].dataset;
    image.src = full;
    image.alt = $('img', triggers[index]).alt;
    caption.textContent = `${text} (${index + 1} de ${triggers.length})`;
  };

  triggers.forEach((button, i) => button.addEventListener('click', () => {
    show(i);
    dialog.showModal();
    document.body.classList.add('is-locked');
  }));

  $('.lightbox__close', dialog).addEventListener('click', () => dialog.close());
  $('.lightbox__prev', dialog).addEventListener('click', () => show(index - 1));
  $('.lightbox__next', dialog).addEventListener('click', () => show(index + 1));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('is-locked');
    triggers[index].focus();
  });
}

initContactLinks();
initMenu();
initScrollState();
initReveal();
initServiceShortcuts();
initForm();
initLightbox();
