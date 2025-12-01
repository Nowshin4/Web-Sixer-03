// Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navUl = document.querySelector('nav ul');
hamburger.addEventListener('click', () => {
  navUl.classList.toggle('active');
  hamburger.textContent = navUl.classList.contains('active') ? '✕' : '☰';
});

// Testimonial Slider
const testimonials = document.querySelectorAll('.testimonial');
if (testimonials.length) {
  let currentTestimonial = 0;
  function showTestimonial(index) {
    testimonials.forEach(t => t.classList.remove('active'));
    testimonials[index].classList.add('active');
  }
  setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
  }, 7000);
}

// Scroll Animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.feature-card, .portfolio-card, .team-card, .portfolio-item, .testimonial, .cta-banner').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(40px)';
  el.style.transition = 'opacity 0.8s, transform 0.8s';
  observer.observe(el);
});

// Parallax Effect
window.addEventListener('scroll', () => {
  const parallaxSections = document.querySelectorAll('.parallax');
  parallaxSections.forEach(section => {
    const speed = 0.3;
    const yPos = -(window.pageYOffset * speed);
    section.style.backgroundPositionY = `${yPos}px`;
  });
});

// Newsletter Form
const newsletterForms = document.querySelectorAll('.newsletter-form');
newsletterForms.forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('input').value;
    if (email) {
      alert('Thank you for subscribing!');
      form.reset();
    }
  });
});

// Contact Form
const contactForm = document.querySelector('#contact-form form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const service = document.querySelector('#service').value;
    const message = document.querySelector('#message').value;
    if (name && email && service && message) {
      alert('Thank you for your message! We’ll get back to you soon.');
      contactForm.reset();
    } else {
      alert('Please fill out all required fields.');
    }
  });
}

// Portfolio Filter
const filterButtons = document.querySelectorAll('.portfolio-filter button');
const portfolioItems = document.querySelectorAll('.portfolio-item');
if (filterButtons.length) {
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.getAttribute('data-filter');
      portfolioItems.forEach(item => {
        item.style.display = filter === 'all' || item.getAttribute('data-category') === filter ? 'block' : 'none';
      });
    });
  });
}

// Portfolio Modal
const modal = document.querySelector('.modal');
const modalContent = document.querySelector('.modal-content');
const closeModal = document.querySelector('.close-modal');
if (modal) {
  portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
      modalContent.querySelector('img').src = item.querySelector('img').src;
      modalContent.querySelector('h3').textContent = item.querySelector('h3').textContent;
      modalContent.querySelector('p').textContent = item.querySelector('p').textContent;
      modalContent.querySelector('span').textContent = '“Amazing work!” – Client';
      modal.style.display = 'flex';
    });
  });
  closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
  });
}