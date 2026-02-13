// auth-guard.js
// Minimal page protection & nav helpers for the demo-only auth flow.

(function () {
  const TOKEN_KEY = 'auth_token';
  const EMAIL_KEY = 'auth_email';
  const protectedPages = ['find-rides.html', 'offer-ride.html'];
  const authPages = ['login.html', 'signup.html'];

  function hasToken() {
    return Boolean(localStorage.getItem(TOKEN_KEY));
  }

  function getEmail() {
    return localStorage.getItem(EMAIL_KEY) || '';
  }

  function showAppContent() {
    const container = document.getElementById('app-container');
    if (container) {
      container.style.display = '';
    }
  }

  function hideAppContent() {
    const container = document.getElementById('app-container');
    if (container) {
      container.style.display = 'none';
    }
  }

  function redirectTo(page) {
    window.location.replace(page);
  }

  function handlePageAccess() {
    const page = window.location.pathname.split('/').pop() || 'index.html';

    if (protectedPages.includes(page) && !hasToken()) {
      hideAppContent();
      redirectTo('login.html');
      return false;
    }

    if (authPages.includes(page) && hasToken()) {
      // If already logged in, keep experience consistent: always send to home
      redirectTo('index.html');
      return false;
    }

    showAppContent();
    return true;
  }

  function wireLogoutButtons() {
    document.querySelectorAll('[data-action="logout"]').forEach((btn) => {
      btn.addEventListener('click', (event) => {
        event.preventDefault();
        window.authHelpers?.logout();
      });
    });
  }

  function updateUserBadges() {
    const email = getEmail();
    document.querySelectorAll('[data-auth="user-email"]').forEach((el) => {
      el.textContent = email;
    });
  }

  // Build a nav link HTML string, highlighting the active page
  function buildNavLink(href, label, currentPage) {
    const isActive = href === currentPage;
    const baseClasses = 'nav-link font-medium';
    const colorClasses = isActive
      ? 'text-teal-500'
      : 'text-gray-700 hover:text-teal-500';
    return `<a href="${href}" class="${baseClasses} ${colorClasses}">${label}</a>`;
  }

  // Generic navbar auth-state & menu updater for all pages that include this script
  function updateNavbarAuthState() {
    const nav = document.querySelector('nav');
    if (!nav) return;

    const isLoggedIn = hasToken();
    const email = getEmail() || 'Rider';
    const shortName = email.split('@')[0] || 'Rider';
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    // Desktop main menu
    const desktopMenu = nav.querySelector('.hidden.md\\:flex.space-x-8');
    if (desktopMenu) {
      if (isLoggedIn) {
        // Full app navigation when authenticated
        desktopMenu.innerHTML = [
          buildNavLink('index.html', 'Home', currentPage),
          buildNavLink('find-rides.html', 'Find Rides', currentPage),
          buildNavLink('offer-ride.html', 'Offer a Ride', currentPage),
          buildNavLink('how-it-works.html', 'How It Works', currentPage),
          buildNavLink('about.html', 'About', currentPage),
          buildNavLink('safety.html', 'Safety', currentPage),
        ].join('\n');
      } else {
        // Public-only navigation when logged out
        desktopMenu.innerHTML = [
          buildNavLink('index.html', 'Home', currentPage),
          buildNavLink('how-it-works.html', 'How It Works', currentPage),
          buildNavLink('about.html', 'About', currentPage),
          buildNavLink('safety.html', 'Safety', currentPage),
        ].join('\n');
      }
    }

    // Desktop auth area
    const desktopAuth = nav.querySelector('.hidden.md\\:flex.items-center.space-x-4');
    if (desktopAuth) {
      if (isLoggedIn) {
        desktopAuth.innerHTML = `
          <span class="text-teal-600 font-medium">Welcome, ${shortName}!</span>
          <button data-action="logout" class="px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition duration-300">
            Logout
          </button>
        `;
      } else {
        desktopAuth.innerHTML = `
          <a href="login.html" class="px-4 py-2 text-teal-600 font-medium hover:text-teal-800">Login</a>
          <a href="signup.html" class="px-4 py-2 bg-teal-500 text-white rounded-lg font-medium hover:bg-teal-600 transition duration-300">Sign Up</a>
        `;
      }
    }

    // Mobile menu links and auth area
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
      // Rebuild the core nav links in the mobile menu
      if (isLoggedIn) {
        mobileMenu.innerHTML = `
          ${buildNavLink('index.html', 'Home', currentPage).replace('nav-link', 'block py-2')}
          ${buildNavLink('find-rides.html', 'Find Rides', currentPage).replace('nav-link', 'block py-2')}
          ${buildNavLink('offer-ride.html', 'Offer a Ride', currentPage).replace('nav-link', 'block py-2')}
          ${buildNavLink('how-it-works.html', 'How It Works', currentPage).replace('nav-link', 'block py-2')}
          ${buildNavLink('about.html', 'About', currentPage).replace('nav-link', 'block py-2')}
          ${buildNavLink('safety.html', 'Safety', currentPage).replace('nav-link', 'block py-2')}
          <div class="mt-4 flex flex-col space-y-2">
            <button data-action="logout"
              class="px-4 py-2 text-center bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition duration-300">
              Logout
            </button>
          </div>
        `;
      } else {
        mobileMenu.innerHTML = `
          ${buildNavLink('index.html', 'Home', currentPage).replace('nav-link', 'block py-2')}
          ${buildNavLink('how-it-works.html', 'How It Works', currentPage).replace('nav-link', 'block py-2')}
          ${buildNavLink('about.html', 'About', currentPage).replace('nav-link', 'block py-2')}
          ${buildNavLink('safety.html', 'Safety', currentPage).replace('nav-link', 'block py-2')}
          <div class="mt-4 flex flex-col space-y-2">
            <a href="login.html" class="px-4 py-2 text-center text-teal-600 border border-teal-500 rounded-lg font-medium hover:bg-teal-50 transition duration-300">
              Login
            </a>
            <a href="signup.html" class="px-4 py-2 text-center bg-teal-500 text-white rounded-lg font-medium hover:bg-teal-600 transition duration-300">
              Sign Up
            </a>
          </div>
        `;
      }

      // Mobile auth area: look for the login/signup button container pattern (legacy support
      // for pages that still keep the old structure; safe no-op if we've just rebuilt)
      const authContainer = Array.from(mobileMenu.children).find(
        (child) =>
          child.classList &&
          child.className.includes('mt-4') &&
          child.querySelector('a[href="login.html"]')
      );

      if (authContainer) {
        if (isLoggedIn) {
          authContainer.innerHTML = `
            <button data-action="logout"
              class="px-4 py-2 text-center bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition duration-300">
              Logout
            </button>
          `;
        } else {
          authContainer.innerHTML = `
            <a href="login.html" class="px-4 py-2 text-center text-teal-600 border border-teal-500 rounded-lg font-medium hover:bg-teal-50 transition duration-300">
              Login
            </a>
            <a href="signup.html" class="px-4 py-2 text-center bg-teal-500 text-white rounded-lg font-medium hover:bg-teal-600 transition duration-300">
              Sign Up
            </a>
          `;
        }
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!handlePageAccess()) return;
    updateNavbarAuthState();
    wireLogoutButtons();
    updateUserBadges();
  });
})();
