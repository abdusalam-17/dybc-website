// Keep the menu, names, location and contact details in their original form
document.querySelectorAll('nav, footer, .contacts a, .contacts span').forEach(function (item) {
  item.classList.add('notranslate');
  item.setAttribute('translate', 'no');
});

// Language menu in the bottom-right corner of every page
const box = document.createElement('div');
box.id = 'language-menu';
box.className = 'notranslate';
box.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:100';
document.body.appendChild(box);

window.gtranslateSettings = {
  default_language: 'en',
  native_language_names: true,
  wrapper_selector: '#language-menu',
  languages: ['en','sw','ar','fr','es','pt','de','it','nl','ru','uk','pl','sv','no','da','fi',
    'el','tr','iw','fa','ur','hi','bn','ta','te','mr','gu','pa','ne','si','th','vi','id','ms',
    'tl','zh-CN','zh-TW','ja','ko','am','so','ha','yo','ig','zu','af','ro','cs','hu','bg','sr','hr']
};

const script = document.createElement('script');
script.src = 'https://cdn.gtranslate.net/widgets/latest/dropdown.js';
document.body.appendChild(script);