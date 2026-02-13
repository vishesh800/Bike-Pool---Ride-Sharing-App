// api.js
// Pure frontend demo auth using browser storage (no backend or database required).

(function () {
  const USERS_KEY = 'bp_demo_users';

  function loadUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  async function register(email, password, name) {
    const users = loadUsers();

    if (!email || !password) {
      const err = new Error('Email and password are required');
      err.status = 400;
      throw err;
    }

    if (users.find((u) => u.email === email)) {
      const err = new Error('Email already exists in demo storage');
      err.status = 400;
      throw err;
    }

    const user = {
      id: Date.now(),
      email,
      name: name || email.split('@')[0],
      password, // plain text for demo purposes only
    };

    users.push(user);
    saveUsers(users);

    return { message: 'User registered in demo storage' };
  }

  async function login(email, password) {
    const users = loadUsers();

    if (!email || !password) {
      const err = new Error('Email and password are required');
      err.status = 400;
      throw err;
    }

    const user = users.find((u) => u.email === email);
    if (!user || user.password !== password) {
      const err = new Error('Invalid email or password');
      err.status = 401;
      throw err;
    }

    const token = `demo-${user.id}-${Date.now()}`;

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }

  async function profile(token) {
    if (!token) {
      const err = new Error('No token');
      err.status = 401;
      throw err;
    }
    return { message: 'Demo profile', token };
  }

  window.api = { register, login, profile };
})();
