const tbody = document.getElementById('usersTableBody');
const errorMsg = document.getElementById('errorMsg');

async function loadUsers() {
  const res = await fetch('/api/users');
  const data = await res.json();

  if (!res.ok) {
    errorMsg.textContent = data.message || 'Access denied';
    return;
  }

  tbody.innerHTML = data.users
    .map(
      (u) => `
      <tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.role}</td>
        <td>${new Date(u.createdAt).toLocaleString()}</td>
      </tr>
    `
    )
    .join('');
}

loadUsers();