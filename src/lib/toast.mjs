const LIFETIME = 3200;
const queue = [];
let showing = false;

function render() {
  const doc = globalThis.document;
  const toast = doc?.getElementById('toast');
  if (!toast || showing) return;
  const item = queue.shift();
  if (!item) {
    toast.hidden = true;
    return;
  }
  showing = true;
  toast.replaceChildren();
  const text = doc.createElement('span');
  text.textContent = item.message;
  toast.append(text);

  if (item.action) {
    const button = doc.createElement('button');
    button.type = 'button';
    button.className = 'toast-action';
    button.textContent = item.action.label;
    button.addEventListener('click', () => {
      item.action.onClick?.();
      queue.length = 0;
      finish();
    });
    toast.append(button);
  }

  toast.hidden = false;
  const timer = Number(toast.dataset.timer || 0);
  if (timer) doc.defaultView.clearTimeout(timer);
  toast.dataset.timer = String(doc.defaultView.setTimeout(finish, item.lifetime || LIFETIME));

  function finish() {
    showing = false;
    doc.defaultView.clearTimeout(Number(toast.dataset.timer || 0));
    toast.dataset.timer = '0';
    render();
  }
}

export function showToast(message, action) {
  queue.push({ message, action });
  render();
}
