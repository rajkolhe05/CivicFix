// TODO: Replace with your actual Render URL for production (e.g., 'https://your-backend-app.onrender.com')
const API_BASE_URL = 'https://sirrbackend.onrender.com';

// Setup Initial DB structure if it doesn't exist
if (!localStorage.getItem('sirr_users')) {
  localStorage.setItem('sirr_users', JSON.stringify([
    { email: 'admin@sirr.gov', password: 'admin', role: 'admin', name: 'Super Admin' }
  ]));
}
if (!localStorage.getItem('sirr_complaints')) {
  localStorage.setItem('sirr_complaints', JSON.stringify([]));
}

function logout() {
  localStorage.clear();
  window.location.href = 'index.html';
}

document.addEventListener('DOMContentLoaded', () => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const role = localStorage.getItem('role');

  const navLogin = document.getElementById('navLogin');
  const navLogout = document.getElementById('navLogout');

  if (navLogin && navLogout) {
    if (isLoggedIn) {
      navLogin.style.display = 'none';
      navLogout.style.display = 'inline-block';
    } else {
      navLogin.style.display = 'inline-block';
      navLogout.style.display = 'none';
    }
  }

  // Admin Page Protection
  if (window.location.pathname.includes('admin.html')) {
    if (role !== 'admin') {
      alert('Access Denied: You do not have admin privileges.');
      window.location.href = isLoggedIn ? 'report.html' : 'login.html';
    }
  }
});
