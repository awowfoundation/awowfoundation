// Animated Counter for Stats
function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-target'));
  const duration = 2000;
  const increment = target / (duration / 16);
  let current = 0;

  const updateCounter = () => {
    current += increment;
    if (current < target) {
      const displayValue = Math.floor(current);
      element.textContent = displayValue.toLocaleString() + (target === 150 ? '+' : '');
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target.toLocaleString() + (target === 150 ? '+' : '');
    }
  };

  updateCounter();
}

// Intersection Observer for Stats Animation
const observerOptions = {
  threshold: 0.5,
  rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
      const statNumbers = entry.target.querySelectorAll('.stat-number[data-target]');
      statNumbers.forEach(num => animateCounter(num));
      entry.target.classList.add('animated');
    }
  });
}, observerOptions);

// Observe stats section
document.addEventListener('DOMContentLoaded', () => {
  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    observer.observe(statsSection);
  }
});

// Select Donation Amount
function selectAmount(amount) {
  window.location.href = `donate.html?amount=${amount}#donate-panel`;
}

// Update Frequency
function updateFrequency() {
  const frequency = document.querySelector('input[name="frequency"]:checked').value;
  console.log('Donation frequency:', frequency);
}

// Mobile Menu Toggle
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks.style.display === 'flex') {
    navLinks.style.display = 'none';
  } else {
    navLinks.style.display = 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '100%';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'white';
    navLinks.style.padding = '1rem';
    navLinks.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
  }
}

// Sticky Navbar on Scroll
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    if (window.scrollY > 100) {
      navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    } else {
      navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    }
  }
});

// Form Submission Handler
document.addEventListener('DOMContentLoaded', () => {
  const forms = document.querySelectorAll('.footer-subscribe');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value;
      alert(`Thank you for subscribing! We'll send updates to ${email}`);
      form.reset();
    });
  });
});

// Get URL parameters for donation amount
window.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const amount = urlParams.get('amount');
  if (amount) {
    const customAmount = document.getElementById('custom-amount');
    if (customAmount) {
      customAmount.value = amount;
    }
    
    // Scroll to donation panel after a brief delay
    if (window.location.hash === '#donate-panel') {
      setTimeout(() => {
        const panel = document.getElementById('donate-panel');
        if (panel) {
          panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }
});


// Zelle QR Code Modal
function showZelleQR() {
  document.getElementById('zelle-modal').style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeZelleQR() {
  document.getElementById('zelle-modal').style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeZelleQR();
  }
});
