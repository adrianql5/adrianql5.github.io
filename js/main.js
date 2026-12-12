// Todo lo de aquí es una mejora: sin JavaScript la web se lee y se navega igual.

// Año del pie.
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});

// Botón de copiar el correo. Solo se muestra si el navegador permite copiar.
const copyButton = document.querySelector('[data-copy]');
const copyStatus = document.querySelector('.copy-status');
if (copyButton && copyStatus && navigator.clipboard) {
  copyButton.hidden = false;
  let timer;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copy);
      copyStatus.textContent = 'Correo copiado al portapapeles.';
    } catch {
      copyStatus.textContent = 'No se pudo copiar. Selecciona la dirección y cópiala a mano.';
    }
    clearTimeout(timer);
    timer = setTimeout(() => (copyStatus.textContent = ''), 4000);
  });
}

// En la portada, marca en la cabecera la sección que está en pantalla.
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

if (sections.length && 'IntersectionObserver' in window) {
  const mark = (id) => {
    navLinks.forEach((a) => {
      if (a.getAttribute('href') === `#${id}`) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting);
      if (visible.length) mark(visible[0].target.id);
    },
    { rootMargin: '-35% 0px -60% 0px' },
  );
  sections.forEach((s) => observer.observe(s));

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY < 200) mark(null);
    },
    { passive: true },
  );
}

// En escritorio, la lista de proyectos pequeños sale abierta: hacer scroll cuesta poco.
// En móvil sale plegada para no alargar la página.
if (window.matchMedia('(min-width: 64rem)').matches) {
  document.querySelectorAll('[data-open-wide]').forEach((d) => (d.open = true));
}

// «Volver a proyectos»: si vienes de la portada, vuelve atrás en el historial para
// aparecer en el mismo punto de la lista en vez de al principio de la sección.
document.querySelectorAll('[data-back]').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    let ref;
    try {
      ref = new URL(document.referrer);
    } catch {
      return;
    }
    const home = new URL(link.getAttribute('href'), location.href);
    if (ref.origin === home.origin && ref.pathname === home.pathname && history.length > 1) {
      e.preventDefault();
      history.back();
    }
  });
});
