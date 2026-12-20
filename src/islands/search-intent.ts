import type { ClientDirective } from 'astro';

const searchIntent: ClientDirective = (load, options, island) => {
  const trigger = document.getElementById('search-open');
  const feedback = document.getElementById('search-feedback');
  const status = feedback?.querySelector('[role="status"]');
  const retry = feedback?.querySelector('button');
  if (!trigger || !feedback || !status || !retry) return;

  const data = document.documentElement.dataset;
  let loading: Promise<void> | undefined;
  let failed = false;
  const showFeedback = () => {
    status.textContent = (failed ? feedback.dataset.error : feedback.dataset.loading) ?? '';
    retry.hidden = !failed;
    feedback.hidden = false;
  };
  const showFailure = () => {
    failed = true;
    if (data.searchRequested === 'true') showFeedback();
  };
  island.addEventListener('astro:hydration-error', showFailure, { once: true });
  const prepare = () => {
    loading ??= load().then(hydrate => hydrate()).then(() => {
      if (!failed) feedback.hidden = true;
    }).catch(error => {
      showFailure();
      console.error('Search dialog failed to load', error);
    });
  };
  const open = (toggle = false) => {
    data.searchRequested = 'true';
    window.dispatchEvent(new CustomEvent('ia:search-open', { detail: { toggle } }));
    if (data.searchRequested === 'true') showFeedback();
    prepare();
  };

  retry.addEventListener('click', () => {
    // 浏览器可能在当前文档内缓存模块加载失败，重开同一页后继续打开搜索。
    history.replaceState({ ...history.state, atlasRetrySearch: true }, '');
    location.reload();
  });
  trigger.addEventListener('focus', prepare);
  trigger.addEventListener('click', () => open());
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && data.searchRequested === 'true') {
      delete data.searchRequested;
      feedback.hidden = true;
    }
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (!event.repeat) open(true);
    }
  });

  const { atlasRetrySearch, ...otherState } = history.state ?? {};
  if (atlasRetrySearch) history.replaceState(otherState, '');
  if (options.value || atlasRetrySearch) open();
  else if (document.activeElement === trigger) prepare();
};

export default searchIntent;
