// ==========================================
// DETAIL DATA FOR ALL CLICKABLE CARDS
// ==========================================

const details = {
  intro: {
    title: 'Hi, I\'m Yoga Dharma',
    content: `
      <h2>Hi, I'm Yoga Dharma</h2>
      <p>A 20-year-old web developer based in Bali, Indonesia who loves building clean, responsive, and user-friendly websites.</p>
      <p>I enjoy turning complex problems into simple, elegant solutions. Currently focused on frontend development with modern JavaScript frameworks, but I'm also comfortable working with backend technologies.</p>
    `
  },
  about: {
    title: 'About Me',
    content: `
      <h2>About Me</h2>
      <p>20 years old, based in Bali, Indonesia</p>
      <p>3+ years of experience in web development</p>
      <p>Currently attending ITB Stikom Bali, studying Information Technology.</p>
      <p>Passionate about code and enjoy solving complex problems with elegant solutions. I believe in writing clean, maintainable code that makes a difference.</p>
      <p>When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or learning something new.</p>
    `
  },
  profile: {
    title: 'Profile',
    content: `
      <h2>Yoga Dharma</h2>
      <p>20-year-old Web Developer based in Bali, Indonesia</p>
      <p>I build digital experiences that are both beautiful and functional.</p>
      <div class="modal__tags">
        <span class="modal__tag">Frontend</span>
        <span class="modal__tag">Backend</span>
        <span class="modal__tag">Full Stack</span>
      </div>
    `
  },
  stack: {
    title: 'Tech Stack',
    content: `
      <h2>Stack I Use</h2>
      <p>Technologies and tools I work with to build modern web applications.</p>
      <div class="modal__tags">
        <span class="modal__tag">Laravel</span>
        <span class="modal__tag">Express.js</span>
        <span class="modal__tag">Next.js</span>
        <span class="modal__tag">Python</span>
        <span class="modal__tag">Golang</span>
        <span class="modal__tag">Figma</span>
      </div>
    `
  },
  hire: {
    title: 'Hire Me',
    content: `
      <h2>Have a project in mind?</h2>
      <p>I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>
      <p>Let's build something great together.</p>
      <div class="modal__links">
        <a href="mailto:yogadharma@email.com" class="btn btn--accent">Send Email</a>
        <a href="https://www.linkedin.com/in/ida-bagus-yoga-dharma-putra/" target="_blank" rel="noopener noreferrer" class="btn btn--outline">LinkedIn</a>
      </div>
    `
  },
  linkedin: {
    title: 'LinkedIn',
    content: `
      <h2>LinkedIn</h2>
      <p>Connect with me on LinkedIn for professional updates and networking.</p>
      <div class="modal__links">
        <a href="https://www.linkedin.com/in/ida-bagus-yoga-dharma-putra/" target="_blank" rel="noopener noreferrer" class="btn btn--accent">Visit Profile</a>
      </div>
    `
  },
  github: {
    title: 'GitHub',
    content: `
      <h2>GitHub</h2>
      <p>Check out my repositories and open-source contributions on GitHub.</p>
      <div class="modal__links">
        <a href="#" target="_blank" rel="noopener noreferrer" class="btn btn--accent">Visit Profile</a>
      </div>
    `
  },
  twitter: {
    title: 'Twitter',
    content: `
      <h2>Twitter</h2>
      <p>Follow me on Twitter for tech thoughts and updates.</p>
      <div class="modal__links">
        <a href="#" target="_blank" rel="noopener noreferrer" class="btn btn--accent">Follow Me</a>
      </div>
    `
  },
  email: {
    title: 'Email',
    content: `
      <h2>Email Me</h2>
      <p>Drop me an email anytime. I'd love to hear from you!</p>
      <div class="modal__links">
        <a href="mailto:yogadharma@email.com" class="btn btn--accent">yogadharma@email.com</a>
      </div>
    `
  },
  project1: {
    title: 'E-Commerce Platform',
    content: `
      <div class="modal__image">
        <img src="assets/project1.jpg" alt="E-Commerce Platform" onerror="this.parentElement.style.display='none'">
      </div>
      <h2>E-Commerce Platform</h2>
      <p>A full-stack e-commerce web application with user authentication, product management, shopping cart, and secure payment processing.</p>
      <div class="modal__tags">
        <span class="modal__tag">React</span>
        <span class="modal__tag">Node.js</span>
        <span class="modal__tag">MongoDB</span>
        <span class="modal__tag">Stripe</span>
      </div>
      <ul class="modal__features">
        <li>User registration and authentication</li>
        <li>Product catalog with search and filtering</li>
        <li>Shopping cart with persistent storage</li>
        <li>Secure checkout with Stripe integration</li>
      </ul>
      <div class="modal__links">
        <a href="#" class="btn btn--outline">GitHub</a>
        <a href="#" class="btn btn--accent">Live Demo</a>
      </div>
    `
  },
  project2: {
    title: 'Task Dashboard',
    content: `
      <div class="modal__image">
        <img src="assets/project2.jpg" alt="Task Dashboard" onerror="this.parentElement.style.display='none'">
      </div>
      <h2>Task Dashboard</h2>
      <p>A productivity-focused task management dashboard with drag-and-drop functionality and team collaboration features.</p>
      <div class="modal__tags">
        <span class="modal__tag">JavaScript</span>
        <span class="modal__tag">WebSocket</span>
        <span class="modal__tag">CSS Grid</span>
      </div>
      <ul class="modal__features">
        <li>Drag-and-drop task organization</li>
        <li>Real-time team collaboration</li>
        <li>Custom labels and priority levels</li>
        <li>Dark mode support</li>
      </ul>
      <div class="modal__links">
        <a href="#" class="btn btn--outline">GitHub</a>
        <a href="#" class="btn btn--accent">Live Demo</a>
      </div>
    `
  },
  project3: {
    title: 'Chat App',
    content: `
      <div class="modal__image">
        <img src="assets/project3.jpg" alt="Chat App" onerror="this.parentElement.style.display='none'">
      </div>
      <h2>Chat App</h2>
      <p>A real-time chat application supporting private messaging, group channels, and file sharing.</p>
      <div class="modal__tags">
        <span class="modal__tag">Socket.io</span>
        <span class="modal__tag">Express</span>
        <span class="modal__tag">PostgreSQL</span>
      </div>
      <ul class="modal__features">
        <li>Real-time private messaging</li>
        <li>Group chat channels</li>
        <li>File and image sharing</li>
        <li>Online status indicators</li>
      </ul>
      <div class="modal__links">
        <a href="#" class="btn btn--outline">GitHub</a>
        <a href="#" class="btn btn--accent">Live Demo</a>
      </div>
    `
  },
  project4: {
    title: 'Weather App',
    content: `
      <div class="modal__image">
        <img src="assets/project4.jpg" alt="Weather App" onerror="this.parentElement.style.display='none'">
      </div>
      <h2>Weather App</h2>
      <p>A location-based weather application providing current conditions, forecasts, and interactive weather maps.</p>
      <div class="modal__tags">
        <span class="modal__tag">JavaScript</span>
        <span class="modal__tag">REST API</span>
        <span class="modal__tag">Geolocation</span>
      </div>
      <ul class="modal__features">
        <li>Current weather conditions</li>
        <li>5-day forecast</li>
        <li>Interactive weather maps</li>
        <li>Automatic location detection</li>
      </ul>
      <div class="modal__links">
        <a href="#" class="btn btn--outline">GitHub</a>
        <a href="#" class="btn btn--accent">Live Demo</a>
      </div>
    `
  }
};

// ==========================================
// MODAL FUNCTIONALITY
// ==========================================

const modal = document.getElementById('detailModal');
const modalBackdrop = modal.querySelector('.modal__backdrop');
const modalClose = modal.querySelector('.modal__close');
const modalBody = document.getElementById('modalBody');

function openModal(key) {
  const data = details[key];
  if (!data) return;

  modalBody.innerHTML = data.content;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Click handlers for all clickable cards
document.querySelectorAll('[data-detail]').forEach(card => {
  card.addEventListener('click', (e) => {
    // Don't open modal if clicking on a link inside the card
    if (e.target.closest('a') || e.target.closest('.btn')) return;

    const key = card.getAttribute('data-detail');
    openModal(key);
  });
});

// Close modal
modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    closeModal();
  }
});
