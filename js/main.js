(() => {
  document.documentElement.classList.add('js');

  const header = document.querySelector('[data-header]');
  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#primary-nav');
  const navigationLinks = [...document.querySelectorAll('#primary-nav a[href^="#"]')];
  const galleryGrid = document.querySelector('[data-drive-gallery]');
  const galleryStatus = document.querySelector('[data-gallery-status]');
  const galleryMoreButton = document.querySelector('[data-gallery-more]');
  const driveGalleryConfig = {
    folderId: '1hIIPS1tgd-DoXgbgCOgkP2zVG8c2_iI1',
    apiKey: 'AIzaSyBEM7nlth8jZWQXC_QnF2icIoW5Deapflg',
  };

  const setHeaderState = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  const closeMenu = () => {
    if (!menuToggle || !navigation) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Otwórz menu');
    navigation.classList.remove('is-open');
  };

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Otwórz menu' : 'Zamknij menu');
    navigation?.classList.toggle('is-open', !isOpen);
  });

  navigationLinks.forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      menuToggle?.focus();
    }
  });

  if (galleryGrid && galleryStatus && galleryMoreButton) {
    let nextGalleryPageToken = '';

    const showGalleryMessage = (message) => {
      galleryStatus.textContent = message;
      galleryStatus.hidden = false;
    };

    const createGalleryCard = (file) => {
      const card = document.createElement('a');
      card.className = 'gallery-card is-visible';
      card.href = file.webViewLink || `https://drive.google.com/file/d/${encodeURIComponent(file.id)}/view`;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
      card.setAttribute('aria-label', `Otwórz zdjęcie: ${file.name}`);

      const image = document.createElement('img');
      image.src = `https://drive.google.com/thumbnail?id=${encodeURIComponent(file.id)}&sz=w1200`;
      image.alt = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
      image.loading = 'lazy';
      image.decoding = 'async';

      const caption = document.createElement('span');
      caption.className = 'gallery-caption';
      caption.textContent = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');

      card.append(image, caption);
      return card;
    };

    const loadGalleryPage = async (pageToken = '') => {
      galleryMoreButton.disabled = true;
      galleryGrid.setAttribute('aria-busy', 'true');
      if (!pageToken) showGalleryMessage('Wczytuję zdjęcia z galerii…');

      const query = new URLSearchParams({
        q: `'${driveGalleryConfig.folderId}' in parents and mimeType contains 'image/' and trashed = false`,
        fields: 'nextPageToken,files(id,name,mimeType,webViewLink)',
        orderBy: 'name',
        pageSize: '100',
        key: driveGalleryConfig.apiKey,
      });
      if (pageToken) query.set('pageToken', pageToken);

      try {
        const response = await fetch(`https://www.googleapis.com/drive/v3/files?${query}`);
        if (!response.ok) throw new Error(`Drive API returned ${response.status}`);
        const data = await response.json();
        const files = (data.files || []).filter((file) => file.mimeType?.startsWith('image/'));

        if (files.length) {
          const cards = files.map(createGalleryCard);
          galleryGrid.append(...cards);
          galleryStatus.hidden = true;
        } else if (!galleryGrid.children.length) {
          showGalleryMessage('W folderze nie ma jeszcze zdjęć do wyświetlenia.');
        }

        nextGalleryPageToken = data.nextPageToken || '';
        galleryMoreButton.hidden = !nextGalleryPageToken;
      } catch (error) {
        console.error('Nie udało się wczytać galerii Google Drive.', error);
        showGalleryMessage('Nie udało się wczytać zdjęć. Otwórz folder Google Drive, aby je zobaczyć.');
        galleryMoreButton.hidden = true;
      } finally {
        galleryGrid.setAttribute('aria-busy', 'false');
        galleryMoreButton.disabled = false;
      }
    };

    if (driveGalleryConfig.apiKey === 'UZUPELNIJ_KLUCZ_GOOGLE_DRIVE_API') {
      galleryGrid.setAttribute('aria-busy', 'false');
      showGalleryMessage('Galeria wymaga skonfigurowania klucza Google Drive API. Szczegóły znajdziesz w README.');
    } else {
      loadGalleryPage();
    }

    galleryMoreButton.addEventListener('click', () => {
      if (nextGalleryPageToken) loadGalleryPage(nextGalleryPageToken);
    });
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const matchingLink = navigationLinks.find((link) => link.hash === `#${entry.target.id}`);
        navigationLinks.forEach((link) => link.removeAttribute('aria-current'));
        matchingLink?.setAttribute('aria-current', 'location');
      });
    }, { rootMargin: '-35% 0px -55% 0px' });

    document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));
  } else {
    document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
  }

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
