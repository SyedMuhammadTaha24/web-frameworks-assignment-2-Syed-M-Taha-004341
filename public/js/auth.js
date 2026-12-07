const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const messageEl = document.getElementById('message');

if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();
    messageEl.textContent = data.message;
    if (res.ok) {
      setTimeout(() => {
        window.location.href = '/login';
      }, 800);
    }
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    messageEl.textContent = data.message;
    if (res.ok) {
      window.location.href = '/dashboard';
    }
  });
}