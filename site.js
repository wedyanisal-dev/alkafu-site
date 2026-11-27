const screens = {
  home: {
    alt: 'الشاشة الرئيسية في الكفو',
    caption: 'الرئيسية · مواقيت الصلاة والقرآن وأدوات المكيّف في مكان واحد.',
  },
  adhan: {
    alt: 'شاشة الأذان تعرض وقت الصلاة',
    caption: 'الأذان · عرض الصلاة وموعدها على شاشة السيارة.',
  },
  split: {
    alt: 'واجهة الكفو تعرض لوحتين جنبًا إلى جنب',
    caption: 'الشاشة المقسومة · شغّل ميزتين جنب بعض داخل الكفو Pro.',
  },
  transfer: {
    alt: 'صفحة نقل الملفات من الجوال إلى شاشة السيارة',
    caption: 'نقل الملفات · استقبل الصوتيات والفيديو والصور من الجوال مع الكفو Pro.',
  },
  phone: {
    alt: 'واجهة الهاتف في الكفو مع البحث وتبويبات الأسماء والمكالمات',
    caption: 'الهاتف · اعرض أسماء ومكالمات الهاتف المتصل وابحث فيها.',
  },
};

const gallery = document.querySelector('.gallery-menu');
const galleryImage = document.getElementById('gallery-image');
const galleryCaption = document.getElementById('gallery-caption');
const galleryButtons = [...gallery.querySelectorAll('button')];

gallery.addEventListener('click', (event) => {
  const button = event.target.closest('[data-screen]');
  if (!button) return;

  const screen = screens[button.dataset.screen];
  galleryImage.src = `img/${button.dataset.screen}.png`;
  galleryImage.alt = screen.alt;
  galleryCaption.textContent = screen.caption;
  for (const choice of galleryButtons) {
    choice.setAttribute('aria-pressed', String(choice === button));
  }
});
gallery.hidden = false;

const guideToggle = document.getElementById('guide-toggle');
const guideControls = document.getElementById('guide-controls');
const guideCount = document.getElementById('guide-count');
const previousStep = document.getElementById('guide-previous');
const nextStep = document.getElementById('guide-next');
const purchaseSteps = document.getElementById('purchase-steps');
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

const supportMessages = {
  support: 'أحتاج مساعدة في تثبيت أو تحديث الكفو OS.',
  activation: 'عندي استفسار بخصوص حوالة أو تفعيل الكفو Pro.',
  refund: 'أبغى أطلب إلغاء أو استرجاع مبلغ الكفو Pro.',
  privacy: 'عندي طلب بخصوص بياناتي الشخصية لدى الكفو.',
};
const topic = document.getElementById('topic');
const whatsapp = document.getElementById('support-whatsapp');
const email = document.getElementById('support-email');

function updateSupportLinks() {
  const message = encodeURIComponent(supportMessages[topic.value]);
  whatsapp.href = `https://wa.me/966595203730?text=${message}`;
  email.href = `mailto:Saleh.wed@icloud.com?subject=${encodeURIComponent('دعم الكفو OS')}&body=${message}`;
}
topic.addEventListener('change', updateSupportLinks);
updateSupportLinks();
document.getElementById('support-options').hidden = false;

function openLinkedPolicy() {
  const target = document.getElementById(location.hash.slice(1));
  const disclosure = target?.closest('details');
  if (disclosure) disclosure.open = true;
}
window.addEventListener('hashchange', openLinkedPolicy);
openLinkedPolicy();
