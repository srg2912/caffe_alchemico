// Mobile menu toggle
const menuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Menu filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    const filter = button.getAttribute('data-filter');
    
    menuItems.forEach(item => {
      if (filter === 'all' || item.classList.contains(filter)) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// Form validation (mock)
const form = document.getElementById('prenotazione-form');
const alertBox = document.querySelector('.alert');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validazione base
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const data = document.getElementById('data').value;
    
    if (nome && email && data) {
      alertBox.classList.add('show');
      form.reset();
      
      // Nascondi dopo 5 secondi
      setTimeout(() => {
        alertBox.classList.remove('show');
      }, 5000);
    } else {
      alert('Per favore compila tutti i campi obbligatori.');
    }
  });
}

// scroll per anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});