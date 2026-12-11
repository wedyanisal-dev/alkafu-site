// 1. Redirect legacy single-page hash links on the home page
(function redirectLegacyHashes() {
  const isHome = document.body.dataset.page === 'home';
  if (!isHome || !location.hash) return;

  const map = {
    '#pro': 'pro.html',
    '#go': 'go.html',
    '#features': 'pro.html#features',
    '#app': 'pro.html#features',
    '#addons': 'addons.html',
    '#updates': 'addons.html#updates',
    '#buy': 'buy.html',
    '#help': 'help.html',
    '#contact': 'help.html#contact',
    '#policies': 'policies.html',
    '#delivery': 'policies.html#delivery',
    '#refund': 'policies.html#refund',
    '#privacy': 'policies.html#privacy',
    '#terms': 'policies.html#terms',
    '#store': 'policies.html#terms',
  };

  const target = map[location.hash];
  if (target) {
    location.replace(target);
  }
})();

// 2. Interactive screen galleries (works on both pro.html and go.html)
for (const galleryWrap of document.querySelectorAll('.gallery')) {
  const menu = galleryWrap.querySelector('.gallery-menu');
  const image = galleryWrap.querySelector('.gallery-frame img');
  const caption = galleryWrap.querySelector('.gallery-frame figcaption');
  if (!menu || !image || !caption) continue;

  const buttons = [...menu.querySelectorAll('button[data-src]')];
  if (!buttons.length) continue;

  menu.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-src]');
    if (!button) return;

    image.src = button.dataset.src;
    image.alt = button.dataset.alt || '';
    caption.textContent = button.dataset.caption || '';
    for (const choice of buttons) {
      choice.setAttribute('aria-pressed', String(choice === button));
    }
  });
  menu.hidden = false;
}

// 3. Step-by-step purchase & activation guide (buy.html)
const guideToggle = document.getElementById('guide-toggle');
const guideControls = document.getElementById('guide-controls');
const guideCount = document.getElementById('guide-count');
const previousStep = document.getElementById('guide-previous');
const nextStep = document.getElementById('guide-next');
const purchaseSteps = document.getElementById('purchase-steps');

if (guideToggle && guideControls && guideCount && previousStep && nextStep && purchaseSteps) {
  const steps = [...purchaseSteps.children];
  let stepIndex = 0;

  function showGuide() {
    const active = guideToggle.getAttribute('aria-pressed') === 'true';
    guideControls.hidden = !active;
    purchaseSteps.classList.toggle('guided', active);
    steps.forEach((step, index) => {
      step.hidden = active && index !== stepIndex;
    });
    guideCount.textContent = `الخطوة ${stepIndex + 1} من ${steps.length} · ${steps[stepIndex].querySelector('h3').textContent}`;
    previousStep.setAttribute('aria-disabled', String(stepIndex === 0));
    nextStep.setAttribute('aria-disabled', String(stepIndex === steps.length - 1));
  }

  guideToggle.addEventListener('click', () => {
    const active = guideToggle.getAttribute('aria-pressed') === 'true';
    guideToggle.setAttribute('aria-pressed', String(!active));
    guideToggle.textContent = active ? 'امشِ معي خطوة بخطوة' : 'اعرض كل الخطوات';
    if (!active) stepIndex = 0;
    showGuide();
  });
  previousStep.addEventListener('click', () => {
    if (stepIndex === 0) return;
    stepIndex -= 1;
    showGuide();
  });
  nextStep.addEventListener('click', () => {
    if (stepIndex === steps.length - 1) return;
    stepIndex += 1;
    showGuide();
  });
  guideToggle.hidden = false;
}

// 4. Support contact link builder (help.html)
const topic = document.getElementById('topic');
const productSelect = document.getElementById('product');
const whatsapp = document.getElementById('support-whatsapp');
const email = document.getElementById('support-email');
const supportOptions = document.getElementById('support-options');

if (topic && whatsapp && email && supportOptions) {
  const productLabels = {
    pro: 'الكفو Pro (GAC GS8)',
    go: 'الكفو GO (شاشة أندرويد)',
    general: 'الكفو',
  };

  function buildMessage() {
    const productName = productSelect ? (productLabels[productSelect.value] || 'الكفو') : 'الكفو';
    const messages = {
      support: `أحتاج مساعدة في تثبيت أو تحديث ${productName}.`,
      activation: `عندي استفسار بخصوص حوالة أو تفعيل ${productName}.`,
      refund: `أبغى أطلب إلغاء أو استرجاع مبلغ ${productName}.`,
      privacy: 'عندي طلب بخصوص بياناتي الشخصية لدى الكفو.',
    };
    return messages[topic.value] || messages.support;
  }

  function updateSupportLinks() {
    const message = encodeURIComponent(buildMessage());
    whatsapp.href = `https://wa.me/966595203730?text=${message}`;
    email.href = `mailto:Saleh.wed@icloud.com?subject=${encodeURIComponent('دعم الكفو')}&body=${message}`;
  }

  topic.addEventListener('change', updateSupportLinks);
  if (productSelect) productSelect.addEventListener('change', updateSupportLinks);
  updateSupportLinks();
  supportOptions.hidden = false;
}

// 5. Auto-open targeted <details> when linked via hash (policies.html / help.html)
function openLinkedPolicy() {
  if (!location.hash) return;
  const target = document.getElementById(location.hash.slice(1));
  const disclosure = target?.closest('details');
  if (disclosure) disclosure.open = true;
}
window.addEventListener('hashchange', openLinkedPolicy);
openLinkedPolicy();
