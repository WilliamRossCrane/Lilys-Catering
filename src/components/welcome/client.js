const storageKey = 'lilys_welcome_seen';

function rememberDismissal() {
  try {
    sessionStorage.setItem(storageKey, '1');
  } catch {
    // Some browsers block session storage during local previews.
  }
}

/** @param {HTMLDialogElement} dialog Dismissible welcome shown once per browser session. */
export function mountWelcome(dialog) {
  if (typeof dialog.showModal !== 'function') return;

  try {
    if (sessionStorage.getItem(storageKey)) return;
  } catch {
    // The welcome remains dismissible when storage is unavailable.
  }

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('[data-dismiss-welcome]')) {
      rememberDismissal();
      dialog.close();
    }
  });
  dialog.addEventListener(
    'close',
    () => {
      rememberDismissal();
      dialog.remove();
    },
    { once: true },
  );

  dialog.hidden = false;
  dialog.showModal();
}
