document.addEventListener('DOMContentLoaded', function () {
  fetch('./components/navbar.html')
    .then((response) => {
      if (!response.ok) {
        throw new Error('HTTP ' + response.status);
      }
      return response.text();
    })
    .then((data) => {
      document.body.insertAdjacentHTML('afterbegin', data);
      addDynamicStyles();
      initializeMobileMenu();
      initializeSearchModal();
    })
    .catch((error) => console.error('Error loading navbar:', error));
});

function initializeMobileMenu() {
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const closeMenuButton = document.getElementById('close-menu');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuOverlay = document.getElementById('menu-overlay');

  if (!mobileMenuButton || !mobileMenu) return;

  function setMenuIcon(isOpen) {
    const icon = mobileMenuButton.querySelector('i');
    if (!icon) return;
    icon.classList.toggle('fa-bars', !isOpen);
    icon.classList.toggle('fa-times', isOpen);
  }

  function openMobileMenu() {
    mobileMenu.classList.remove('-translate-x-full', 'hidden');
    if (menuOverlay) menuOverlay.classList.remove('hidden');
    mobileMenuButton.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    setMenuIcon(true);
  }

  function closeMobileMenu() {
    mobileMenu.classList.add('-translate-x-full');
    if (menuOverlay) menuOverlay.classList.add('hidden');
    mobileMenuButton.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setMenuIcon(false);
  }

  mobileMenuButton.addEventListener('click', () => {
    const isClosed = mobileMenu.classList.contains('-translate-x-full');
    if (isClosed) {
      openMobileMenu();
    } else {
      closeMobileMenu();
    }
  });

  if (closeMenuButton) {
    closeMenuButton.addEventListener('click', closeMobileMenu);
  }

  if (menuOverlay) {
    menuOverlay.addEventListener('click', closeMobileMenu);
  }

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.classList.contains('-translate-x-full')) {
      closeMobileMenu();
    }
  });
}

function initializeSearchModal() {
  const searchModal = document.getElementById('search-modal');
  const searchButton = document.getElementById('search-button');
  const mobileSearchButton = document.getElementById('mobile-search-button');
  const closeSearch = document.getElementById('close-search');
  const searchInput = searchModal ? searchModal.querySelector('input[name="q"]') : null;

  function openSearchModal() {
    if (!searchModal) return;
    searchModal.classList.remove('none');
    searchModal.classList.add('anim');
    document.body.style.overflow = 'hidden';
    if (searchInput) {
      setTimeout(() => searchInput.focus(), 50);
    }
  }

  function closeSearchModal() {
    if (!searchModal) return;
    searchModal.classList.add('none');
    document.body.style.overflow = '';
  }

  if (searchButton) searchButton.addEventListener('click', openSearchModal);
  if (mobileSearchButton) mobileSearchButton.addEventListener('click', openSearchModal);
  if (closeSearch) closeSearch.addEventListener('click', closeSearchModal);

  if (searchModal) {
    searchModal.addEventListener('click', function (e) {
      if (e.target === searchModal) {
        closeSearchModal();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && searchModal && !searchModal.classList.contains('none')) {
      closeSearchModal();
    }
  });
}

function addDynamicStyles() {
  if (document.getElementById('nav-dynamic-styles')) return;
  const style = document.createElement('style');
  style.id = 'nav-dynamic-styles';
  style.textContent = `
    .anim {
      animation: fadeIn 0.25s ease-in-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .none {
      display: none;
    }

    #mobile-menu {
      transition: transform 0.3s ease-in-out;
    }

    #menu-overlay {
      background-color: rgba(0, 0, 0, 0.5);
    }
  `;
  document.head.appendChild(style);
}
