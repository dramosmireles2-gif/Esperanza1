/* ===== KESOS Y KOSAS — JS Global ===== */

// Toast
function mostrarToast(msg) {
  const t = document.getElementById('toast');
  const m = document.getElementById('toast-msg');
  if (!t || !m) return;
  m.textContent = msg;
  t.classList.add('visible');
  setTimeout(() => t.classList.remove('visible'), 2800);
}

// Nav activo según página
document.addEventListener('DOMContentLoaded', () => {
  const page = location.pathname.split('/').pop() || 'index.html';
  const map = {
    'index.html': 'nav-inicio',
    'nosotros.html': 'nav-nosotros',
    'productos.html': 'nav-productos',
    'sucursales.html': 'nav-sucursales',
    'clientes.html': 'nav-clientes',
    'bolsa.html': 'nav-bolsa'
  };
  const id = map[page];
  if (id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
  }
});

function toggleUbicacion() {
  const panel = document.getElementById('ubicacionPanel');
  if (panel) {
    panel.classList.toggle('visible');
  }
}

function buscarPorCP() {
  const cpInput = document.getElementById('cpInput');
  const resultado = document.getElementById('ubicacionResultado');
  const ubicacionTexto = document.getElementById('ubicacionTexto');

  if (!cpInput || !resultado || !ubicacionTexto) return;

  const cp = cpInput.value.trim();

  if (cp.length !== 5 || isNaN(cp)) {
    resultado.textContent = 'Ingresa un código postal válido de 5 dígitos.';
    return;
  }

  let sucursalRecomendada = '';

  if (cp.startsWith('66')) {
    sucursalRecomendada = 'Escobedo';
    ubicacionTexto.textContent = 'Escobedo, N.L.';
  } else if (cp.startsWith('64')) {
    sucursalRecomendada = 'Monterrey Centro';
    ubicacionTexto.textContent = 'Monterrey, N.L.';
  } else if (cp.startsWith('67')) {
    sucursalRecomendada = 'Guadalupe';
    ubicacionTexto.textContent = 'Guadalupe, N.L.';
  } else {
    sucursalRecomendada = 'Escobedo';
    ubicacionTexto.textContent = 'Nuevo León';
  }

  marcarSucursalRecomendada(sucursalRecomendada);
  resultado.textContent = `Sucursal recomendada: ${sucursalRecomendada}`;
}

function usarMiUbicacion() {
  const resultado = document.getElementById('ubicacionResultado');
  const ubicacionTexto = document.getElementById('ubicacionTexto');

  if (!resultado || !ubicacionTexto) return;

  if (!navigator.geolocation) {
    resultado.textContent = 'Tu navegador no permite detectar ubicación.';
    return;
  }

  resultado.textContent = 'Detectando ubicación...';

  navigator.geolocation.getCurrentPosition(
    function () {
      ubicacionTexto.textContent = 'Ubicación detectada';
      marcarSucursalRecomendada('Escobedo');
      resultado.textContent = 'Sucursal recomendada: Escobedo';
    },
    function () {
      resultado.textContent = 'No se pudo obtener tu ubicación. Intenta con tu código postal.';
    }
  );
}

function marcarSucursalRecomendada(nombreSucursal) {
  const tarjetas = document.querySelectorAll('.sucursal-card');

  tarjetas.forEach(card => {
    card.classList.remove('sucursal-recomendada');

    if (card.dataset.sucursal === nombreSucursal) {
      card.classList.add('sucursal-recomendada');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}