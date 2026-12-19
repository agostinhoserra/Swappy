/* Swappy 4.3.0 — outside the game engine; uses existing buttons, no saves touched. */
(() => {
  'use strict';
  const topTools = document.querySelector('.toptools');
  if (!topTools || document.querySelector('.sw-menu-toggle')) return;
  const menuButton = document.createElement('button');
  menuButton.type = 'button';
  menuButton.className = 'sw-menu-toggle';
  menuButton.setAttribute('aria-label', 'Abrir menu');
  menuButton.setAttribute('aria-haspopup', 'dialog');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  topTools.append(menuButton);
  const panel = document.createElement('div');
  panel.className = 'sw-drawer-overlay';
  panel.hidden = true;
  panel.innerHTML = `
    <nav class="sw-drawer" role="dialog" aria-modal="true" aria-label="Menu do Swappy">
      <header class="sw-drawer-head"><strong>Menu</strong><button class="sw-drawer-close" type="button" aria-label="Fechar menu">×</button></header>
      <div class="sw-drawer-group">
        <p class="sw-drawer-label">Jogar</p>
        <button class="sw-drawer-link" type="button" data-action="levels">Níveis e modo livre <span aria-hidden="true">›</span></button>
        <button class="sw-drawer-link" type="button" data-action="rules">Regras e poderes <span aria-hidden="true">›</span></button>
        <button class="sw-drawer-link" type="button" data-action="audio">Som e vibração <span aria-hidden="true">›</span></button>
      </div>
      <div class="sw-drawer-group"><p class="sw-drawer-label">Sobre</p>
        <button class="sw-drawer-link" type="button" data-action="about">Informações e copyright <span aria-hidden="true">›</span></button>
      </div>
      <div class="sw-drawer-footer">Swappy · versão 4.3.0<br>© 2026 Swappy</div>
    </nav>`;
  document.body.append(panel);
  const drawer = panel.querySelector('.sw-drawer');
  const closeButton = panel.querySelector('.sw-drawer-close');
  let previousFocus = null;
  function toggle(open) {
    panel.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    if (open) { previousFocus = document.activeElement; closeButton.focus(); }
    else (previousFocus?.isConnected ? previousFocus : menuButton).focus();
  }
  menuButton.addEventListener('click', () => toggle(true));
  closeButton.addEventListener('click', () => toggle(false));
  panel.addEventListener('click', (e) => {if (e.target === panel) toggle(false);});
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault();toggle(false);return; }
    if (e.key !== 'Tab') return;
    const focusable = [...drawer.querySelectorAll('button:not([disabled])')];
    const current = focusable.indexOf(document.activeElement);
    if (e.shiftKey && current <= 0) {e.preventDefault();focusable.at(-1).focus();}
    if (!e.shiftKey && current === focusable.length-1) {e.preventDefault();focusable[0].focus();}
  });
  panel.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]'); if (!btn) return;
    const action = btn.dataset.action;
    toggle(false);
    if (action === 'levels') document.querySelector('#openMap')?.click();
    if (action === 'rules') document.querySelector('#rulesTrigger')?.click();
    if (action === 'audio') document.querySelector('#sound')?.click();
    if (action === 'about') {
      const existing = document.querySelector('#swAbout');
      if (existing) {existing.hidden=false;existing.querySelector('button').focus();return;}
      const about = document.createElement('div');about.id='swAbout';about.className='sw-drawer-overlay';
      about.innerHTML='<section class="sw-drawer" role="dialog" aria-modal="true" aria-label="Sobre Swappy"><header class="sw-drawer-head"><strong>Sobre o Swappy</strong><button type="button" class="sw-drawer-close" aria-label="Fechar">×</button></header><p>Jogo de combinação de formas, com campanha de 30 níveis e modo livre.</p><p>© 2026 Swappy.</p><p>Versão 4.3.0.</p></section>';
      document.body.append(about);
      const close=()=>{about.hidden=true;menuButton.focus()};
      about.querySelector('button').addEventListener('click',close);
      about.addEventListener('click', ev => {if(ev.target===about)close()});
      about.addEventListener('keydown',ev=>{if(ev.key==='Escape')close()});
      about.querySelector('button').focus();
    }
  });
})();
