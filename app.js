/* Hash router for Primary School Principal Learner Hub */
((H) => {
  'use strict';
  const root = document.querySelector('main');
  H.load();

  H.render = () => {
    const route = location.hash.slice(1) || 'home';
    const day = /^viec\/(3)\/([1-4])(?:\/[1-6])?$/.exec(route) || /^viec\/([12])\/([123])$/.exec(route);
    document.body.classList.toggle('day-mode', route === 'home' || !!day);
    const session = H.sessions.find(s => s.id === route);
    const view = document.createElement('div');
    root.replaceChildren(view);

    const activeHref = '#' + (
      session ? 'catalog' :
      route.startsWith('module-3') ? 'module-3' :
      route.startsWith('demo-zip') ? 'demo-zip' :
      (route.startsWith('primary-lab') || route.startsWith('huong-dan')) ? 'primary-lab' :
      route.startsWith('assistant') ? 'assistant' :
      route
    );

    for (const link of document.querySelectorAll('.navline nav a, .mobile-dock a')) {
      if (link.getAttribute('href') === activeHref) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }

    if (!H.sessions.length) {
      view.innerHTML = '<section class="panel"><h1>Chưa nạp được dữ liệu khóa học</h1><p>Hãy mở tệp <code>index.html</code> trong thư mục đầy đủ có tệp <code>course.js</code>.</p></section>';
    } else if (route === 'home' || day) {
      H.day(view, day);
    } else if (session) {
      H.reader(view, session);
    } else if (route === 'module-3' || route.startsWith('module-3/')) {
      const tab = route.includes('/') ? route.split('/')[1] : '';
      H.module3(view, tab);
    } else if (route === 'huong-dan' || route.startsWith('huong-dan/')) {
      H.practice(view, route.split('/')[1]);
    } else if (route === 'demo-zip') {
      H.demoZip(view);
    } else if (route === 'primary-lab' || route.startsWith('primary-lab/')) {
      const subId = route.includes('/') ? route.split('/')[1] : '';
      H.primaryLab(view, subId);
    } else if (route === 'assistant' || route.startsWith('assistant/')) {
      const tab = route.includes('/') ? route.split('/')[1] : '';
      H.assistant(view, tab);
    } else if (route === 'profile') {
      H.onboard(view);
    } else if (route === 'portfolio') {
      H.portfolio(view);
    } else if (route === 'catalog') {
      H.catalog(view);
    } else {
      H.home(view);
    }

    const heading = view.querySelector('h1')?.textContent || 'Bàn học Hiệu trưởng Tiểu học';
    document.title = heading + ' · Sổ tay Hiệu trưởng Tiểu học';
  };

  document.querySelector('.skip').onclick = event => {
    event.preventDefault();
    root.focus();
  };

  window.addEventListener('hashchange', () => {
    H.render();
    root.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  });

  H.render();
})(window.Hub);
