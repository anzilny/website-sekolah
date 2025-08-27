// ==== Ambil elemen tombol dari HTML ====
const darkModeToggle = document.getElementById('darkModeToggle');
const scrollUpBtn = document.getElementById('scrollUpBtn');

// ==== Load preferensi dark mode dari localStorage ====
if (localStorage.getItem('darkMode') === 'enabled') {
  document.body.classList.add('dark-mode');
  darkModeToggle.textContent = '☀️';
} else {
  darkModeToggle.textContent = '🌙';
}

// ==== Toggle dark mode & simpan preferensi ke localStorage ====
darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    localStorage.setItem('darkMode', 'enabled');
    darkModeToggle.textContent = '☀️';
  } else {
    localStorage.setItem('darkMode', 'disabled');
    darkModeToggle.textContent = '🌙';
  }
});

// ==== Show/hide tombol scroll up saat scroll lebih dari 300px ====
window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    scrollUpBtn.classList.add('show');
  } else {
    scrollUpBtn.classList.remove('show');
  }
});

// ==== Scroll ke atas dengan smooth saat tombol scroll up diklik ====
scrollUpBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==== Smooth scroll untuk anchor link di navbar ====
document.querySelectorAll('nav ul li a').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const targetID = anchor.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetID);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ==== Animasi Origami Pesawat Kertas Terbang ====

// Buat container animasi origami pesawat jika belum ada
let origamiContainer = document.getElementById('origamiContainer');
if (!origamiContainer) {
  origamiContainer = document.createElement('div');
  origamiContainer.id = 'origamiContainer';
  document.body.appendChild(origamiContainer);
  // Style container supaya overlay penuh, pointer-events none biar gak ganggu interaksi
  Object.assign(origamiContainer.style, {
    position: 'fixed',
    bottom: '0',
    left: '0',
    width: '100vw',
    height: '100vh',
    pointerEvents: 'none',
    overflow: 'visible',
    zIndex: '1500',
  });
}

// Fungsi buat origami pesawat baru dan animasi terbang
function createOrigamiPlane() {
  const plane = document.createElement('div');
  plane.classList.add('origami-plane');

  // Style origami pesawat via JS:
  // Bentuk sederhana dengan CSS segitiga supaya mirip pesawat kertas
  Object.assign(plane.style, {
    width: '0',
    height: '0',
    borderLeft: '20px solid transparent',
    borderRight: '20px solid transparent',
    borderBottom: '40px solid white',
    position: 'absolute',
    opacity: '0.9',
    filter: 'drop-shadow(1px 1px 1px rgba(0,0,0,0.3))',
    transformOrigin: 'center bottom',
    left: '-50px',
    bottom: '50px',
    pointerEvents: 'none',
    cursor: 'default',
  });

  origamiContainer.appendChild(plane);

  // Animasi pesawat terbang: dari kiri bawah ke kanan atas dengan rotasi
  const animation = plane.animate([
    { transform: 'translate(0, 0) rotate(0deg) scale(1)', opacity: 0.9 },
    { transform: 'translate(30vw, -25vh) rotate(45deg) scale(1.1)', opacity: 1 },
    { transform: 'translate(100vw, -80vh) rotate(90deg) scale(0)', opacity: 0 }
  ], {
    duration: 4500,
    easing: 'ease-in-out',
    fill: 'forwards',
  });

  // Hapus pesawat setelah animasi selesai
  animation.onfinish = () => {
    plane.remove();
  };
}

// Buat tombol origami pesawat di pojok bawah kiri via JS
const origamiBtn = document.createElement('button');
origamiBtn.id = 'origamiBtn';
origamiBtn.title = 'Terbangkan Origami Pesawat Kertas';
origamiBtn.textContent = '📄';  // emoji kertas, bisa diganti ke ✈️ tapi kurang "origami"

// Style tombol origami via JS
Object.assign(origamiBtn.style, {
  position: 'fixed',
  bottom: '140px',
  left: '20px',
  padding: '12px 16px',
  border: 'none',
  borderRadius: '50%',
  background: '#640d5f',
  color: 'white',
  fontSize: '24px',
  cursor: 'pointer',
  boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
  zIndex: '1000',
  transition: 'background-color 0.3s ease',
});
origamiBtn.addEventListener('mouseenter', () => {
  origamiBtn.style.background = '#4a0841';
});
origamiBtn.addEventListener('mouseleave', () => {
  origamiBtn.style.background = '#640d5f';
});

// Tambahkan tombol ke body
document.body.appendChild(origamiBtn);

// Event klik tombol origami untuk terbangkan pesawat
origamiBtn.addEventListener('click', () => {
  createOrigamiPlane();
});
