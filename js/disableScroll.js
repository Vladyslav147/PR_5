window.disableScroll = function () {
  const scrollY = window.scrollY || window.pageYOffset;
  document.body.dataset.scrollY = scrollY;

  document.body.style.cssText = `
    position: fixed;
    top: -${scrollY}px;
    left: 0;
    width: 100%;
    overflow: hidden;
    height: 100vh;
  `;
};

window.enableScroll = function () {
  const scrollY = Number(document.body.dataset.scrollY || 0);
  document.body.style.cssText = '';
  window.scrollTo({ top: scrollY, behavior: 'instant' });
};