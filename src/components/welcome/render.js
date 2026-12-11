import { escapeHtml } from '../../html.js';

export function renderWelcome(site) {
  return `    <dialog class="welcome-dialog" aria-labelledby="welcome-title" data-welcome-dialog hidden>
      <div class="welcome-card">
        <button type="button" class="welcome-close" aria-label="Close welcome message" data-dismiss-welcome>&#x2715;</button>
        <p class="welcome-badge">Indigenous owned</p>
        <h2 class="welcome-name" id="welcome-title">Welcome to ${escapeHtml(site.name)}</h2>
        <div class="welcome-divider"></div>
        <p class="welcome-heading">Acknowledgement</p>
        <p class="welcome-text">${escapeHtml(site.acknowledgement)}</p>
        <button type="button" class="button button-light welcome-enter" data-dismiss-welcome autofocus>Enter site</button>
      </div>
    </dialog>`;
}
