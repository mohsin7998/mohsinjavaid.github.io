/* ==========================================================================
   Mohsin Javaid - Senior Software Engineer Portfolio JavaScript Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initCLI();
  initSkillFilters();
  initNavigation();
  initCopyButtons();
});

/* --------------------------------------------------------------------------
   1. Interactive Terminal CLI
   -------------------------------------------------------------------------- */
const cliInput = document.getElementById('cliInput');
const cliOutput = document.getElementById('cliOutput');
const terminalToggleBtn = document.getElementById('terminalToggleBtn');
const cliWindow = document.getElementById('cliWindow');

const CLI_COMMANDS = {
  help: `
    <div class="cli-line info">Available Commands:</div>
    <div class="response-row"><span class="key">skills</span> — Display core technical stack</div>
    <div class="response-row"><span class="key">experience</span> — View career journey timeline</div>
    <div class="response-row"><span class="key">architecture</span> — Inspect enterprise case studies</div>
    <div class="response-row"><span class="key">education</span> — View academic qualifications</div>
    <div class="response-row"><span class="key">contact</span> — Get direct contact details</div>
    <div class="response-row"><span class="key">sys-info</span> — System & candidate status</div>
    <div class="response-row"><span class="key">clear</span> — Clear terminal output</div>
  `,
  skills: `
    <div class="cli-line info">Core Tech Stack:</div>
    <div class="response-row"><span class="key">LANGUAGES:</span> Java (8, 11, 17, 21), SQL, HTML5/CSS3</div>
    <div class="response-row"><span class="key">FRAMEWORKS:</span> Spring Boot, Spring MVC, Hibernate, JPA, JSF</div>
    <div class="response-row"><span class="key">ECOMMERCE:</span> SAP Commerce Cloud (Hybris), Solr, Impex</div>
    <div class="response-row"><span class="key">DATABASES:</span> Oracle, MySQL, PostgreSQL</div>
    <div class="response-row"><span class="key">DEVOPS:</span> Docker, Git, REST/SOAP APIs, Linux</div>
  `,
  experience: `
    <div class="cli-line info">Career History:</div>
    <div class="response-row"><span class="key">2022-2025:</span> Royal Cyber LLC (Senior Software Engineer — SAP Commerce)</div>
    <div class="response-row"><span class="key">2021-2022:</span> PRAL (Senior Software Engineer — Tax & Revenue UI)</div>
    <div class="response-row"><span class="key">2014-2021:</span> HBL Microfinance Bank (Principal Engineer — Banking Middleware)</div>
  `,
  architecture: `
    <div class="cli-line info">Enterprise Systems & Case Studies:</div>
    <div class="response-row"><span class="key">[1] SAP Commerce Cloud Engine:</span> Multi-catalog, Solr search, ERP sync</div>
    <div class="response-row"><span class="key">[2] Core Banking Middleware:</span> High-concurrency REST/SOAP gateway & scraping</div>
    <div class="response-row"><span class="key">[3] Tax Revenue Portal:</span> JSF/PrimeFaces UI + Spring Boot Microservices</div>
  `,
  education: `
    <div class="cli-line info">Academic Qualifications:</div>
    <div class="response-row"><span class="key">M.Sc Electronics Eng:</span> Manchester Metropolitan Univ, UK (2011-2012)</div>
    <div class="response-row"><span class="key">B.Sc Computer System Eng:</span> UET Peshawar, Pakistan (2005-2009)</div>
  `,
  contact: `
    <div class="cli-line info">Contact Info:</div>
    <div class="response-row"><span class="key">EMAIL:</span> engr.mohsin.javaid@gmail.com</div>
    <div class="response-row"><span class="key">PHONE:</span> +92 334 922 7994</div>
    <div class="response-row"><span class="key">LOCATION:</span> Pakistan (Remote Ready Global)</div>
  `,
  'sys-info': `
    <div class="response-row"><span class="key">NAME:</span> Mohsin Javaid</div>
    <div class="response-row"><span class="key">ROLE:</span> Senior Software Engineer</div>
    <div class="response-row"><span class="key">SPECIALTY:</span> Java, SAP Commerce Cloud, Core Banking</div>
    <div class="response-row"><span class="key">DEGREE:</span> M.Sc Electronics Engineering (MMU, UK)</div>
    <div class="response-row"><span class="key">STATUS:</span> <span class="status-online">● Available for Hire</span></div>
  `
};

function initCLI() {
  if (!cliInput) return;

  cliInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const inputVal = cliInput.value.trim().toLowerCase();
      if (!inputVal) return;

      appendPromptLine(inputVal);
      processCommand(inputVal);
      cliInput.value = '';
      cliOutput.scrollTop = cliOutput.scrollHeight;
    }
  });

  if (terminalToggleBtn && cliWindow) {
    terminalToggleBtn.addEventListener('click', () => {
      cliWindow.scrollIntoView({ behavior: 'smooth', block: 'center' });
      cliInput.focus();
    });
  }
}

function runCliCmd(cmd) {
  if (!cliInput) return;
  appendPromptLine(cmd);
  processCommand(cmd);
  cliOutput.scrollTop = cliOutput.scrollHeight;
}

function appendPromptLine(cmd) {
  const line = document.createElement('div');
  line.className = 'cli-line prompt-line';
  line.innerHTML = `<span class="prompt-user">guest@mj-dev</span>:<span class="prompt-path">~</span>$ <span class="command-text">${escapeHtml(cmd)}</span>`;
  cliOutput.appendChild(line);
}

function processCommand(cmd) {
  if (cmd === 'clear') {
    cliOutput.innerHTML = `
      <div class="cli-line comment"># Terminal cleared. Type 'help' for commands.</div>
    `;
    return;
  }

  const responseDiv = document.createElement('div');
  responseDiv.className = 'cli-response';

  if (CLI_COMMANDS[cmd]) {
    responseDiv.innerHTML = CLI_COMMANDS[cmd];
  } else {
    responseDiv.innerHTML = `<div class="cli-line error">Command not found: '${escapeHtml(cmd)}'. Type 'help' for options.</div>`;
  }

  cliOutput.appendChild(responseDiv);
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  })[m]);
}

/* --------------------------------------------------------------------------
   2. Skill Category Filtering
   -------------------------------------------------------------------------- */
function initSkillFilters() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   3. Navigation & ScrollSpy
   -------------------------------------------------------------------------- */
function initNavigation() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section, header');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('mobile-open');
    });
  }

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. Architecture Project Modals
   -------------------------------------------------------------------------- */
const PROJECT_DETAILS = {
  sap: {
    title: 'SAP Commerce Cloud Enterprise Engine',
    category: 'Omnichannel Retail & E-Commerce',
    stack: 'SAP Commerce Cloud 2211, Java 17, Spring MVC, Solr, Impex, Backoffice',
    overview: 'Engineered backend customizations for enterprise omnichannel retail clients running SAP Commerce Cloud. Optimized product search performance, catalog synchronization, and secure checkout.',
    highlights: [
      'Built custom Hybris extensions and custom item types adhering to SAP best practices.',
      'Configured Solr indexer cronjobs and facet search queries, decreasing product catalog response time by over 30%.',
      'Developed Impex scripts for automated data migration across Staging and Production environments.',
      'Integrated payment gateways and CRM REST endpoints with error-handling fallback logic.'
    ]
  },
  banking: {
    title: 'Core Banking Integration Middleware',
    category: 'Fintech & Financial Infrastructure',
    stack: 'Java EE, Spring Boot, SOAP Services, REST APIs, Oracle DB, Automated Web Scraping',
    overview: 'Architected high-throughput middleware at HBL Microfinance Bank to connect legacy core banking engines with modern digital payment switches and web extraction pipelines.',
    highlights: [
      'Designed resilient SOAP & REST API endpoints handling thousands of daily financial transactions.',
      'Developed automated Java web scraping and data extraction pipelines to streamline audit reconciliation and regulatory reporting.',
      'Optimized Oracle database PL/SQL queries and indexing for sub-second execution.',
      'Implemented robust fallback queues and logging for critical financial transactions.'
    ]
  },
  tax: {
    title: 'Revenue Automation & Tax Portal Services',
    category: 'Public Sector & Government Automation',
    stack: 'Spring Boot, JSF / PrimeFaces, Java EE, Oracle DB, RESTful Services',
    overview: 'Delivered web interface components and microservice APIs at PRAL (Pakistan Revenue Automation Ltd.) powering federal tax filing and revenue collection systems.',
    highlights: [
      'Built interactive, accessible UI forms using JSF and PrimeFaces for tax processing.',
      'Architected Spring Boot REST microservices for inter-agency data validation.',
      'Refactored legacy database queries to eliminate bottlenecks during tax deadline spikes.'
    ]
  }
};

function openProjectModal(key) {
  const modal = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalContent');
  const data = PROJECT_DETAILS[key];

  if (!data || !modal || !modalContent) return;

  modalContent.innerHTML = `
    <span class="project-tag" style="display:inline-block; margin-bottom:1rem;">${data.category}</span>
    <h2 style="font-size:1.8rem; margin-bottom:0.5rem; color:#fff;">${data.title}</h2>
    <div style="font-family:var(--font-mono); font-size:0.85rem; color:var(--accent-gold); margin-bottom:1.5rem;">
      Tech Stack: ${data.stack}
    </div>
    <p style="font-size:1rem; color:var(--text-muted); line-height:1.7; margin-bottom:1.5rem;">
      ${data.overview}
    </p>
    <h3 style="font-size:1.1rem; color:#fff; margin-bottom:0.75rem;">Key Architecture Highlights:</h3>
    <ul style="list-style:none; display:flex; flex-direction:column; gap:0.6rem; margin-bottom:2rem;">
      ${data.highlights.map(h => `<li style="font-size:0.95rem; color:var(--text-muted); padding-left:1.2rem; position:relative;"><span style="position:absolute; left:0; color:var(--accent-gold);">▹</span>${h}</li>`).join('')}
    </ul>
    <button class="btn btn-primary" onclick="closeProjectModal()">Close Specification</button>
  `;

  modal.classList.add('active');
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (modal) modal.classList.remove('active');
}

/* --------------------------------------------------------------------------
   5. Copy to Clipboard & Toast Notifications
   -------------------------------------------------------------------------- */
function initCopyButtons() {
  const copyEmailBtnHero = document.getElementById('copyEmailBtnHero');
  if (copyEmailBtnHero) {
    copyEmailBtnHero.addEventListener('click', () => {
      copyToClipboard('engr.mohsin.javaid@gmail.com', 'Email address copied to clipboard!');
    });
  }
}

function copyToClipboard(text, message) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(message);
  }).catch(err => {
    showToast('Failed to copy text.');
  });
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = msg;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}
