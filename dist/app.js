const email = 'rajvardhandesai979@gmail.com';
const publicUrlOverride = typeof window.IDENTITY_PUBLIC_URL === 'string' ? window.IDENTITY_PUBLIC_URL.trim() : '';
const isLocalHost = window.location.protocol === 'file:' || ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname);
const publicUrl = publicUrlOverride || (isLocalHost ? '' : window.location.origin + window.location.pathname);
const toast = document.getElementById('toast');
let toastTimer;

function announce(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2300);
}

async function copyText(value, successMessage) {
  try {
    await navigator.clipboard.writeText(value);
    announce(successMessage);
  } catch {
    announce('Copy is unavailable in this browser.');
  }
}

document.getElementById('copy-email').addEventListener('click', () => copyText(email, 'Email copied to clipboard.'));
document.getElementById('copy-url').addEventListener('click', () => {
  if (publicUrl) copyText(publicUrl, 'Card link copied to clipboard.');
  else announce('Set VITE_PUBLIC_SITE_URL after deployment to share the card link.');
});

document.getElementById('save-contact').addEventListener('click', () => {
  const lines = [
    'BEGIN:VCARD', 'VERSION:3.0', 'N:Desai;Rajvardhan;;;', 'FN:Rajvardhan Desai',
    'TITLE:Engineer · Builder · Researcher', 'ADR;TYPE=WORK:;;;;Kolhapur;Maharashtra;India',
    'TEL;TYPE=CELL:+917038282246', `EMAIL;TYPE=INTERNET:${email}`,
    'URL:https://www.linkedin.com/in/rajvardhan-desai-90a713346', 'URL:https://github.com/rajdesai5657',
    'URL:https://www.instagram.com/raj_desai.12?avpt=YTZoY2djYTZxdXZ3&utm_source=qr',
    'URL:https://rajvardhan-hud.preview.emergentagent.com/?utm_source=share', 'END:VCARD'
  ];
  const file = new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/vcard;charset=utf-8' });
  const anchor = document.createElement('a');
  anchor.href = URL.createObjectURL(file);
  anchor.download = 'rajvardhan-desai.vcf';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
  announce('Contact card downloaded.');
});

const qrNote = document.getElementById('qr-note');
const qrImage = document.getElementById('qr-image');
if (publicUrl) {
  const target = new URL(publicUrl, window.location.href).href;
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.content = target;
  const canonical = document.createElement('link');
  canonical.rel = 'canonical';
  canonical.href = target;
  document.head.append(canonical);
  qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&format=svg&margin=0&data=${encodeURIComponent(target)}`;
  qrImage.addEventListener('error', () => {
    qrImage.hidden = true;
    qrNote.hidden = false;
    qrNote.textContent = 'The QR preview could not load. The card link can still be copied.';
  });
  qrImage.addEventListener('load', () => { qrNote.hidden = true; });
} else {
  qrImage.hidden = true;
  qrNote.hidden = false;
  qrNote.textContent = 'The QR code appears after deployment. Set VITE_PUBLIC_SITE_URL at build time, or serve this card from its public URL.';
  document.getElementById('share-description').textContent = 'Configure the public URL to create a shareable code.';
}
