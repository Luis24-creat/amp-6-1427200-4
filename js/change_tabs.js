function toExchangeImage(thumbnail) {
  const mainImg = document.getElementById('img_main');
  if (!mainImg || !thumbnail) return;

  mainImg.src = thumbnail.src;
  if (thumbnail.alt) {
    mainImg.alt = thumbnail.alt;
  }

  const allThumbs = document.querySelectorAll('.thumb-btn');
  allThumbs.forEach((btn) => btn.classList.remove('thumb-active'));

  const parentBtn = thumbnail.closest('.thumb-btn');
  if (parentBtn) {
    parentBtn.classList.add('thumb-active');
  }
}

function viewImage(src, altText) {
  const modal = document.getElementById('image-modal');
  const modalImg = document.getElementById('modal-image');
  if (!modal || !modalImg || !src) return;

  modalImg.src = src;
  modalImg.alt = altText || 'Imagen ampliada del producto';
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('image-modal');
  if (!modal) return;

  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', function () {
  const productTab = document.getElementById('product-tab');
  const imagesTab = document.getElementById('images-tab');
  const infoSection = document.getElementById('information-section');
  const imagesSection = document.getElementById('images-section');
  const imageModal = document.getElementById('image-modal');

  function activateTab(mode) {
    if (!productTab || !imagesTab || !infoSection || !imagesSection) return;
    const showImages = mode === 'images';

    infoSection.classList.toggle('hidden', showImages);
    imagesSection.classList.toggle('hidden', !showImages);

    productTab.classList.toggle('bg-blue-600', !showImages);
    productTab.classList.toggle('text-white', !showImages);
    productTab.classList.toggle('bg-gray-100', showImages);
    productTab.classList.toggle('text-gray-700', showImages);
    productTab.setAttribute('aria-selected', String(!showImages));

    imagesTab.classList.toggle('bg-blue-600', showImages);
    imagesTab.classList.toggle('text-white', showImages);
    imagesTab.classList.toggle('bg-gray-100', !showImages);
    imagesTab.classList.toggle('text-gray-700', !showImages);
    imagesTab.setAttribute('aria-selected', String(showImages));

    const targetPanel = showImages ? imagesSection : infoSection;
    targetPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (productTab) {
    productTab.addEventListener('click', () => activateTab('product'));
  }

  if (imagesTab) {
    imagesTab.addEventListener('click', () => activateTab('images'));
  }

  if (imageModal) {
    imageModal.addEventListener('click', function (e) {
      if (e.target === imageModal) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && imageModal && !imageModal.classList.contains('hidden')) {
      closeModal();
    }
  });
});
