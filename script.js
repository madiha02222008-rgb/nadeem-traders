const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const langToggle = document.querySelector('[data-lang-toggle]');
const recommendationForm = document.getElementById('recommendationForm');
const recommendationResult = document.getElementById('recommendationResult');
const leadForm = document.getElementById('leadForm');
const quoteForm = document.getElementById('quoteForm');
const estimateOutput = document.getElementById('estimateOutput');
const quoteType = document.getElementById('quoteType');
const quoteQty = document.getElementById('quoteQty');
const quoteProduct = document.getElementById('quoteProduct');

const dictionary = {
  en: {
    heroEyebrow: 'Factory Direct Steel Almirah Manufacturer',
    heroHeading: 'Premium steel storage solutions that protect your assets and elevate your space.',
    heroText: 'We manufacture durable steel almirahs, lockers, office cabinets, and industrial storage systems for homes, schools, hospitals, factories, and government institutions with fast delivery and custom dimensions.',
    heroCtaPrimary: 'Book Free Consultation',
    heroCtaSecondary: 'Explore Products',
    recommendTitle: 'Find your ideal storage system',
    recommendUse: 'Use Case',
    recommendSize: 'Capacity',
    recommendButton: 'Recommend',
    recommendResult: 'A premium 3-door steel almirah is ideal for most homes and small offices.'
  },
  hi: {
    heroEyebrow: 'फैक्टरी डायरेक्ट स्टील अलमारी निर्माता',
    heroHeading: 'प्रीमियम स्टील स्टोरेज सिस्टम जो आपके सामान की रक्षा करें और स्थान को अधिक आकर्षक बनाएँ।',
    heroText: 'हम घरों, स्कूलों, अस्पतालों, कारखानों और सरकारी संस्थानों के लिए टिकाऊ स्टील अलमारी, लकर्स, ऑफिस कैबिनेट और औद्योगिक स्टोरेज सिस्टम बनाते हैं, साथ ही तेज डिलीवरी और कस्टम माप भी देते हैं।',
    heroCtaPrimary: 'मुफ़्त परामर्श बुक करें',
    heroCtaSecondary: 'उत्पाद देखें',
    recommendTitle: 'अपना आदर्श स्टोरेज सिस्टम खोजें',
    recommendUse: 'उपयोग का उद्देश्य',
    recommendSize: 'क्षमता',
    recommendButton: 'सिफारिश करें',
    recommendResult: 'अधिकांश घरों और छोटे कार्यालयों के लिए प्रीमियम 3-डोर स्टील अलमारी सबसे उपयुक्त है.'
  }
};

const STORAGE_KEYS = {
  bookings: 'nadeemBookings',
  business: 'nadeemBusinessInfo',
  hero: 'nadeemHeroContent',
  products: 'nadeemProducts',
  gallery: 'nadeemGalleryItems',
  logo: 'nadeemLogo',
  ownerPassword: 'nadeemOwnerPassword',
  ownerAuth: 'nadeemOwnerAuth',
  projectPhotos: 'nadeemProjectPhotos'
};

const defaultBusinessInfo = {
  phone: '+91 7830923146',
  whatsapp: '+917830923146',
  address: 'Industrial Area, Budaun, Uttar Pradesh, India',
  email: 'sales@nadeemtraders.com'
};

const defaultHeroContent = {
  title: 'Premium steel storage solutions that protect your assets and elevate your space.',
  text: 'We manufacture durable steel almirahs, lockers, office cabinets, and industrial storage systems for homes, schools, hospitals, factories, and government institutions with fast delivery and custom dimensions.',
  primary: 'Book Free Consultation',
  secondary: 'Explore Products'
};

const defaultProducts = [
  {
    title: 'Premium Steel Almirah',
    description: 'Three-door, powder-coated steel storage with secure locking and custom shelving.',
    price: '₹24,000+',
    image: 'logo.svg'
  },
  {
    title: 'Office Storage Cabinet',
    description: 'Space-efficient filing cabinets for modern offices and government setups.',
    price: '₹18,000+',
    image: 'logo.svg'
  },
  {
    title: 'Steel Locker System',
    description: 'Heavy-duty lockers for schools, hospitals, gyms, and facilities.',
    price: '₹16,000+',
    image: 'logo.svg'
  }
];

const defaultGalleryItems = [
  { src: 'logo.svg', alt: 'Manufacturing unit' },
  { src: 'logo.svg', alt: 'Installed steel almirah' },
  { src: 'logo.svg', alt: 'Office cabinet project' }
];

function toggleNav() {
  if (siteNav) siteNav.classList.toggle('open');
}

function updateLanguage(lang) {
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n');
    if (dictionary[lang] && dictionary[lang][key]) {
      element.textContent = dictionary[lang][key];
    }
  });
  if (langToggle) langToggle.textContent = lang === 'en' ? 'हिंदी' : 'English';
}

function getStored(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return fallback;
    return JSON.parse(saved);
  } catch (error) {
    console.error('Storage read error', error);
    return fallback;
  }
}

function setStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Storage write error', error);
  }
}

function setStatus(target, message, type = 'info') {
  if (!target) return;
  target.textContent = message;
  target.className = `form-status ${type}`;
}

function readBusinessInfo() {
  return getStored(STORAGE_KEYS.business, defaultBusinessInfo);
}

function saveBusinessInfo(info) {
  setStored(STORAGE_KEYS.business, info);
  applyBusinessInfo();
}

function applyBusinessInfo() {
  const info = readBusinessInfo();
  const phoneUri = info.phone.replace(/[^0-9+]/g, '');
  const whatsappUri = info.whatsapp.replace(/[^0-9]/g, '');

  document.querySelectorAll('[data-contact-phone]').forEach((element) => {
    element.textContent = info.phone;
    element.href = `tel:${phoneUri}`;
  });
  document.querySelectorAll('[data-contact-whatsapp]').forEach((element) => {
    element.href = `https://wa.me/${whatsappUri}`;
    element.textContent = info.whatsapp;
  });
  document.querySelectorAll('[data-contact-address]').forEach((element) => {
    element.textContent = info.address;
  });
  document.querySelectorAll('[data-contact-email]').forEach((element) => {
    element.textContent = info.email;
    element.href = `mailto:${info.email}`;
  });
  document.querySelectorAll('[data-contact-phone-link]').forEach((element) => {
    element.href = `tel:${phoneUri}`;
  });
  document.querySelectorAll('a[href^="tel:"]').forEach((element) => {
    element.textContent = info.phone;
    element.href = `tel:${phoneUri}`;
  });
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((element) => {
    element.href = `https://wa.me/${whatsappUri}`;
  });
}

function loadLogo() {
  const storedLogo = getStored(STORAGE_KEYS.logo, null);
  const fallback = 'logo.svg';
  const source = storedLogo || fallback;
  document.querySelectorAll('.logo-image').forEach((image) => {
    image.src = source;
    image.alt = 'Nadeem Traders logo';
  });
  const logoPreview = document.getElementById('logoPreview');
  if (logoPreview) {
    logoPreview.innerHTML = '';
    const img = document.createElement('img');
    img.src = source;
    img.alt = 'Current logo';
    logoPreview.appendChild(img);
  }
}

function applyHeroContent() {
  const hero = getStored(STORAGE_KEYS.hero, defaultHeroContent);
  const heroTitle = document.getElementById('heroTitle');
  const heroText = document.getElementById('heroDescription');
  if (heroTitle) heroTitle.textContent = hero.title;
  if (heroText) heroText.textContent = hero.text;
  const primaryButton = document.getElementById('heroPrimaryCta');
  const secondaryButton = document.getElementById('heroSecondaryCta');
  if (primaryButton) primaryButton.textContent = hero.primary;
  if (secondaryButton) secondaryButton.textContent = hero.secondary;
}

function renderProducts() {
  const container = document.getElementById('productList');
  if (!container) return;
  const products = getStored(STORAGE_KEYS.products, defaultProducts);
  container.innerHTML = '';
  products.forEach((product) => {
    const article = document.createElement('article');
    article.className = 'product-card';
    article.innerHTML = `
      <img src="${product.image || 'logo.svg'}" alt="${product.title}" loading="lazy" />
      <h3>${product.title}</h3>
      <p>${product.description}</p>
      <span class="price-pill">${product.price}</span>
      <a class="text-link" href="booking.html">Request Quote →</a>
    `;
    container.appendChild(article);
  });
}

function renderGallery() {
  const container = document.getElementById('galleryGrid');
  if (!container) return;
  const items = getStored(STORAGE_KEYS.gallery, defaultGalleryItems);
  container.innerHTML = '';
  items.forEach((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery-item';
    button.innerHTML = `<img src="${item.src}" alt="${item.alt}" loading="lazy" />`;
    button.addEventListener('click', () => openLightbox(item.src, item.alt));
    container.appendChild(button);
  });
}

function openLightbox(src, alt) {
  let lightbox = document.getElementById('lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.className = 'lightbox hidden';
    lightbox.innerHTML = '<div class="lightbox-card"><button class="modal-close" type="button" aria-label="Close">×</button><img src="" alt="" /></div>';
    document.body.appendChild(lightbox);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox || event.target.classList.contains('modal-close')) {
        lightbox.classList.add('hidden');
      }
    });
  }
  const image = lightbox.querySelector('img');
  image.src = src;
  image.alt = alt;
  lightbox.classList.remove('hidden');
}

function renderAdminProducts() {
  const container = document.getElementById('productEditorList');
  if (!container) return;
  const products = getStored(STORAGE_KEYS.products, defaultProducts);
  container.innerHTML = '';
  products.forEach((product, index) => {
    const card = document.createElement('div');
    card.className = 'admin-editor-card';
    card.innerHTML = `
      <label>
        <span>Product name</span>
        <input type="text" name="product-title-${index}" value="${product.title}" />
      </label>
      <label>
        <span>Description</span>
        <textarea name="product-description-${index}" rows="3">${product.description}</textarea>
      </label>
      <label>
        <span>Price</span>
        <input type="text" name="product-price-${index}" value="${product.price}" />
      </label>
      <label>
        <span>Image</span>
        <input type="file" class="product-image-input" data-product-index="${index}" accept="image/*" />
      </label>
      <img src="${product.image || 'logo.svg'}" alt="${product.title}" class="admin-preview" loading="lazy" />
    `;
    container.appendChild(card);
  });
}

function readAdminProducts() {
  const container = document.getElementById('productEditorList');
  if (!container) return [];
  const products = [];
  const cards = container.querySelectorAll('.admin-editor-card');
  cards.forEach((card, index) => {
    const title = card.querySelector(`input[name="product-title-${index}"]`).value.trim();
    const description = card.querySelector(`textarea[name="product-description-${index}"]`).value.trim();
    const price = card.querySelector(`input[name="product-price-${index}"]`).value.trim();
    const imageInput = card.querySelector('.product-image-input');
    const image = imageInput && imageInput.dataset.imageData ? imageInput.dataset.imageData : getStored(STORAGE_KEYS.products, defaultProducts)[index]?.image || 'logo.svg';
    if (title) {
      products.push({ title, description, price, image });
    }
  });
  return products;
}

function renderGalleryManager() {
  const container = document.getElementById('galleryManagerList');
  if (!container) return;
  const items = getStored(STORAGE_KEYS.gallery, defaultGalleryItems);
  container.innerHTML = '';
  items.forEach((item, index) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'upload-preview-item';
    wrapper.innerHTML = `
      <img src="${item.src}" alt="${item.alt}" loading="lazy" />
      <p>${item.alt}</p>
      <div class="admin-actions">
        <button class="btn btn-secondary" type="button" data-replace-index="${index}">Replace</button>
        <button class="btn btn-secondary" type="button" data-remove-index="${index}">Delete</button>
      </div>
    `;
    container.appendChild(wrapper);
  });
}

function readGalleryItems() {
  return getStored(STORAGE_KEYS.gallery, defaultGalleryItems);
}

function saveGalleryItems(items) {
  setStored(STORAGE_KEYS.gallery, items);
  renderGallery();
  renderGalleryManager();
}

function readBookings() {
  return getStored(STORAGE_KEYS.bookings, []);
}

function saveBookings(bookings) {
  setStored(STORAGE_KEYS.bookings, bookings);
  renderBookings();
}

function renderBookings() {
  const container = document.getElementById('bookingsList');
  if (!container) return;
  const bookings = readBookings();
  if (!bookings.length) {
    container.innerHTML = '<p>No bookings recorded yet.</p>';
    return;
  }
  container.innerHTML = bookings.map((booking) => `
    <article class="booking-card">
      <strong>${booking.name}</strong>
      <p>${booking.phone}</p>
      <p><strong>Product:</strong> ${booking.product}</p>
      <p><strong>Quantity:</strong> ${booking.quantity}</p>
      <p><strong>Delivery:</strong> ${booking.deliveryDate}</p>
      <p><strong>Address:</strong> ${booking.address}</p>
      <p><strong>Details:</strong> ${booking.details}</p>
      <p><small>${booking.submissionDate}</small></p>
    </article>
  `).join('');
}

function renderBookingConfirmation() {
  const statusNode = document.getElementById('confirmationStatus');
  const detailNode = document.getElementById('confirmationDetails');
  if (!statusNode) return;
  const lastBooking = getStored('nadeemLastBooking', null);
  if (!lastBooking) {
    statusNode.textContent = 'Your request has been received and saved.';
    if (detailNode) detailNode.innerHTML = '<p>Our team will contact you shortly.</p>';
    return;
  }
  statusNode.textContent = `Booking received for ${lastBooking.product}.`;
  if (detailNode) {
    detailNode.innerHTML = `
      <ul>
        <li><strong>Name:</strong> ${lastBooking.name}</li>
        <li><strong>Phone:</strong> ${lastBooking.phone}</li>
        <li><strong>Quantity:</strong> ${lastBooking.quantity}</li>
        <li><strong>Delivery:</strong> ${lastBooking.deliveryDate}</li>
        <li><strong>Address:</strong> ${lastBooking.address}</li>
      </ul>
    `;
  }
}

function isOwnerAuthenticated() {
  return sessionStorage.getItem(STORAGE_KEYS.ownerAuth) === 'true' || localStorage.getItem(STORAGE_KEYS.ownerAuth) === 'true';
}

function showAdminDashboard() {
  const accessSection = document.getElementById('accessSection');
  const dashboardSection = document.getElementById('dashboardSection');
  if (!accessSection || !dashboardSection) return;
  accessSection.classList.add('hidden');
  dashboardSection.classList.remove('hidden');
}

function showAdminAccess() {
  const accessSection = document.getElementById('accessSection');
  const dashboardSection = document.getElementById('dashboardSection');
  if (!accessSection || !dashboardSection) return;
  accessSection.classList.remove('hidden');
  dashboardSection.classList.add('hidden');
}

function setupAdminPage() {
  const setupForm = document.getElementById('setupForm');
  const loginForm = document.getElementById('loginForm');
  const logoutButton = document.getElementById('logoutButton');
  const accessHint = document.getElementById('accessHint');
  const password = getStored(STORAGE_KEYS.ownerPassword, '');

  if (!setupForm || !loginForm) return;

  if (!password) {
    setupForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
    if (accessHint) accessHint.textContent = 'Set an owner password to unlock the dashboard.';
  } else {
    setupForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
    if (accessHint) accessHint.textContent = 'Enter the owner password to access the dashboard.';
  }

  if (isOwnerAuthenticated()) {
    showAdminDashboard();
  }

  setupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const newPassword = document.getElementById('setupPassword').value;
    const confirmPassword = document.getElementById('setupConfirm').value;
    if (!newPassword || newPassword !== confirmPassword) {
      setStatus(accessHint, 'Passwords must match.', 'error');
      return;
    }
    setStored(STORAGE_KEYS.ownerPassword, newPassword);
    setStored(STORAGE_KEYS.ownerAuth, true);
    sessionStorage.setItem(STORAGE_KEYS.ownerAuth, 'true');
    setStatus(accessHint, 'Owner password created. Access granted.', 'success');
    showAdminDashboard();
  });

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const enteredPassword = document.getElementById('loginPassword').value;
    const storedPassword = getStored(STORAGE_KEYS.ownerPassword, '');
    if (enteredPassword === storedPassword) {
      setStored(STORAGE_KEYS.ownerAuth, true);
      sessionStorage.setItem(STORAGE_KEYS.ownerAuth, 'true');
      setStatus(accessHint, 'Access granted.', 'success');
      showAdminDashboard();
    } else {
      setStatus(accessHint, 'Incorrect password. Try again.', 'error');
    }
  });

  logoutButton.addEventListener('click', () => {
    sessionStorage.removeItem(STORAGE_KEYS.ownerAuth);
    localStorage.removeItem(STORAGE_KEYS.ownerAuth);
    showAdminAccess();
    if (accessHint) accessHint.textContent = 'You are logged out.';
  });
}

function bindAdminForms() {
  const settingsForm = document.getElementById('settingsForm');
  const heroForm = document.getElementById('heroForm');
  const productsForm = document.getElementById('productsForm');
  const logoInput = document.getElementById('logoInput');
  const clearLogoButton = document.getElementById('clearLogoButton');
  const galleryInput = document.getElementById('galleryInput');
  const galleryManagerList = document.getElementById('galleryManagerList');
  const productEditorList = document.getElementById('productEditorList');

  if (settingsForm) {
    const info = readBusinessInfo();
    document.getElementById('companyPhone').value = info.phone;
    document.getElementById('companyWhatsapp').value = info.whatsapp;
    document.getElementById('companyAddress').value = info.address;
    document.getElementById('companyEmail').value = info.email;
    settingsForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const nextInfo = {
        phone: document.getElementById('companyPhone').value.trim(),
        whatsapp: document.getElementById('companyWhatsapp').value.trim(),
        address: document.getElementById('companyAddress').value.trim(),
        email: document.getElementById('companyEmail').value.trim()
      };
      saveBusinessInfo(nextInfo);
    });
  }

  if (heroForm) {
    const hero = getStored(STORAGE_KEYS.hero, defaultHeroContent);
    document.getElementById('heroTitleInput').value = hero.title;
    document.getElementById('heroTextInput').value = hero.text;
    document.getElementById('heroPrimaryInput').value = hero.primary;
    document.getElementById('heroSecondaryInput').value = hero.secondary;
    heroForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const nextHero = {
        title: document.getElementById('heroTitleInput').value.trim(),
        text: document.getElementById('heroTextInput').value.trim(),
        primary: document.getElementById('heroPrimaryInput').value.trim(),
        secondary: document.getElementById('heroSecondaryInput').value.trim()
      };
      setStored(STORAGE_KEYS.hero, nextHero);
      applyHeroContent();
    });
  }

  if (productsForm) {
    renderAdminProducts();
    productsForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const nextProducts = readAdminProducts();
      setStored(STORAGE_KEYS.products, nextProducts);
      renderProducts();
    });
  }

  if (logoInput) {
    logoInput.addEventListener('change', (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        setStored(STORAGE_KEYS.logo, reader.result);
        loadLogo();
      };
      reader.readAsDataURL(file);
    });
  }

  if (clearLogoButton) {
    clearLogoButton.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEYS.logo);
      loadLogo();
    });
  }

  if (galleryInput) {
    galleryInput.addEventListener('change', (event) => {
      const files = Array.from(event.target.files || []);
      if (!files.length) return;
      const readers = files.map((file) => new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve({ src: reader.result, alt: file.name });
        reader.readAsDataURL(file);
      }));
      Promise.all(readers).then((items) => {
        const nextItems = [...readGalleryItems(), ...items];
        saveGalleryItems(nextItems);
      });
    });
  }

  if (galleryManagerList) {
    renderGalleryManager();
    galleryManagerList.addEventListener('click', (event) => {
      const removeButton = event.target.closest('[data-remove-index]');
      const replaceButton = event.target.closest('[data-replace-index]');
      const items = readGalleryItems();
      if (removeButton) {
        const index = Number(removeButton.getAttribute('data-remove-index'));
        items.splice(index, 1);
        saveGalleryItems(items);
      }
      if (replaceButton) {
        const index = Number(replaceButton.getAttribute('data-replace-index'));
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = () => {
          const file = input.files && input.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            items[index] = { src: reader.result, alt: file.name };
            saveGalleryItems(items);
          };
          reader.readAsDataURL(file);
        };
        input.click();
      }
    });
  }

  if (productEditorList) {
    productEditorList.addEventListener('change', (event) => {
      const input = event.target.closest('.product-image-input');
      if (!input) return;
      const file = input.files && input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        input.dataset.imageData = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }
}

function initBookingForm() {
  const bookingForm = document.getElementById('bookingForm');
  const bookingStatus = document.getElementById('bookingStatus');
  if (!bookingForm) return;

  bookingForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
     const booking = {
  name: formData.get('name')?.toString().trim() || '',
  phone: formData.get('phone')?.toString().trim() || '',
  email: formData.get('email')?.toString().trim() || '',
  product: formData.get('product')?.toString().trim() || '',
  quantity: formData.get('quantity')?.toString().trim() || '',
  bookingDate: formData.get('bookingDate')?.toString().trim() || '',
  deliveryDate: formData.get('deliveryDate')?.toString().trim() || '',
  address: formData.get('address')?.toString().trim() || '',
  details: formData.get('details')?.toString().trim() || '',
  submissionDate: new Date().toLocaleString('en-IN')
};

    const missingFields = ['name', 'phone', 'product', 'quantity', 'deliveryDate', 'address'].filter((key) => !booking[key]);
    if (missingFields.length) {
      setStatus(bookingStatus, 'Please complete all required booking details before sending.', 'error');
      return;
    }

    const bookings = readBookings();
    bookings.unshift(booking);
    setStored(STORAGE_KEYS.bookings, bookings);
    setStored('nadeemLastBooking', booking);
    renderBookings();   

    const scriptUrl =   'https://script.google.com/macros/s/AKfycbw75i8aQep_D8MAYTpHG68wkSKUcHFiao4rticteVX8-jW09uzDelxoO04Jswrf_G614g/exec';
    const params = new URLSearchParams();
    params.append('Name', booking.name);
    params.append('Phone Number', booking.phone);
    params.append('Email', booking.email);
    params.append('Booking Date', booking.bookingDate);
    params.append('Product', booking.product);
    params.append('Quantity', booking.quantity);
    params.append('Delivery Date', booking.deliveryDate);
    params.append('Customer Details / Address', booking.address);
    params.append('Additional Details', booking.details);
    params.append('Submission Date', booking.submissionDate);
    params.append('name', booking.name);
    params.append('phone', booking.phone);
    params.append('email', booking.email);
    params.append('bookingDate', booking.bookingDate);
    params.append('product', booking.product);
    params.append('quantity', booking.quantity);
    params.append('deliveryDate', booking.deliveryDate);
    params.append('address', booking.address);
    params.append('details', booking.details);
    params.append('submissionDate', booking.submissionDate);

    try {
      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: params.toString()
      });

      setStatus(bookingStatus, 'Booking submitted successfully. Our team will follow up shortly.', 'success');
      bookingForm.reset();
    } catch (error) {
      console.error('Booking submission error', error);
      setStatus(bookingStatus, 'Submission failed. Please contact us directly or try again shortly.', 'error');
    }
  });
}

function initContactForm() {
  const contactForm = document.getElementById('leadForm');
  const contactStatus = document.getElementById('contactStatus');
  if (!contactForm) return;
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get('name')?.toString().trim() || '';
    const email = formData.get('email')?.toString().trim() || '';
    const phone = formData.get('phone')?.toString().trim() || '';
    if (!name || !email || !phone) {
      setStatus(contactStatus, 'Please add your name, email, and phone number.', 'error');
      return;
    }
    setStatus(contactStatus, 'Thank you. Our team will contact you shortly.', 'success');
    contactForm.reset();
  });
}

function initQuoteEstimator() {
  if (!quoteForm || !estimateOutput) return;
  quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const type = quoteType?.value || 'Advance';
    const qty = Number(quoteQty?.value || 1);
    const product = quoteProduct?.value || 'Steel Almirah';
    const basePrice = product.includes('Locker') ? 18000 : 24000;
    const total = basePrice * qty;
    estimateOutput.textContent = `${type} payment estimate for ${qty} ${product}: ₹${total.toLocaleString('en-IN')} + GST`;
  });
}

function initRecommendationForm() {
  if (!recommendationForm) return;
  recommendationForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const useCase = document.getElementById('useCase').value;
    const capacity = document.getElementById('capacity').value;
    let product = 'Premium steel almirah';
    if (useCase === 'office') product = 'Office storage cabinet';
    if (useCase === 'school') product = 'Locker system';
    if (useCase === 'factory') product = 'Industrial shelving unit';
    if (capacity === 'large') product = `${product} with extra capacity`;
    if (recommendationResult) recommendationResult.textContent = `Recommended: ${product}. Our team will suggest the ideal configuration for your project.`;
  });
}

function initMobileNav() {
  if (menuToggle) menuToggle.addEventListener('click', toggleNav);
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const nextLang = langToggle.textContent === 'हिंदी' ? 'hi' : 'en';
      updateLanguage(nextLang);
    });
  }
}

function injectSeoAssets() {
  const favicon = document.querySelector('link[rel="icon"]');
  if (!favicon) {
    const link = document.createElement('link');
    link.rel = 'icon';
    link.href = 'favicon.svg';
    link.type = 'image/svg+xml';
    document.head.appendChild(link);
  }
  const canonical = document.querySelector('link[rel="canonical"]');
  const pagePath = window.location.pathname === '/' ? '/index.html' : window.location.pathname;
  const canonicalUrl = `https://www.nadeemtraders.com${pagePath.replace(/\\/g, '/')}`;
  if (!canonical) {
    const link = document.createElement('link');
    link.rel = 'canonical';
    link.href = canonicalUrl;
    document.head.appendChild(link);
  }
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (!descriptionMeta) {
    const meta = document.createElement('meta');
    meta.name = 'description';
    meta.content = 'Nadeem Traders manufactures premium steel almirahs, lockers, office cabinets, and custom storage solutions.';
    document.head.appendChild(meta);
  }
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (!ogTitle) {
    const meta = document.createElement('meta');
    meta.property = 'og:title';
    meta.content = document.title || 'Nadeem Traders';
    document.head.appendChild(meta);
  }
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (!ogDescription) {
    const meta = document.createElement('meta');
    meta.property = 'og:description';
    meta.content = 'Fast-delivery steel storage solutions for homes, offices, schools, hospitals, and industrial projects.';
    document.head.appendChild(meta);
  }
}

function initThemeToggle() {
  function applyTheme(theme) {
    if (theme === 'dark') document.body.classList.add('dark');
    else document.body.classList.remove('dark');
    try { localStorage.setItem('nadeemTheme', theme); } catch (error) {}
    updateToggleLabel();
  }

  function updateToggleLabel() {
    const button = document.getElementById('theme-toggle');
    if (!button) return;
    button.textContent = document.body.classList.contains('dark') ? 'Light' : 'Dark';
    button.setAttribute('aria-pressed', String(document.body.classList.contains('dark')));
  }

  const saved = (() => { try { return localStorage.getItem('nadeemTheme'); } catch (error) { return null; } })();
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = saved || (prefersDark ? 'dark' : 'light');
  applyTheme(initialTheme);

  const container = document.querySelector('.topbar-actions');
  if (container && !document.getElementById('theme-toggle')) {
    const button = document.createElement('button');
    button.id = 'theme-toggle';
    button.type = 'button';
    button.className = 'theme-toggle';
    button.setAttribute('aria-label', 'Toggle dark mode');
    container.appendChild(button);
    button.addEventListener('click', () => {
      const next = document.body.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next);
    });
    updateToggleLabel();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  injectSeoAssets();
  initMobileNav();
  initRecommendationForm();
  initQuoteEstimator();
  initBookingForm();
  initContactForm();
  renderProducts();
  renderGallery();
  renderBookingConfirmation();
  applyBusinessInfo();
  loadLogo();
  applyHeroContent();
  initThemeToggle();
  setupAdminPage();
  bindAdminForms();
  renderBookings();
  updateLanguage('en');
  const yearNode = document.getElementById('year');
  if (yearNode) yearNode.textContent = new Date().getFullYear();
});
