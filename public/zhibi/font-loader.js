(() => {
  const page = document.getElementById('root');
  const loader = document.getElementById('font-loader');
  const message = document.getElementById('font-loader-message');
  const actions = document.getElementById('font-loader-actions');
  const retry = document.getElementById('font-loader-retry');
  const skip = document.getElementById('font-loader-skip');
  if (!page || !loader || !message || !actions || !retry || !skip || !document.fonts?.load) {
    document.documentElement.classList.remove('font-loading');
    return;
  }

  let done = false;
  let slowTimer;
  let attempt = 0;
  page.inert = true;

  const finish = () => {
    if (done) return;
    done = true;
    window.clearTimeout(slowTimer);
    page.inert = false;
    document.documentElement.classList.remove('font-loading');
  };

  const showSlow = () => {
    message.textContent = '字体还在路上，你可以先逛逛。';
    actions.hidden = false;
    retry.hidden = true;
    loader.dataset.state = 'slow';
  };

  const loadFont = (isRetry = false) => {
    const currentAttempt = ++attempt;
    window.clearTimeout(slowTimer);
    message.textContent = '正在载入稚笔字体，请稍等';
    actions.hidden = true;
    retry.hidden = true;
    loader.dataset.state = 'loading';
    slowTimer = window.setTimeout(showSlow, 8000);

    Promise.resolve().then(async () => {
      if (isRetry && window.FontFace) {
        const source = new URL('/zhibi/zhibi.woff2?v=3.28', document.baseURI);
        source.searchParams.set('retry', String(Date.now()));
        const face = await new window.FontFace('Zhibi', `url("${source.href}")`, { style: 'normal', weight: '400' }).load();
        document.fonts.add(face);
        return true;
      }
      return (await document.fonts.load('1em Zhibi', '稚笔')).length > 0;
    }).then((loaded) => {
      if (done || currentAttempt !== attempt) return;
      if (!loaded) throw new Error('Font unavailable');
      finish();
    }).catch(() => {
      if (done || currentAttempt !== attempt) return;
      window.clearTimeout(slowTimer);
      message.textContent = '字体暂时没有加载成功，请重试或先逛逛。';
      actions.hidden = false;
      retry.hidden = false;
      loader.dataset.state = 'error';
    });
  };

  skip.addEventListener('click', finish);
  retry.addEventListener('click', () => loadFont(true));
  loadFont();
})();
