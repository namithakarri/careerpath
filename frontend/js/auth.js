/**
 * CareerPath - Authentication Logic
 * Login, Registration & Demo Credentials Auto-Fill
 */

document.addEventListener('DOMContentLoaded', () => {
  initLoginForm();
  initRegisterForm();
  initDemoCredentials();
});

function initLoginForm() {
  const loginForm = document.getElementById('login-form');
  if (!loginForm) return;

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const submitBtn = loginForm.querySelector('button[type="submit"]');

    try {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Signing In...';

      const res = await window.api.post('/auth/login', { email, password });
      if (res.success) {
        window.api.setAuth(res.token, res.user);
        window.showToast('Login successful! Redirecting...', 'success');

        setTimeout(() => {
          if (res.user.role === 'ADMIN' || res.user.role === 'CONTENT_MANAGER') {
            window.location.href = '/pages/admin.html';
          } else {
            window.location.href = '/pages/dashboard.html';
          }
        }, 800);
      }
    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Sign In <i class="fa-solid fa-arrow-right"></i>';
    }
  });
}

function initRegisterForm() {
  const registerForm = document.getElementById('register-form');
  if (!registerForm) return;

  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const full_name = document.getElementById('full_name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const qualification_id = document.getElementById('qualification_id') ? document.getElementById('qualification_id').value : 1;
    const experience_level = document.getElementById('experience_level') ? document.getElementById('experience_level').value : 'Fresher';
    const role = document.getElementById('role_select') ? document.getElementById('role_select').value : 'STUDENT';
    const submitBtn = registerForm.querySelector('button[type="submit"]');

    try {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Creating Account...';

      const res = await window.api.post('/auth/register', {
        full_name,
        email,
        password,
        role,
        current_qualification_id: qualification_id,
        experience_level
      });

      if (res.success) {
        window.api.setAuth(res.token, res.user);
        window.showToast('Registration successful! Welcome to CareerPath.', 'success');

        setTimeout(() => {
          if (role === 'ADMIN') {
            window.location.href = '/pages/admin.html';
          } else {
            window.location.href = '/pages/dashboard.html';
          }
        }, 800);
      }
    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Create Account <i class="fa-solid fa-arrow-right"></i>';
    }
  });
}

function initDemoCredentials() {
  const studentBtn = document.getElementById('demo-student-btn');
  const adminBtn = document.getElementById('demo-admin-btn');

  if (studentBtn) {
    studentBtn.addEventListener('click', () => {
      const emailInput = document.getElementById('email');
      const passInput = document.getElementById('password');
      if (emailInput && passInput) {
        emailInput.value = 'student@careerpath.demo';
        passInput.value = 'student123';
        window.showToast('Demo Student credentials loaded! Click Sign In.', 'info');
      }
    });
  }

  if (adminBtn) {
    adminBtn.addEventListener('click', () => {
      const emailInput = document.getElementById('email');
      const passInput = document.getElementById('password');
      if (emailInput && passInput) {
        emailInput.value = 'admin@careerpath.demo';
        passInput.value = 'admin123';
        window.showToast('Demo Admin credentials loaded! Click Sign In.', 'info');
      }
    });
  }
}
