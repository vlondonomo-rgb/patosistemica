// ---- Menú móvil ----
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
menuToggle.addEventListener('click', () => sidebar.classList.toggle('open'));

// Cerrar el menú al elegir un tema (en móvil)
document.querySelectorAll('.nav-link').forEach(a => {
  a.addEventListener('click', () => sidebar.classList.remove('open'));
});

// ---- Resaltar el tema activo según scroll ----
const sections = [...document.querySelectorAll('.topic')];
const links = [...document.querySelectorAll('.nav-link')];
function setActive(){
  let current = sections[0]?.id;
  const y = window.scrollY + 90;
  for (const s of sections){ if (s.offsetTop <= y) current = s.id; }
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', setActive);
window.addEventListener('load', setActive);

// ---- Buscador ----
const search = document.getElementById('search');
const noResults = document.getElementById('noResults');

function clearMarks(root){
  root.querySelectorAll('mark').forEach(m => {
    const t = document.createTextNode(m.textContent);
    m.parentNode.replaceChild(t, m);
    m.parentNode.normalize && m.parentNode.normalize();
  });
}

function normalize(s){
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

search.addEventListener('input', () => {
  const q = normalize(search.value.trim());
  // limpiar marcas previas
  sections.forEach(s => clearMarks(s));

  if (!q){
    sections.forEach(s => s.classList.remove('hide'));
    document.querySelectorAll('.card, table.cmp tbody tr').forEach(el => el.classList.remove('hide'));
    noResults.hidden = true;
    return;
  }

  let anyVisible = false;

  sections.forEach(s => {
    let sectionHasMatch = false;

    // Filtrar tarjetas
    const cards = s.querySelectorAll('.card');
    cards.forEach(card => {
      const match = normalize(card.textContent).includes(q);
      card.classList.toggle('hide', !match);
      if (match) sectionHasMatch = true;
    });

    // Filtrar filas de la tabla comparativa
    const rows = s.querySelectorAll('table.cmp tbody tr');
    rows.forEach(row => {
      const match = normalize(row.textContent).includes(q);
      row.classList.toggle('hide', !match);
      if (match) sectionHasMatch = true;
    });

    // Si la sección no tiene tarjetas ni tabla (pendiente), buscar en todo el texto
    if (cards.length === 0 && rows.length === 0){
      sectionHasMatch = normalize(s.textContent).includes(q);
    }

    s.classList.toggle('hide', !sectionHasMatch);
    if (sectionHasMatch) anyVisible = true;
  });

  noResults.hidden = anyVisible;
});


// ---- Acordeón: abrir / cerrar todo ----
const accDetails = () => document.querySelectorAll('#acordeon details.acc');
const openAllBtn = document.getElementById('accOpenAll');
const closeAllBtn = document.getElementById('accCloseAll');
if (openAllBtn) openAllBtn.addEventListener('click', () => accDetails().forEach(d => d.open = true));
if (closeAllBtn) closeAllBtn.addEventListener('click', () => accDetails().forEach(d => d.open = false));

// Al buscar, abre los <details> del acordeón que contengan el texto; al limpiar, los cierra
search.addEventListener('input', () => {
  const q = normalize(search.value.trim());
  accDetails().forEach(d => {
    if (!q){ d.open = false; return; }
    d.open = normalize(d.textContent).includes(q);
  });
});
