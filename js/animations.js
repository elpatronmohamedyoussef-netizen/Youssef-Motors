/**
 * Youssef Motors - Animations & Interactions Visuelles Vanilla
 */

// Toast Notification Manager
let toastTimeout = null;

function showToast(message) {
  let toast = document.getElementById('toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notification';
    toast.className = 'fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 px-5 py-4 rounded-xl shadow-2xl font-bold border border-amber-300 transition-all duration-300 transform translate-y-20 opacity-0';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
    <span class="text-sm md:text-base">${message}</span>
  `;

  // Réinitialiser le timeout
  if (toastTimeout) clearTimeout(toastTimeout);

  // Animation d'entrée
  toast.classList.remove('translate-y-20', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100', 'animate-bounce');

  toastTimeout = setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100', 'animate-bounce');
    toast.classList.add('translate-y-20', 'opacity-0');
  }, 4000);
}

// Gestion des replis d'image
function handleImageError(img, type = 'car') {
  img.onerror = null;
  img.src = type === 'car' ? DEFAULT_CAR_IMG : DEFAULT_BIKE_IMG;
}
