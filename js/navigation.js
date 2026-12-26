/**
 * Youssef Motors - Navigation & Gestion des Liens
 * Active les liens selon la page courante et gère les paramètres d'URL
 */

document.addEventListener('DOMContentLoaded', () => {
  // Détection de la page active
  const currentPath = window.location.pathname;
  let pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
  if (!pageName || pageName === '') pageName = 'index.html';

  // Desktop navigation
  const navLinks = document.querySelectorAll('header nav a, .mobile-nav-bar a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href) {
      const linkBase = href.split('?')[0];
      if (linkBase === pageName || (pageName === 'index.html' && linkBase === './')) {
        link.classList.add('bg-amber-400', 'text-slate-950', 'font-bold', 'active');
        link.classList.remove('text-slate-300', 'text-slate-400');
      } else {
        link.classList.remove('bg-amber-400', 'text-slate-950', 'font-bold', 'active');
      }
    }
  });

  // Footer navigation
  const footerLinks = document.querySelectorAll('footer a');
  footerLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.split('?')[0] === pageName) {
      link.classList.add('text-amber-400', 'font-semibold');
    }
  });
});

/**
 * Redirige vers le catalogue avec filtres préconfigurés
 */
function navigateToCatalog(type = 'all', condition = 'all') {
  const url = `catalog.html?type=${encodeURIComponent(type)}&condition=${encodeURIComponent(condition)}`;
  window.location.href = url;
}
