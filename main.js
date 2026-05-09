// ============================================================
// MODAL
// ============================================================
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function closeModalOutside(event, id) {
  if (event.target === event.currentTarget) closeModal(id);
}

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => {
      m.classList.remove('open');
      document.body.style.overflow = '';
    });
  }
});

// ============================================================
// MOBILE MENU
// ============================================================
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  if (menu) {
    menu.classList.toggle('open');
  }
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  const menu = document.getElementById('mobileMenu');
  const burger = document.querySelector('.navbar__burger');
  if (menu && menu.classList.contains('open')) {
    if (!menu.contains(e.target) && e.target !== burger && !burger.contains(e.target)) {
      menu.classList.remove('open');
    }
  }
});

// ============================================================
// SEARCH
// ============================================================
function handleSearch(event) {
  if (event.key === 'Enter') {
    const val = event.target.value.trim();
    if (val) {
      window.location.href = 'search.html?q=' + encodeURIComponent(val);
    }
  }
}

// Pre-fill search from URL
window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  if (q) {
    const input = document.getElementById('searchInput');
    if (input) input.value = q;
    const title = document.querySelector('.search-title');
    if (title) title.textContent = 'Результаты поиска "' + q + '"';
  }
});

// ============================================================
// VIDEO PLAY (mock)
// ============================================================
function playVideo(el) {
  const img = el.querySelector('img');
  const btn = el.querySelector('.play-btn');
  if (img && btn) {
    img.style.filter = 'brightness(0.3)';
    btn.innerHTML = '<i class="fas fa-pause"></i>';
    btn.style.background = '#e83030';
    setTimeout(() => {
      img.style.filter = '';
      btn.innerHTML = '<i class="fas fa-play"></i>';
      btn.style.background = '';
    }, 3000);
  }
}
