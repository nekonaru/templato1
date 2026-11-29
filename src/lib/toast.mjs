const LIFETIME = 3200;

export function showToast(message) {
  const doc = globalThis.document;
  if (!doc) return;
  const toast = doc.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  const timer = Number(toast.dataset.timer || 0);
  if (timer) doc.defaultView.clearTimeout(timer);
  toast.dataset.timer = String(
    doc.defaultView.setTimeout(() => {
      toast.hidden = true;
    }, LIFETIME),
  );
}
