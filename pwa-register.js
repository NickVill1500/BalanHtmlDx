(() => {
  const scriptUrl = document.currentScript?.src || window.location.href;
  const appRoot = new URL('./', scriptUrl);
  if (!('serviceWorker' in navigator) || !/^https?:$/.test(window.location.protocol)) return;

  window.addEventListener('load', () => {
    navigator.serviceWorker.register(new URL('sw.js', appRoot), { scope: appRoot.pathname })
      .catch(error => console.warn('No se pudo preparar el modo sin conexión de Balan:', error));
  }, { once: true });
})();
