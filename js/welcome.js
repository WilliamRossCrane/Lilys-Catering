// Acknowledgement pop-up. Shows once per browser session, on whichever page a visitor lands on first.
(function () {
  var KEY = 'lilys_welcome_seen';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
  if (typeof HTMLDialogElement === 'undefined') return;

  var ACK = 'I acknowledge and pay my respects to all First Nations peoples, their heritage and ongoing cultural connections, to Elders past and present, and to emerging Community Leaders.';

  function build() {
    var dialog = document.createElement('dialog');
    dialog.className = 'welcome-dialog';
    dialog.setAttribute('aria-labelledby', 'welcome-title');
    dialog.innerHTML =
      '<div class="welcome-card">' +
      '<button type="button" class="welcome-close" aria-label="Close welcome message">&#x2715;</button>' +
      '<p class="welcome-badge">Indigenous owned</p>' +
      '<h2 class="welcome-name" id="welcome-title">Welcome to Lily’s Catering</h2>' +
      '<div class="welcome-divider"></div>' +
      '<p class="welcome-heading">Acknowledgement</p>' +
      '<p class="welcome-text"></p>' +
      '<button type="button" class="button button-light welcome-enter" autofocus>Enter site</button>' +
      '</div>';
    dialog.querySelector('.welcome-text').textContent = ACK;

    function close() {
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      dialog.close();
    }
    dialog.querySelector('.welcome-close').addEventListener('click', close);
    dialog.querySelector('.welcome-enter').addEventListener('click', close);
    dialog.addEventListener('click', function (e) { if (e.target === dialog) close(); });
    dialog.addEventListener('close', function () {
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      dialog.remove();
    });
    document.body.appendChild(dialog);
    dialog.showModal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
