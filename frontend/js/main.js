/**
 * Tech Solutions - interações mínimas
 * - Menu mobile (abrir/fechar)
 * - Fecha o menu ao navegar, clicar fora ou pressionar Esc
 */
(() => {
  'use strict';

  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (!menuToggle || !mainNav) return;

  const navLinks = mainNav.querySelectorAll('a[href]');

  function openMenu() {
    menuToggle.classList.add('is-open');
    mainNav.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Fechar menu');
  }

  function closeMenu() {
    menuToggle.classList.remove('is-open');
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
  }

  function isMenuOpen() {
    return mainNav.classList.contains('is-open');
  }

  // Alterna o menu no clique do botão
  menuToggle.addEventListener('click', () => {
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Fecha ao clicar em um link de navegação
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  // Fecha ao pressionar Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isMenuOpen()) {
      closeMenu();
      menuToggle.focus();
    }
  });

  // Fecha ao clicar fora do header/nav
  document.addEventListener('click', (event) => {
    if (!isMenuOpen()) return;

    const clickedInsideNav = mainNav.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideNav && !clickedToggle) {
      closeMenu();
    }
  });

  // Garante estado consistente ao redimensionar para desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 920 && isMenuOpen()) {
      closeMenu();
    }
  });
})();
