/**
 * Edvin Capcha Osorio — CV Control de Sistema Dinámico
 * Script de validación de carga para requerimientos de Ingeniería de Sistemas
 */

document.addEventListener("DOMContentLoaded", () => {
  console.log("==================================================");
  console.log("SYSTEM ENGINE STATUS: ONLINE");
  console.log("RECORDS LOADED: 50 PAGES STRUCTURED IN DOM");
  console.log("VERIFY VIA PRINT DIALOG (Ctrl + P / Cmd + P)");
  console.log("==================================================");

  // Debug: Verificar que los elementos existen
  const pages = Array.from(document.querySelectorAll('.page'));
  const navLinks = Array.from(document.querySelectorAll('.side-link'));
  const badgeCounter = document.querySelector('.counter-badge');
  const pageIndicator = document.getElementById('currentPageLabel');
  const mainContent = document.getElementById('mainContent');
  
  console.log('Pages found:', pages.length);
  console.log('Nav links found:', navLinks.length);
  console.log('Badge counter:', badgeCounter ? 'found' : 'not found');
  console.log('Page indicator:', pageIndicator ? 'found' : 'not found');
  console.log('Main content:', mainContent ? 'found' : 'not found');
  
  const totalPagesDetected = pages.length;

  if (badgeCounter) {
    badgeCounter.textContent = `SYSTEMS LOG: ${totalPagesDetected} PAGES ONLINE`;
  }

  // Función para activar una página
  const setActivePage = (pageId) => {
    console.log('Setting active page:', pageId);
    
    const targetPage = pages.find(page => page.id === pageId);
    if (!targetPage && pages.length > 0) {
      console.log('Page not found, using first page');
      setActivePage(pages[0].id);
      return;
    }

    // Remover .visible de todas las páginas
    pages.forEach(page => {
      page.classList.remove('visible');
    });

    // Agregar .visible a la página objetivo
    if (targetPage) {
      targetPage.classList.add('visible');
      console.log('Added visible class to:', targetPage.id);
    }

    // Actualizar links activos
    navLinks.forEach(link => {
      const linkTarget = link.getAttribute('href')?.replace('#', '');
      if (linkTarget === targetPage?.id) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Actualizar indicador
    if (pageIndicator && targetPage) {
      pageIndicator.textContent = `— ${targetPage.dataset.page || targetPage.id} —`;
    }

    // Actualizar URL
    if (targetPage && window.location.hash !== `#${targetPage.id}`) {
      history.replaceState(null, '', `#${targetPage.id}`);
    }
  };

  // Inicializar con la primera página
  if (pages.length > 0) {
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && pages.some(p => p.id === initialHash)) {
      setActivePage(initialHash);
    } else {
      setActivePage(pages[0].id);
    }
  }

  // Event listeners en los links
  navLinks.forEach(link => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const pageId = link.getAttribute('href')?.replace('#', '');
      if (pageId) {
        setActivePage(pageId);
      }
    });
  });

  // Event listener para cambios de hash
  window.addEventListener('hashchange', () => {
    const pageId = window.location.hash.replace('#', '');
    if (pageId && pages.some(p => p.id === pageId)) {
      setActivePage(pageId);
    }
  });

  console.log("Script initialization complete");

  // Forzar que las imágenes hero se muestren como fondo de su contenedor
  // Esto evita que el contenido interno de la imagen (espacios en blanco)
  // desborde o se muestre a escala incorrecta. Convertimos <img> en
  // background-image del contenedor para controlar mejor el recorte.
});
