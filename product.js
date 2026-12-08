const variantButtons = document.querySelectorAll('.variants button');
const productVariantName = document.querySelector('.product-variant-name');
const productPrice = document.querySelector('.price');
const productSku = document.querySelector('.product-titleline small');
const selectedVariant = document.querySelector('.selected-variant');
const buyButton = document.querySelector('[data-add-to-cart]');
const specRows = Array.from(document.querySelectorAll('.specs tr'));
const variantSpec = document.querySelector('[data-variant-spec]');

function findSpecValue(label) {
  const row = specRows.find((item) => item.firstElementChild?.textContent.trim() === label);
  return row?.lastElementChild;
}

const lengthSpec = findSpecValue('Довжина');
const testSpec = findSpecValue('Тест');

variantButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const buttonLabel = button.textContent.trim();
    const titleSuffix = button.dataset.title
      || [button.dataset.length, button.dataset.test].filter(Boolean).join(' ')
      || buttonLabel;

    variantButtons.forEach((item) => {
      const isCurrent = item === button;
      item.classList.toggle('is-selected', isCurrent);
      item.setAttribute('aria-pressed', String(isCurrent));
    });

    if (productPrice && button.dataset.price) {
      productPrice.textContent = button.dataset.price;
    }

    if (productSku && button.dataset.sku) {
      productSku.textContent = `Артикул: ${button.dataset.sku}`;
    }

    if (productVariantName) {
      productVariantName.textContent = titleSuffix;
    }

    if (selectedVariant) {
      selectedVariant.textContent = `Обрано: ${buttonLabel}`;
    }

    if (buyButton) {
      buyButton.dataset.sku = button.dataset.sku || buyButton.dataset.sku;
      buyButton.dataset.variant = buttonLabel;
      buyButton.dataset.priceValue = button.dataset.priceValue || buyButton.dataset.priceValue;
    }

    if (lengthSpec) {
      lengthSpec.textContent = button.dataset.length;
    }

    if (testSpec) {
      testSpec.textContent = button.dataset.test;
    }

    if (variantSpec && button.dataset.specValue) {
      variantSpec.textContent = button.dataset.specValue;
    }
  });
});

const mainPhoto = document.querySelector('.gallery-main img');
const photoButtons = document.querySelectorAll('.thumbs button[data-photo]');

photoButtons.forEach((button) => {
  button.addEventListener('click', () => {
    mainPhoto.src = button.dataset.photo;
    mainPhoto.alt = button.getAttribute('aria-label');

    photoButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle('is-selected', isSelected);
      item.setAttribute('aria-pressed', String(isSelected));
    });
  });
});
