// auth.js
// Handles signup and login forms. Exposes window.authHelpers

(function () {
  const TOKEN_KEY = 'auth_token';
  const EMAIL_KEY = 'auth_email';

  function setToken(token, email) {
    localStorage.setItem(TOKEN_KEY, token);
    if (email) localStorage.setItem(EMAIL_KEY, email);
  }

  function removeToken() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(EMAIL_KEY);
  }

  function getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }

  function getEmail() {
    return localStorage.getItem(EMAIL_KEY);
  }

  // Attach form handlers by ID (if those elements exist)
  function attachSignupHandler(formId = 'signup-form') {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = formData.get('name') || '';
      const email = formData.get('email')?.trim();
      const password = formData.get('password');

      if (!email || !password) {
        alert('Please fill email and password');
        return;
      }

      try {
        await window.api.register(email, password, name);
        // Auto login after register and send user to the main home/dashboard
        const loginResp = await window.api.login(email, password);
        if (loginResp.token) {
          setToken(loginResp.token, email);
          window.location.href = 'index.html';
        } else {
          alert('Registered. Please login.');
          window.location.href = 'login.html';
        }
      } catch (err) {
        const msg = err?.body?.error || err.message || 'Registration failed';
        alert(msg);
      }
    });
  }

  function attachLoginHandler(formId = 'login-form') {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const email = formData.get('email')?.trim();
      const password = formData.get('password');
      if (!email || !password) {
        alert('Please fill email and password');
        return;
      }

      try {
        const resp = await window.api.login(email, password);
        if (resp.token) {
          setToken(resp.token, email);
          // Always land on the unified home/dashboard after login
          window.location.href = 'index.html';
        } else {
          alert('Login failed.');
        }
      } catch (err) {
        const msg = err?.body?.error || err.message || 'Login failed';
        alert(msg);
      }
    });
  }

  // Simple logout helper (call from navbar)
  function logout() {
    removeToken();
    window.location.href = 'index.html';
  }

  window.authHelpers = {
    setToken,
    getToken,
    removeToken,
    getEmail,
    attachSignupHandler,
    attachLoginHandler,
    logout,
  };

  // Auto-attach on DOMContentLoaded (safe: functions check elements exist)
  document.addEventListener('DOMContentLoaded', () => {
    attachSignupHandler();
    attachLoginHandler();
  });
})();
