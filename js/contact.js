import { initMenu } from './menu.js';
import { currentLanguage, initLanguage } from './i18n.js';
import { initTheme } from './theme.js';
import { initScroll } from './scroll.js';
import { translations } from './translations.js';
import {
  getCaptchaToken,
  initCaptcha,
  isCaptchaReady,
  resetCaptcha,
} from './captcha.js';

const form = document.getElementById('contact-form');
const submitButton = form.querySelector('button[type="submit"]');
const status = document.getElementById('form-status');

// Mantém o data-i18n para o texto acompanhar a troca de idioma
function setText(element, key) {
  element.dataset.i18n = key;
  element.innerHTML = translations[currentLanguage][key];
}

function setStatus(type, key = `contact-${type}`) {
  status.className = `form-status ${type}`;
  setText(status, key);
}

function clearStatus() {
  status.className = 'form-status';
  delete status.dataset.i18n;
  status.textContent = '';
}

async function handleSubmit(event) {
  event.preventDefault();
  clearStatus();

  if (!isCaptchaReady()) {
    setStatus('error', 'contact-captcha-unavailable');
    return;
  }
  if (!getCaptchaToken()) {
    setStatus('error', 'contact-captcha');
    return;
  }

  submitButton.disabled = true;
  setText(submitButton, 'contact-sending');

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form),
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error(result.message);

    form.reset();
    setStatus('success');
  } catch (error) {
    console.error('Falha ao enviar o formulário:', error);
    setStatus('error');
  } finally {
    // Cada token do captcha só vale para um envio
    resetCaptcha();
    submitButton.disabled = false;
    setText(submitButton, 'contact-send');
  }
}

initMenu();
initTheme();
initScroll();
initLanguage();
initCaptcha();
form.addEventListener('submit', handleSubmit);
