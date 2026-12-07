/**
 * CareerPath - Global UI Controller
 * Theme Switcher, Multi-Language, Universal Search, Mobile Drawer, Toast System
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLanguage();
  initMobileNav();
  initUniversalSearch();
  initAuthUI();
  registerPWA();
});

/* 1. Theme Switcher (Dark / Light Mode) */
function initTheme() {
  const savedTheme = localStorage.getItem('careerpath_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  const themeToggle = document.getElementById('theme-toggle-btn');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('careerpath_theme', nextTheme);
      updateThemeIcon(nextTheme);
    });
  }
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#theme-toggle-btn i');
  if (icon) {
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
}

/* 2. Multi-Language Support (Section 31: English, Telugu, Hindi) */
let currentTranslations = {};

async function initLanguage() {
  const savedLang = localStorage.getItem('careerpath_lang') || 'en';
  await loadTranslations(savedLang);

  const langSelector = document.getElementById('language-select');
  if (langSelector) {
    langSelector.value = savedLang;
    langSelector.addEventListener('change', async (e) => {
      const selected = e.target.value;
      localStorage.setItem('careerpath_lang', selected);
      await loadTranslations(selected);
      applyTranslations();
    });
  }
  applyTranslations();
}

async function loadTranslations(lang) {
  try {
    const res = await fetch(`/locales/${lang}.json`);
    if (res.ok) {
      currentTranslations = await res.json();
    }
  } catch (err) {
    console.warn('Could not load translations:', err);
  }
}

function applyTranslations() {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (currentTranslations[key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = currentTranslations[key];
      } else {
        el.textContent = currentTranslations[key];
      }
    }
  });
}

/* 3. Mobile Navigation */
function initMobileNav() {
  const toggle = document.querySelector('.mobile-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('active');
      const icon = toggle.querySelector('i');
      if (icon) {
        icon.className = menu.classList.contains('active') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      }
    });
  }
}

/* 4. Universal Global Search (Section 7) */
function initUniversalSearch() {
  const searchInputs = document.querySelectorAll('.universal-search-input');
  searchInputs.forEach(input => {
    const wrapper = input.closest('.search-bar-wrapper');
    const dropdown = wrapper ? wrapper.querySelector('.search-dropdown-menu') : null;

    let debounceTimer;
    input.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      const query = input.value.trim();

      if (query.length < 2) {
        if (dropdown) dropdown.classList.remove('active');
        return;
      }

      debounceTimer = setTimeout(async () => {
        try {
          const res = await window.api.get('/search', { q: query });
          if (dropdown && res.success) {
            renderSearchDropdown(dropdown, res.results, query);
          }
        } catch (e) {
          console.error('Search error:', e);
        }
      }, 250);
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (dropdown && !wrapper.contains(e.target)) {
        dropdown.classList.remove('active');
      }
    });
  });
}

function renderSearchDropdown(dropdown, results, query) {
  let html = '';
  const hasJobs = results.jobs && results.jobs.length > 0;
  const hasCareers = results.careers && results.careers.length > 0;
  const hasGovt = results.government_exams && results.government_exams.length > 0;
  const hasCompanies = results.companies && results.companies.length > 0;

  if (!hasJobs && !hasCareers && !hasGovt && !hasCompanies) {
    dropdown.innerHTML = `<div style="padding:14px; text-align:center; color:var(--text-muted);">No direct matches for "${query}". Try searching by qualification or skill.</div>`;
    dropdown.classList.add('active');
    return;
  }

  if (hasJobs) {
    html += `<div class="search-result-group"><div class="search-result-title">Job Openings (${results.jobs.length})</div>`;
    results.jobs.slice(0, 3).forEach(j => {
      html += `<a href="/pages/job-details.html?id=${j.id}" class="search-result-item">
        <span><strong>${j.title}</strong> <small style="color:var(--text-muted)">• ${j.company_name}</small></span>
        <span class="badge badge-primary">${j.salary_range}</span>
      </a>`;
    });
    html += `</div>`;
  }

  if (hasCareers) {
    html += `<div class="search-result-group"><div class="search-result-title">Career Roles</div>`;
    results.careers.slice(0, 3).forEach(c => {
      html += `<a href="/pages/career-details.html?id=${c.id}" class="search-result-item">
        <span><i class="fa-solid fa-compass" style="margin-right:6px; color:var(--primary);"></i> <strong>${c.title}</strong></span>
        <span class="badge badge-neutral">${c.category}</span>
      </a>`;
    });
    html += `</div>`;
  }

  if (hasGovt) {
    html += `<div class="search-result-group"><div class="search-result-title">Government Exams & PSUs</div>`;
    results.government_exams.slice(0, 2).forEach(g => {
      html += `<a href="/pages/scholarships.html" class="search-result-item">
        <span><i class="fa-solid fa-landmark" style="margin-right:6px; color:var(--accent);"></i> <strong>${g.exam_title}</strong> (${g.organization})</span>
        <span class="badge badge-warning">Govt Sector</span>
      </a>`;
    });
    html += `</div>`;
  }

  dropdown.innerHTML = html;
  dropdown.classList.add('active');
}

/* 5. Navigation Auth State */
function initAuthUI() {
  const user = window.api.getUser();
  const authContainer = document.getElementById('nav-auth-container');
  if (!authContainer) return;

  if (user) {
    const isStudent = (user.role || 'STUDENT').toUpperCase() === 'STUDENT';
    const dashboardLink = isStudent ? '/pages/dashboard.html' : '/pages/admin.html';
    const roleBadge = isStudent ? 'Student' : 'Admin';

    authContainer.innerHTML = `
      <div class="flex items-center gap-3">
        <a href="${dashboardLink}" class="btn btn-outline btn-sm">
          <i class="fa-solid fa-user-circle"></i> ${user.full_name.split(' ')[0]} (${roleBadge})
        </a>
        <button id="logout-nav-btn" class="icon-btn" title="Logout">
          <i class="fa-solid fa-right-from-bracket"></i>
        </button>
      </div>
    `;

    document.getElementById('logout-nav-btn')?.addEventListener('click', () => {
      window.api.logout();
    });
  } else {
    authContainer.innerHTML = `
      <div class="flex items-center gap-2">
        <a href="/pages/login.html" class="btn btn-outline btn-sm" data-i18n="login">Sign In</a>
        <a href="/pages/register.html" class="btn btn-primary btn-sm" data-i18n="register">Get Started</a>
      </div>
    `;
  }
}

/* 6. Toast Notification Utility */
window.showToast = function(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icon = type === 'success' ? 'circle-check' : type === 'error' ? 'circle-exclamation' : 'circle-info';

  toast.innerHTML = `
    <div class="flex items-center gap-3">
      <i class="fa-solid fa-${icon}"></i>
      <span style="font-size:0.9rem; font-weight:600;">${message}</span>
    </div>
    <button style="background:none; border:none; color:inherit; cursor:pointer;" onclick="this.parentElement.remove()">
      <i class="fa-solid fa-xmark"></i>
    </button>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    if (toast.parentElement) toast.remove();
  }, 4000);
};

/* 7. PWA Registration */
function registerPWA() {
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('/service-worker.js').catch(err => {
      console.log('SW registration skipped:', err);
    });
  }
}
