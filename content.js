(function () {
  function forceCleanNavigation() {
    const url = new URL(window.location.href);

    if (url.searchParams.has('list')) {
      url.searchParams.delete('list');

      const cleanUrl = url.toString();
      if (cleanUrl !== window.location.href) {
        window.location.replace(cleanUrl);
      }
    }
  }

  forceCleanNavigation();

  // Intercept YouTube SPA navigation BEFORE it settles
  window.addEventListener('yt-navigate-start', forceCleanNavigation);
})();