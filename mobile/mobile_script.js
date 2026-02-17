(function () {
  const mobileUrl = new URL('./mobile_index.html', window.location.href);
  const desktopCandidates = [new URL('../', mobileUrl.href), new URL('/', window.location.origin)];

  function isMobileUserAgent() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile/i.test(navigator.userAgent);
  }

  function isMobileViewport() {
    return window.innerWidth <= 768;
  }

  function shouldUseMobile() {
    return isMobileViewport() || isMobileUserAgent();
  }

  function shouldUseDesktop() {
    return !isMobileViewport() && !isMobileUserAgent();
  }

  const onMobilePage =
    window.location.pathname === mobileUrl.pathname ||
    window.location.pathname.endsWith('/mobile/mobile_index.html');

  if (!onMobilePage && shouldUseMobile()) {
    window.location.replace(mobileUrl.href);
    return;
  }

  if (onMobilePage && shouldUseDesktop()) {
    const navigateDesktop = async function () {
      for (const candidate of desktopCandidates) {
        try {
          const response = await fetch(candidate.href, { method: 'HEAD', cache: 'no-store' });
          if (response.ok) {
            window.location.replace(candidate.href);
            return;
          }
        } catch (error) {
          // Try next candidate
        }
      }
    };

    navigateDesktop();
    return;
  }

  const statusEl = document.getElementById('status');
  const productListEl = document.getElementById('product-list');
  const loadProductsBtn = document.getElementById('load-products-btn');

  if (!statusEl || !productListEl || !loadProductsBtn) {
    return;
  }

  async function getJson(path) {
    const response = await fetch(path, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Request failed');
    }

    return response.json();
  }

  function parseCsvRows(payload) {
    if (!payload || !Array.isArray(payload.rows)) {
      return [];
    }

    if (payload.rows.length > 0 && typeof payload.rows[0] === 'object' && !Array.isArray(payload.rows[0])) {
      return payload.rows;
    }

    if (!Array.isArray(payload.columns)) {
      return payload.rows;
    }

    return payload.rows.map(function (row) {
      return payload.columns.reduce(function (acc, colName, index) {
        acc[colName] = row[index];
        return acc;
      }, {});
    });
  }

  function renderProducts(products) {
    productListEl.innerHTML = '';

    if (!products.length) {
      statusEl.textContent = 'לא נמצאו מוצרים זמינים כרגע.';
      return;
    }

    const fragment = document.createDocumentFragment();

    products.forEach(function (product) {
      const card = document.createElement('article');
      card.className = 'product-card';

      const name = document.createElement('h2');
      name.className = 'product-name';
      name.textContent = product.name || 'ללא שם';

      const price = document.createElement('p');
      price.className = 'product-price';
      const parsedPrice = Number(product.price || 0);
      price.textContent = Number.isFinite(parsedPrice) ? `${parsedPrice.toFixed(2)} ₪` : 'מחיר לא זמין';

      card.appendChild(name);
      card.appendChild(price);
      fragment.appendChild(card);
    });

    productListEl.appendChild(fragment);
    statusEl.textContent = `נטענו ${products.length} מוצרים.`;
  }

  async function loadProducts() {
    statusEl.textContent = 'טוען מוצרים...';

    try {
      const categoriesPayload = await getJson('/api/csv/categories');
      const categories = parseCsvRows(categoriesPayload);
      const activeCategoryIds = new Set(
        categories
          .filter(function (category) {
            return String(category.is_active) === '1';
          })
          .map(function (category) {
            return parseInt(category.id, 10);
          })
      );

      const productsPayload = await getJson('/api/csv/products');
      const allProducts = parseCsvRows(productsPayload);

      const visibleProducts = allProducts
        .filter(function (product) {
          const isActive = String(product.is_active || '1') !== '0';
          const isHidden = String(product.is_hidden || '0') === '1';
          const categoryId = parseInt(product.category_id || 0, 10);
          return isActive && !isHidden && activeCategoryIds.has(categoryId);
        })
        .slice(0, 12);

      renderProducts(visibleProducts);
    } catch (error) {
      console.error('Mobile products load failed:', error);
      statusEl.textContent = 'שגיאה בטעינת מוצרים. נסו שוב בעוד רגע.';
    }
  }

  loadProductsBtn.addEventListener('click', loadProducts);
  loadProducts();
})();
