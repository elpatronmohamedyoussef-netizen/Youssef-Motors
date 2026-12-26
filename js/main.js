/**
 * Youssef Motors - Cœur Applicatif Vanilla JavaScript
 * Gestion des cartes, modales, filtres de catalogue, pagination et simulateur
 */

// État des modales actives
let currentModalVehicle = null;

// ==========================================
// 1. RENDU DES CARTES VÉHICULE
// ==========================================
function renderVehicleCard(vehicle) {
  const fallbackImg = vehicle.type === 'car' ? DEFAULT_CAR_IMG : DEFAULT_BIKE_IMG;
  const isCar = vehicle.type === 'car';

  const conditionClass = vehicle.condition === 'Neuf'
    ? 'bg-amber-400 text-slate-950 font-black'
    : 'bg-slate-950/80 text-amber-400 border border-amber-400/40 font-bold';

  return `
    <div class="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden group hover:border-amber-400/50 transition-all duration-300 flex flex-col justify-between shadow-lg" data-vehicle-id="${vehicle.id}">
      <div>
        <div class="relative h-48 overflow-hidden bg-slate-950">
          <img 
            src="${vehicle.image}" 
            alt="${vehicle.name}" 
            loading="lazy"
            onerror="this.onerror=null;this.src='${fallbackImg}';"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div class="absolute top-3 left-3 flex gap-2">
            <span class="px-2 py-0.5 rounded text-[10px] uppercase tracking-wider ${conditionClass}">
              ${vehicle.condition}
            </span>
          </div>

          <div class="absolute top-3 right-3">
            <span class="p-1.5 rounded-lg bg-slate-950/80 backdrop-blur-md text-amber-400 inline-block">
              ${isCar 
                ? '<i data-lucide="car" class="w-3.5 h-3.5"></i>' 
                : '<i data-lucide="bike" class="w-3.5 h-3.5"></i>'}
            </span>
          </div>
        </div>

        <div class="p-4 space-y-3">
          <div>
            <span class="text-[10px] text-slate-400 font-bold tracking-widest uppercase">${vehicle.brand}</span>
            <h3 class="text-sm font-bold text-white group-hover:text-amber-400 transition-colors truncate" title="${vehicle.name}">${vehicle.name}</h3>
          </div>

          <div class="grid grid-cols-2 gap-2 text-[11px] text-slate-300 pt-2 border-t border-slate-800">
            <div class="flex items-center gap-1.5">
              <i data-lucide="calendar" class="w-3.5 h-3.5 text-amber-400 shrink-0"></i>
              <span>${vehicle.year}</span>
            </div>
            <div class="flex items-center gap-1.5">
              <i data-lucide="gauge" class="w-3.5 h-3.5 text-amber-400 shrink-0"></i>
              <span>${vehicle.mileage.toLocaleString('fr-FR')} km</span>
            </div>
            <div class="flex items-center gap-1.5">
              <i data-lucide="fuel" class="w-3.5 h-3.5 text-amber-400 shrink-0"></i>
              <span class="truncate">${vehicle.fuel}</span>
            </div>
            <div class="flex items-center gap-1.5">
              <i data-lucide="layers" class="w-3.5 h-3.5 text-amber-400 shrink-0"></i>
              <span>${vehicle.power}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="p-4 pt-0 space-y-2">
        <div class="flex justify-between items-baseline">
          <span class="text-[10px] text-slate-400">Comptant</span>
          <span class="text-base font-black text-amber-400">${formatPrice(vehicle.price)}</span>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <button
            onclick="openVehicleDetail('${vehicle.id}')"
            class="py-2 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors text-center cursor-pointer"
          >
            Fiche
          </button>
          <button
            onclick="openBookingModal('${vehicle.id}')"
            class="py-2 px-2 bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold rounded-lg transition-colors text-center cursor-pointer"
          >
            Réserver
          </button>
        </div>
      </div>
    </div>
  `;
}

// ==========================================
// 2. MODALES : DÉTAIL & RÉSERVATION
// ==========================================

function openVehicleDetail(vehicleId) {
  const vehicle = ALL_VEHICLES.find(v => v.id === vehicleId);
  if (!vehicle) return;
  currentModalVehicle = vehicle;

  const fallbackImg = vehicle.type === 'car' ? DEFAULT_CAR_IMG : DEFAULT_BIKE_IMG;
  const modal = document.getElementById('vehicle-detail-modal');
  if (!modal) return;

  const content = document.getElementById('modal-detail-content');
  content.innerHTML = `
    <div class="grid md:grid-cols-12 gap-6 p-6 sm:p-8">
      
      <!-- Galerie Photo -->
      <div class="md:col-span-7 space-y-4">
        <div class="h-72 sm:h-80 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
          <img 
            id="detail-main-img"
            src="${vehicle.image}" 
            alt="${vehicle.name}" 
            onerror="this.onerror=null;this.src='${fallbackImg}';"
            class="w-full h-full object-cover transition-all duration-300" 
          />
        </div>

        <div class="flex gap-3">
          ${vehicle.gallery.map((imgUrl, idx) => `
            <button
              onclick="updateDetailMainImage('${imgUrl}', this)"
              class="gallery-thumb-btn w-20 h-14 rounded-lg overflow-hidden border-2 ${idx === 0 ? 'border-amber-400' : 'border-slate-800 opacity-60'} transition-all cursor-pointer"
            >
              <img 
                src="${imgUrl}" 
                alt="Miniature" 
                onerror="this.onerror=null;this.src='${fallbackImg}';"
                class="w-full h-full object-cover" 
              />
            </button>
          `).join('')}
        </div>

        <div class="pt-4 border-t border-slate-800">
          <h4 class="text-xs font-bold text-white mb-2">À propos de ce modèle</h4>
          <p class="text-xs text-slate-300 leading-relaxed">${vehicle.description}</p>
        </div>

        <div class="space-y-1 pt-2">
          ${vehicle.features.map(f => `
            <div class="flex items-center gap-2 text-xs text-slate-400">
              <i data-lucide="check-circle" class="w-3.5 h-3.5 text-amber-400 shrink-0"></i>
              <span>${f}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Spécifications & Réservation -->
      <div class="md:col-span-5 space-y-5 flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-2 mb-1">
            <span class="px-2 py-0.5 rounded text-[10px] font-black bg-amber-400 text-slate-950 uppercase">
              ${vehicle.condition}
            </span>
            <span class="text-xs text-slate-400 font-bold uppercase">${vehicle.brand}</span>
          </div>

          <h2 class="text-xl font-black text-white leading-tight">${vehicle.name}</h2>
          
          <div class="mt-4 p-4 rounded-xl bg-slate-950 border border-slate-800">
            <span class="text-[10px] text-slate-400 block">Prix comptant</span>
            <span class="text-2xl font-black text-amber-400">${formatPrice(vehicle.price)}</span>
            <span class="text-xs text-slate-400 block mt-1">
              LOA dès <span class="text-white font-bold">${Math.round(vehicle.price * 0.014).toLocaleString('fr-FR')} €/mois</span>
            </span>
          </div>

          <div class="mt-4 space-y-2">
            <h4 class="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Fiche Technique</h4>
            
            <div class="grid grid-cols-2 gap-2 text-xs">
              <div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span class="text-slate-500 block text-[10px]">Année</span>
                <span class="font-bold text-white">${vehicle.year}</span>
              </div>
              <div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span class="text-slate-500 block text-[10px]">Kilométrage</span>
                <span class="font-bold text-white">${vehicle.mileage.toLocaleString('fr-FR')} km</span>
              </div>
              <div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span class="text-slate-500 block text-[10px]">Puissance</span>
                <span class="font-bold text-white">${vehicle.power}</span>
              </div>
              <div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span class="text-slate-500 block text-[10px]">Transmission</span>
                <span class="font-bold text-white truncate block" title="${vehicle.transmission}">${vehicle.transmission}</span>
              </div>
              <div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span class="text-slate-500 block text-[10px]">Carburant</span>
                <span class="font-bold text-white truncate block">${vehicle.fuel}</span>
              </div>
              <div class="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span class="text-slate-500 block text-[10px]">Motorisation</span>
                <span class="font-bold text-white truncate block">${vehicle.engine}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-2 pt-4 border-t border-slate-800">
          <button
            onclick="closeVehicleDetail(); openBookingModal('${vehicle.id}');"
            class="w-full py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer"
          >
            Demander un Essai / Devis
          </button>
        </div>

      </div>

    </div>
  `;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
  initIcons(content);
}

function updateDetailMainImage(imgUrl, buttonEl) {
  const mainImg = document.getElementById('detail-main-img');
  if (mainImg) mainImg.src = imgUrl;

  const thumbs = document.querySelectorAll('.gallery-thumb-btn');
  thumbs.forEach(t => {
    t.classList.remove('border-amber-400');
    t.classList.add('border-slate-800', 'opacity-60');
  });
  buttonEl.classList.remove('border-slate-800', 'opacity-60');
  buttonEl.classList.add('border-amber-400');
}

function closeVehicleDetail() {
  const modal = document.getElementById('vehicle-detail-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }
}

function openBookingModal(vehicleId) {
  const vehicle = ALL_VEHICLES.find(v => v.id === vehicleId) || ALL_VEHICLES[0];
  currentModalVehicle = vehicle;

  const modal = document.getElementById('booking-modal');
  if (!modal) return;

  const titleEl = document.getElementById('booking-vehicle-name');
  if (titleEl) titleEl.textContent = vehicle.name;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
  const modal = document.getElementById('booking-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }
}

function handleBookingSubmit(event) {
  event.preventDefault();
  const vehicleName = currentModalVehicle ? currentModalVehicle.name : 'le véhicule';
  closeBookingModal();
  showToast(`Demande d'essai envoyée pour la ${vehicleName} !`);
  event.target.reset();
}

// ==========================================
// 3. PAGE D'ACCUEIL (INDEX.HTML)
// ==========================================
function initHomePage() {
  // Véhicule du jour
  const featuredHero = document.getElementById('hero-featured-container');
  if (featuredHero && ALL_VEHICLES.length > 0) {
    const v = ALL_VEHICLES[0];
    const fallbackImg = v.type === 'car' ? DEFAULT_CAR_IMG : DEFAULT_BIKE_IMG;
    featuredHero.innerHTML = `
      <div class="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl group">
        <img 
          src="${v.image}" 
          alt="${v.name}" 
          onerror="this.onerror=null;this.src='${fallbackImg}';"
          class="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
        <div class="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-slate-950/90 backdrop-blur-md border border-slate-800">
          <div class="flex justify-between items-start mb-2">
            <div>
              <span class="px-2 py-0.5 rounded bg-amber-400 text-slate-950 text-[10px] font-black uppercase">
                Véhicule du Jour
              </span>
              <h3 class="text-base font-bold text-white mt-1">${v.name}</h3>
            </div>
            <span class="text-base font-black text-amber-400">${formatPrice(v.price)}</span>
          </div>
          <button 
            onclick="openVehicleDetail('${v.id}')"
            class="w-full py-2 bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-slate-200 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Consulter la Fiche</span>
            <i data-lucide="chevron-right" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    `;
  }

  // Stock Nouveautés (8 véhicules)
  const stockPreview = document.getElementById('home-stock-preview');
  if (stockPreview) {
    const top8 = ALL_VEHICLES.slice(0, 8);
    stockPreview.innerHTML = top8.map(v => renderVehicleCard(v)).join('');
  }

  initIcons();
}

// ==========================================
// 4. PAGE CATALOGUE (CATALOG.HTML)
// ==========================================
let catalogState = {
  searchQuery: '',
  typeFilter: 'all', // 'all', 'car', 'bike'
  conditionFilter: 'all', // 'all', 'Neuf', 'Occasion'
  brandFilter: 'Toutes',
  categoryFilter: 'Toutes',
  maxPrice: 350000,
  maxMileage: 50000,
  sortBy: 'newest',
  currentPage: 1,
  ITEMS_PER_PAGE: 24
};

function initCatalogPage() {
  // Récupérer les paramètres d'URL (ex: ?type=car&condition=Neuf)
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has('type')) catalogState.typeFilter = urlParams.get('type');
  if (urlParams.has('condition')) catalogState.conditionFilter = urlParams.get('condition');
  if (urlParams.has('brand')) catalogState.brandFilter = urlParams.get('brand');

  // Remplir le sélecteur de marques
  const brandSelect = document.getElementById('brand-select');
  if (brandSelect) {
    brandSelect.innerHTML = ALL_BRANDS.map(b => `<option value="${b}">${b}</option>`).join('');
    brandSelect.value = catalogState.brandFilter;
    brandSelect.addEventListener('change', (e) => {
      catalogState.brandFilter = e.target.value;
      catalogState.currentPage = 1;
      renderFilteredCatalog();
    });
  }

  // Remplir le sélecteur de gammes
  const categorySelect = document.getElementById('category-select');
  if (categorySelect) {
    categorySelect.innerHTML = CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('');
    categorySelect.value = catalogState.categoryFilter;
    categorySelect.addEventListener('change', (e) => {
      catalogState.categoryFilter = e.target.value;
      catalogState.currentPage = 1;
      renderFilteredCatalog();
    });
  }

  // Recherche textuelle
  const searchInput = document.getElementById('search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  if (searchInput) {
    searchInput.value = catalogState.searchQuery;
    searchInput.addEventListener('input', (e) => {
      catalogState.searchQuery = e.target.value;
      catalogState.currentPage = 1;
      if (clearSearchBtn) {
        if (catalogState.searchQuery) clearSearchBtn.classList.remove('hidden');
        else clearSearchBtn.classList.add('hidden');
      }
      renderFilteredCatalog();
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      catalogState.searchQuery = '';
      clearSearchBtn.classList.add('hidden');
      catalogState.currentPage = 1;
      renderFilteredCatalog();
    });
  }

  // Tri
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.value = catalogState.sortBy;
    sortSelect.addEventListener('change', (e) => {
      catalogState.sortBy = e.target.value;
      renderFilteredCatalog();
    });
  }

  // Sliders Prix & Kilométrage
  const priceSlider = document.getElementById('price-slider');
  const priceLabel = document.getElementById('price-slider-value');
  if (priceSlider && priceLabel) {
    priceSlider.value = catalogState.maxPrice;
    priceLabel.textContent = formatPrice(catalogState.maxPrice);
    priceSlider.addEventListener('input', (e) => {
      catalogState.maxPrice = Number(e.target.value);
      priceLabel.textContent = formatPrice(catalogState.maxPrice);
      catalogState.currentPage = 1;
      renderFilteredCatalog();
    });
  }

  const mileageSlider = document.getElementById('mileage-slider');
  const mileageLabel = document.getElementById('mileage-slider-value');
  if (mileageSlider && mileageLabel) {
    mileageSlider.value = catalogState.maxMileage;
    mileageLabel.textContent = `${catalogState.maxMileage.toLocaleString('fr-FR')} km`;
    mileageSlider.addEventListener('input', (e) => {
      catalogState.maxMileage = Number(e.target.value);
      mileageLabel.textContent = `${catalogState.maxMileage.toLocaleString('fr-FR')} km`;
      catalogState.currentPage = 1;
      renderFilteredCatalog();
    });
  }

  // Réinitialisation des filtres
  const resetBtn = document.getElementById('reset-filters-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      catalogState = {
        searchQuery: '',
        typeFilter: 'all',
        conditionFilter: 'all',
        brandFilter: 'Toutes',
        categoryFilter: 'Toutes',
        maxPrice: 350000,
        maxMileage: 50000,
        sortBy: 'newest',
        currentPage: 1,
        ITEMS_PER_PAGE: 24
      };
      if (searchInput) searchInput.value = '';
      if (clearSearchBtn) clearSearchBtn.classList.add('hidden');
      if (brandSelect) brandSelect.value = 'Toutes';
      if (categorySelect) categorySelect.value = 'Toutes';
      if (sortSelect) sortSelect.value = 'newest';
      if (priceSlider) priceSlider.value = 350000;
      if (priceLabel) priceLabel.textContent = formatPrice(350000);
      if (mileageSlider) mileageSlider.value = 50000;
      if (mileageLabel) mileageLabel.textContent = '50 000 km';
      updateFilterButtonsUI();
      renderFilteredCatalog();
    });
  }

  updateFilterButtonsUI();
  renderFilteredCatalog();
}

function setCatalogType(type) {
  catalogState.typeFilter = type;
  catalogState.currentPage = 1;
  updateFilterButtonsUI();
  renderFilteredCatalog();
}

function setCatalogCondition(condition) {
  catalogState.conditionFilter = condition;
  catalogState.currentPage = 1;
  updateFilterButtonsUI();
  renderFilteredCatalog();
}

function updateFilterButtonsUI() {
  // Types
  const typeButtons = document.querySelectorAll('[data-type-filter]');
  typeButtons.forEach(btn => {
    const val = btn.getAttribute('data-type-filter');
    if (val === catalogState.typeFilter) {
      btn.className = 'px-4 py-1.5 rounded-lg text-xs font-bold transition-all bg-amber-400 text-slate-950 flex items-center gap-1.5 cursor-pointer';
    } else {
      btn.className = 'px-4 py-1.5 rounded-lg text-xs font-bold transition-all text-slate-400 hover:text-white flex items-center gap-1.5 cursor-pointer';
    }
  });

  // Conditions
  const condButtons = document.querySelectorAll('[data-condition-filter]');
  condButtons.forEach(btn => {
    const val = btn.getAttribute('data-condition-filter');
    if (val === catalogState.conditionFilter) {
      btn.className = 'px-4 py-1.5 rounded-lg text-xs font-bold transition-all bg-slate-800 text-amber-400 cursor-pointer';
    } else {
      btn.className = 'px-4 py-1.5 rounded-lg text-xs font-bold transition-all text-slate-400 hover:text-white cursor-pointer';
    }
  });
}

function renderFilteredCatalog() {
  const filtered = ALL_VEHICLES.filter((v) => {
    const matchSearch = v.name.toLowerCase().includes(catalogState.searchQuery.toLowerCase()) || 
                        v.brand.toLowerCase().includes(catalogState.searchQuery.toLowerCase());
    const matchType = catalogState.typeFilter === 'all' || v.type === catalogState.typeFilter;
    const matchCondition = catalogState.conditionFilter === 'all' || v.condition === catalogState.conditionFilter;
    const matchBrand = catalogState.brandFilter === 'Toutes' || v.brand === catalogState.brandFilter;
    const matchCategory = catalogState.categoryFilter === 'Toutes' || v.category === catalogState.categoryFilter;
    const matchPrice = v.price <= catalogState.maxPrice;
    const matchKm = v.mileage <= catalogState.maxMileage;

    return matchSearch && matchType && matchCondition && matchBrand && matchCategory && matchPrice && matchKm;
  }).sort((a, b) => {
    if (catalogState.sortBy === 'price-asc') return a.price - b.price;
    if (catalogState.sortBy === 'price-desc') return b.price - a.price;
    if (catalogState.sortBy === 'mileage-asc') return a.mileage - b.mileage;
    if (catalogState.sortBy === 'newest') return b.year - a.year;
    return 0;
  });

  // Total count
  const countBadge = document.getElementById('catalog-total-badge');
  if (countBadge) {
    countBadge.textContent = `${filtered.length.toLocaleString('fr-FR')} trouvés`;
  }

  // Pagination
  const totalPages = Math.ceil(filtered.length / catalogState.ITEMS_PER_PAGE) || 1;
  if (catalogState.currentPage > totalPages) catalogState.currentPage = totalPages;

  const startIdx = (catalogState.currentPage - 1) * catalogState.ITEMS_PER_PAGE;
  const paginated = filtered.slice(startIdx, startIdx + catalogState.ITEMS_PER_PAGE);

  // Rendu de la grille
  const gridContainer = document.getElementById('catalog-grid');
  if (gridContainer) {
    if (paginated.length === 0) {
      gridContainer.className = 'col-span-full';
      gridContainer.innerHTML = `
        <div class="text-center py-20 bg-slate-900/50 border border-slate-800 rounded-2xl space-y-3">
          <i data-lucide="info" class="w-12 h-12 text-slate-500 mx-auto"></i>
          <h3 class="text-lg font-bold text-white">Aucun véhicule ne répond à ces critères</h3>
          <p class="text-slate-400 text-xs">Veuillez ajuster les filtres de recherche ou réinitialiser.</p>
        </div>
      `;
    } else {
      gridContainer.className = 'grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6';
      gridContainer.innerHTML = paginated.map(v => renderVehicleCard(v)).join('');
    }
  }

  // Pagination UI
  const paginationControls = document.getElementById('pagination-controls');
  const pageRangeText = document.getElementById('pagination-range-text');
  const pageIndicator = document.getElementById('pagination-indicator');
  const prevBtn = document.getElementById('pagination-prev-btn');
  const nextBtn = document.getElementById('pagination-next-btn');

  if (paginationControls) {
    if (totalPages > 1) {
      paginationControls.classList.remove('hidden');
      paginationControls.classList.add('flex');

      if (pageRangeText) {
        const start = startIdx + 1;
        const end = Math.min(catalogState.currentPage * catalogState.ITEMS_PER_PAGE, filtered.length);
        pageRangeText.innerHTML = `Affichage de <span class="text-white font-bold">${start}</span> à <span class="text-white font-bold">${end}</span> sur <span class="text-amber-400 font-bold">${filtered.length.toLocaleString('fr-FR')}</span> résultats`;
      }

      if (pageIndicator) {
        pageIndicator.textContent = `Page ${catalogState.currentPage} / ${totalPages}`;
      }

      if (prevBtn) {
        prevBtn.disabled = catalogState.currentPage === 1;
        prevBtn.onclick = () => {
          if (catalogState.currentPage > 1) {
            catalogState.currentPage--;
            renderFilteredCatalog();
            window.scrollTo({ top: 300, behavior: 'smooth' });
          }
        };
      }

      if (nextBtn) {
        nextBtn.disabled = catalogState.currentPage === totalPages;
        nextBtn.onclick = () => {
          if (catalogState.currentPage < totalPages) {
            catalogState.currentPage++;
            renderFilteredCatalog();
            window.scrollTo({ top: 300, behavior: 'smooth' });
          }
        };
      }
    } else {
      paginationControls.classList.add('hidden');
      paginationControls.classList.remove('flex');
    }
  }

  initIcons(gridContainer);
}

// ==========================================
// 5. PAGE SIMULATEUR DE FINANCEMENT
// ==========================================
let simVehicle = ALL_VEHICLES[0];
let simDeposit = 15000;
let simDuration = 48;

function initFinancingPage() {
  const selectEl = document.getElementById('sim-vehicle-select');
  if (selectEl) {
    selectEl.innerHTML = ALL_VEHICLES.slice(0, 150).map(v => `
      <option value="${v.id}">[${v.condition}] ${v.name} - ${formatPrice(v.price)}</option>
    `).join('');

    selectEl.addEventListener('change', (e) => {
      const v = ALL_VEHICLES.find(x => x.id === e.target.value);
      if (v) {
        simVehicle = v;
        updateSimDepositBounds();
        calculateMonthlyPayment();
      }
    });
  }

  const depositSlider = document.getElementById('sim-deposit-slider');
  const depositLabel = document.getElementById('sim-deposit-value');
  if (depositSlider && depositLabel) {
    depositSlider.addEventListener('input', (e) => {
      simDeposit = Number(e.target.value);
      depositLabel.textContent = formatPrice(simDeposit);
      calculateMonthlyPayment();
    });
  }

  // Boutons de durée
  const durationButtons = document.querySelectorAll('[data-sim-duration]');
  const durationLabel = document.getElementById('sim-duration-value');
  durationButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      simDuration = Number(btn.getAttribute('data-sim-duration'));
      if (durationLabel) durationLabel.textContent = `${simDuration} Mois`;
      durationButtons.forEach(b => {
        b.className = 'py-1.5 text-xs font-bold rounded-lg border bg-slate-900 text-slate-400 border-slate-800 cursor-pointer transition-all';
      });
      btn.className = 'py-1.5 text-xs font-bold rounded-lg border bg-amber-400 text-slate-950 border-amber-400 cursor-pointer transition-all';
      calculateMonthlyPayment();
    });
  });

  const validateBtn = document.getElementById('sim-validate-btn');
  if (validateBtn) {
    validateBtn.addEventListener('click', () => {
      openBookingModal(simVehicle.id);
    });
  }

  updateSimDepositBounds();
  calculateMonthlyPayment();
}

function updateSimDepositBounds() {
  const depositSlider = document.getElementById('sim-deposit-slider');
  const depositLabel = document.getElementById('sim-deposit-value');
  if (depositSlider && depositLabel) {
    const maxVal = Math.round(simVehicle.price * 0.5);
    depositSlider.max = maxVal;
    if (simDeposit > maxVal) simDeposit = Math.round(maxVal * 0.4);
    depositSlider.value = simDeposit;
    depositLabel.textContent = formatPrice(simDeposit);
  }
}

function calculateMonthlyPayment() {
  const monthlyDisplay = document.getElementById('sim-monthly-payment');
  if (!monthlyDisplay) return;

  const principal = Math.max(0, simVehicle.price - simDeposit);
  const monthlyRate = 0.049 / 12;
  const payment = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -simDuration));
  const rounded = Math.round(payment);

  monthlyDisplay.innerHTML = `${rounded.toLocaleString('fr-FR')} € <span class="text-xs font-normal text-slate-400">/mois</span>`;
}

// ==========================================
// 6. FORMULAIRE DE CONTACT
// ==========================================
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Votre message a été transmis à la conciergerie. Un conseiller vous rappelle dans l’heure.');
      contactForm.reset();
    });
  }
}

// ==========================================
// 7. INITIALISATION GLOBALE
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Déterminer les modules à charger selon la page
  if (document.getElementById('home-stock-preview')) {
    initHomePage();
  }
  if (document.getElementById('catalog-grid')) {
    initCatalogPage();
  }
  if (document.getElementById('sim-vehicle-select')) {
    initFinancingPage();
  }
  if (document.getElementById('contact-form')) {
    initContactForm();
  }

  // Écouteur global pour fermer les modales avec Escape ou clic extérieur
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeVehicleDetail();
      closeBookingModal();
    }
  });

  const detailModal = document.getElementById('vehicle-detail-modal');
  if (detailModal) {
    detailModal.addEventListener('click', (e) => {
      if (e.target === detailModal) closeVehicleDetail();
    });
  }

  const bookingModal = document.getElementById('booking-modal');
  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) closeBookingModal();
    });
  }
});
