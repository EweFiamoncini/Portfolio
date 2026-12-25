// Sitekey pública que o Web3Forms fornece para o plano gratuito
const SITE_KEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';
const SCRIPT_URL =
  'https://js.hcaptcha.com/1/api.js?render=explicit&recaptchacompat=off&onload=onCaptchaLoad';
const NORMAL_WIDTH = 303;

const container = document.getElementById('captcha');
let widgetId = null;

function render() {
  if (widgetId !== null) window.hcaptcha.remove(widgetId);

  widgetId = window.hcaptcha.render(container, {
    sitekey: SITE_KEY,
    theme: document.body.classList.contains('light-mode') ? 'light' : 'dark',
    size: container.clientWidth < NORMAL_WIDTH ? 'compact' : 'normal',
    hl: document.documentElement.lang.split('-')[0],
  });
}

export const isCaptchaReady = () => widgetId !== null;

export const getCaptchaToken = () => window.hcaptcha.getResponse(widgetId);

export const resetCaptcha = () => window.hcaptcha.reset(widgetId);

export function initCaptcha() {
  window.onCaptchaLoad = () => {
    render();

    // O widget não muda de idioma ou tema depois de criado: recria quando mudarem
    const observer = new MutationObserver(render);
    observer.observe(document.documentElement, { attributeFilter: ['lang'] });
    observer.observe(document.body, { attributeFilter: ['class'] });
  };

  const script = document.createElement('script');
  script.src = SCRIPT_URL;
  script.async = true;
  document.head.append(script);
}
