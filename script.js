// ======================
// NAVBAR TOGGLE (Hamburger)
// ======================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('open');

  // Accessibility
  const expanded = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', !expanded);
});

  //Active link effects
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll(".nav-links a").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});


// ======================
// THEME TOGGLE
// ======================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme preference or respect OS preference
const savedTheme =
  localStorage.getItem('theme') ||
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

if (savedTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
  themeIcon.classList.replace('fa-moon', 'fa-sun');
} else {
  document.documentElement.setAttribute('data-theme', 'light');
}

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');

  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'light');
    themeIcon.classList.replace('fa-sun', 'fa-moon');
    localStorage.setItem('theme', 'light');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
    localStorage.setItem('theme', 'dark');
  }
});

// ======================
// PROGRESS BAR ANIMATION
// ======================
const progressBars = document.querySelectorAll('.progress');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const width = getComputedStyle(entry.target).width; // FIXED
        entry.target.style.width = '0';
        setTimeout(() => {
          entry.target.style.width = width;
        }, 100);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

progressBars.forEach((bar) => {
  observer.observe(bar);
});

// ======================
// CONTACT PAGE
// ======================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const successMessage = document.getElementById('successMessage');
  const errorMessage = document.getElementById('errorMessage');

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    let isValid = true;

    [name, email, message].forEach((input) => {
      input.style.borderColor = '#e5e7eb';
    });

    if (!name.value.trim()) {
      name.style.borderColor = '#dc3545';
      isValid = false;
    }

    if (!email.value.trim() || !email.validity.valid) {
      email.style.borderColor = '#dc3545';
      isValid = false;
    }

    if (!message.value.trim()) {
      message.style.borderColor = '#dc3545';
      isValid = false;
    }

    if (isValid) {
      successMessage.style.display = 'block';
      errorMessage.style.display = 'none';
      contactForm.reset();

      setTimeout(() => {
        successMessage.style.display = 'none';
      }, 5000);
    } else {
      errorMessage.style.display = 'block';
      successMessage.style.display = 'none';
    }
  });

  // Real-time validation
  const inputs = contactForm.querySelectorAll('input, textarea');
  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      if (input.value.trim() && input.checkValidity()) {
        input.style.borderColor = '#28a745';
      } else if (!input.value.trim()) {
        input.style.borderColor = '#dc3545';
      } else {
        input.style.borderColor = '#e5e7eb';
      }
      errorMessage.style.display = 'none';
    });
  });
}

// ======================
// PROJECT PAGE
// ======================
const projects = [
  {
    title: 'Portfolio Website',
    description:
      'A fully responsive portfolio website built with modern HTML, CSS, and JavaScript. Features light/dark mode toggle, smooth animations, and a clean, professional design that showcases my skills and projects effectively.',
    tech: 'HTML, CSS, JavaScript',
  },
  {
    title: 'Responsive Blog',
    description:
      'A clean blog layout built using CSS Grid for the layout. No JavaScript required for the responsive design, which adapts seamlessly to all screen sizes with well-structured HTML and modern CSS techniques.',
    tech: 'HTML, CSS Grid',
  },
  {
    title: 'Responsive Blog II',
    description:
      'Another blog layout implementation using CSS Flexbox for the responsive design. Features a different aesthetic approach while maintaining responsiveness across all device sizes without JavaScript.',
    tech: 'HTML, CSS Flexbox',
  },
  {
    title: 'Login System',
    description:
      'A basic login and registration system with form validation using JavaScript. Includes client-side validation for user inputs and provides feedback for incorrect or missing information.',
    tech: 'HTML, CSS, JavaScript',
  },
  {
    title: 'Form Validation',
    description:
      'Advanced form validation system with real-time feedback. Includes validation for various input types, error messages, and success states for better user experience.',
    tech: 'HTML, CSS, JavaScript',
  },
  {
    title: 'Tic Tac Toe',
    description:
      'A fully functional Tic Tac Toe game with win detection, score tracking, and player turn indicators. Features a clean UI with visual feedback for game moves and outcomes.',
    tech: 'HTML, CSS, JavaScript',
  },
  {
    title: 'Rock Paper Scissors',
    description:
      'Interactive Rock Paper Scissors game against the computer. Includes score tracking, game history, and animated transitions for a engaging user experience.',
    tech: 'HTML, CSS, JavaScript',
  },
  {
    title: 'Analog Clock',
    description:
      'A real-time analog clock with smooth animations. Features hour, minute, and second hands that move continuously, with a stylish design that mimics a real analog timepiece.',
    tech: 'HTML, CSS, JavaScript',
  },
  {
    title: 'To-Do App',
    description:
      'Interactive task management application with features to add, edit, delete, and mark tasks as complete. Includes local storage persistence to save tasks between sessions.',
    tech: 'HTML, CSS, JavaScript',
  },
  {
    title: 'Calculator',
    description:
      'A simple calculator application that performs basic arithmetic operations. Features a clean interface with responsive buttons and real-time calculation display.',
    tech: 'HTML, CSS, JavaScript',
  },
  {
    title: 'CRUD Students Record',
    description:
      'A student management system with Create, Read, Update, and Delete functionality. Includes backend logic for data persistence and a clean interface for managing student records.',
    tech: 'HTML, CSS, JavaScript, Backend',
  },
  {
    title: 'Mini e-Commerce',
    description:
      'A mini e-commerce website designed for small shops. Includes product listings, shopping cart functionality, and backend logic for order processing and inventory management.',
    tech: 'HTML, CSS, JavaScript, Backend',
  },
];

 
// ======================
// PROJECT PAGE (Progressive Load)
// ======================

// how many projects to show initially
let visibleCount = 3;

function renderProjects() {
  const allProjects = document.querySelectorAll('.project-card');
  allProjects.forEach((project, index) => {
    if (index < visibleCount) {
      project.classList.remove('hidden');
    } else {
      project.classList.add('hidden');
    }
  });

  const btn = document.getElementById('viewMoreBtn');
  if (visibleCount >= allProjects.length) {
    btn.innerHTML = '<i class="fas fa-chevron-up"></i> Show Less';
  } else {
    btn.innerHTML = '<i class="fas fa-chevron-down"></i> View More Projects';
  }
}

function toggleProjects() {
  const allProjects = document.querySelectorAll('.project-card');

  if (visibleCount >= allProjects.length) {
    // reset back to first 3
    visibleCount = 3;
  } else {
    // show 3 more
    visibleCount += 3;
  }

  renderProjects();
}

// run on page load
document.addEventListener('DOMContentLoaded', renderProjects);

// Modal functions
function openModal(index) {
  const modal = document.getElementById('projectModal');
  const title = document.getElementById('modalTitle');
  const description = document.getElementById('modalDescription');
  const tech = document.getElementById('modalTech');

  title.textContent = projects[index].title;
  description.textContent = projects[index].description;
  tech.textContent = projects[index].tech;

  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('projectModal');
  modal.classList.remove('show');
  document.body.style.overflow = 'auto';
}

// Close modal when clicking outside content
window.addEventListener('click', function (event) {
  const modal = document.getElementById('projectModal');
  if (event.target === modal) {
    closeModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    closeModal();
  }
});

// ======================
// BIND PROJECT CARDS TO MODAL (FIXED)
// ======================
document.querySelectorAll('.project-card').forEach((card, index) => {
  card.addEventListener('click', () => openModal(index));
});
