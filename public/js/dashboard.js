const profileEl = document.getElementById('profile');
const adminLinkContainer = document.getElementById('adminLinkContainer');
const logoutBtn = document.getElementById('logoutBtn');

async function loadProfile() {
  const res = await fetch('/api/users/me');
  if (!res.ok) {
    window.location.href = '/login';
    return;
  }

  const { user } = await res.json();
  profileEl.innerHTML = `
    <p><strong>Name:</strong> ${user.name}</p>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Role:</strong> ${user.role}</p>
  `;

  if (user.role === 'admin') {
    adminLinkContainer.innerHTML = `<p><a href="/admin">View All Registered Users (Admin)</a></p>`;
  }
}

logoutBtn.addEventListener('click', async () => {
  await fetch('/api/auth/logout', { method: 'POST' });
  window.location.href = '/login';
});

loadProfile();