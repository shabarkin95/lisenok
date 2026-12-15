/* Installation and fullscreen controls, separate from gameplay and saves. */
(() => {
  let installPrompt = null;
  const standalone = () => navigator.standalone === true ||
    matchMedia('(display-mode: standalone)').matches ||
    matchMedia('(display-mode: fullscreen)').matches;
  const instructions = () => {
    const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    alert(apple
      ? 'В Safari нажмите «Поделиться» → «На экран Домой». Если есть переключатель «Открывать как веб-приложение», включите его. Запускайте игру с новой иконки. Перед переносом сохраните игрока через «Данные».'
      : 'В Chrome или другом совместимом браузере откройте меню ⋮ → «Установить приложение» или «Добавить на главный экран». Запускайте игру с новой иконки. Если установка недоступна, попробуйте Chrome.');
  };
  addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
  });
  addEventListener('appinstalled', () => { installPrompt = null; });
  window.perevalInstall = async () => {
    if (standalone()) { alert('Игра уже открыта как приложение.'); return; }
    if (!installPrompt) { instructions(); return; }
    const prompt = installPrompt;
    installPrompt = null;
    try { await prompt.prompt(); await prompt.userChoice; }
    catch { instructions(); }
  };
  window.perevalFullscreen = async () => {
    const root = document.documentElement;
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) await exit.call(document);
        return;
      }
      if (standalone()) { alert('Игра уже открыта без панелей браузера.'); return; }
      const enter = root.requestFullscreen || root.webkitRequestFullscreen;
      if (!enter) { instructions(); return; }
      await enter.call(root);
    } catch { instructions(); }
  };
})();