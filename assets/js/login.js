/**
 * 🔐 Login Script - Smart B.Tech Student Portal
 * Handles authentication, loading states, success animations, and toast notifications
 */

(function() {
  'use strict';

  // DOM Elements
  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const rememberMeCheckbox = document.getElementById('rememberMe');
  const togglePasswordButton = document.getElementById('togglePassword');
  const forgotPasswordLink = document.getElementById('forgotPasswordLink');
  const messageBox = document.getElementById('messageBox');
  const roleButtons = document.querySelectorAll('.role-btn');
  const loginBtn = document.getElementById('loginBtn');

  let activeRole = 'student';

  // Demo credentials
  const demoUsers = {
    student: {
      identifier: 'STU1001',
      password: 'student123'
    },
    admin: {
      identifier: 'admin@college.edu',
      password: 'admin123'
    }
  };

  /**
   * Show a message in the message box
   * @param {'success' | 'error'} type
   * @param {string} text
   */
  function showMessage(type, text) {
    messageBox.className = `alert mt-3 ${type === 'success' ? 'alert-success' : 'alert-danger'}`;
    messageBox.textContent = text;
    messageBox.classList.remove('d-none');
  }

  /**
   * Save remembered email to localStorage
   */
  function saveRememberedEmail() {
    if (rememberMeCheckbox.checked) {
      localStorage.setItem('rememberedEmail', emailInput.value.trim());
    } else {
      localStorage.removeItem('rememberedEmail');
    }
  }

  /**
   * Load remembered email from localStorage
   */
  function loadRememberedEmail() {
    const savedEmail = localStorage.getItem('rememberedEmail');
    if (savedEmail) {
      emailInput.value = savedEmail;
      rememberMeCheckbox.checked = true;
    }
  }

  /**
   * Toggle password visibility
   */
  function togglePasswordVisibility() {
    const isPasswordHidden = passwordInput.type === 'password';
    passwordInput.type = isPasswordHidden ? 'text' : 'password';
    const icon = togglePasswordButton.querySelector('i');
    icon.className = isPasswordHidden ? 'fas fa-eye-slash' : 'fas fa-eye';
    togglePasswordButton.setAttribute('aria-label', isPasswordHidden ? 'Hide password' : 'Show password');
  }

  /**
   * Set loading state on the submit button
   * @param {boolean} isLoading
   */
  function setLoading(isLoading) {
    if (isLoading) {
      loginBtn.classList.add('loading');
      loginBtn.disabled = true;
    } else {
      loginBtn.classList.remove('loading');
      loginBtn.disabled = false;
    }
  }

  /**
   * Show success animation after login
   */
  function showSuccessAnimation() {
    // Hide the form
    loginForm.style.display = 'none';
    messageBox.classList.add('d-none');

    // Create success element
    const successDiv = document.createElement('div');
    successDiv.className = 'login-success show';
    successDiv.innerHTML = `
      <div class="success-check">
        <i class="fas fa-check"></i>
      </div>
      <h3>Welcome ${activeRole === 'admin' ? 'Admin' : 'Student'}!</h3>
      <p>You have been signed in successfully. Redirecting to dashboard...</p>
      <div class="btn btn-primary" onclick="window.location.href='dashboard.html'">
        <i class="fas fa-arrow-right"></i> Go to Dashboard
      </div>
    `;

    // Insert after the form
    loginForm.parentNode.insertBefore(successDiv, loginForm.nextSibling);
  }

  // ============================================================
  // Event Listeners
  // ============================================================

  // Role buttons
  roleButtons.forEach((button) => {
    button.addEventListener('click', function() {
      activeRole = this.dataset.role;
      roleButtons.forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-selected', 'false');
      });
      this.classList.add('active');
      this.setAttribute('aria-selected', 'true');

      const placeholderText = activeRole === 'admin'
        ? 'e.g. admin@college.edu'
        : 'e.g. STU1001 or student@college.edu';

      emailInput.placeholder = placeholderText;
      emailInput.value = '';
    });
  });

  // Form submit
  loginForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const enteredValue = emailInput.value.trim();
    const password = passwordInput.value;

    // Validation
    if (!enteredValue || !password) {
      showMessage('error', 'Please enter your student ID or email and password.');
      return;
    }

    const selectedUser = demoUsers[activeRole];

    if (enteredValue === selectedUser.identifier && password === selectedUser.password) {
      // Show loading state
      setLoading(true);

      // Simulate API call delay
      setTimeout(() => {
        setLoading(false);
        saveRememberedEmail();
        showMessage('success', `Welcome ${activeRole === 'admin' ? 'Admin' : 'Student'}!`);

        // Show success toast
        if (typeof Toast !== 'undefined') {
          Toast.show(`Welcome back, ${activeRole === 'admin' ? 'Admin' : 'Student'}!`, 'success');
        }

        // Show success animation and redirect
        showSuccessAnimation();

        // Send notification
        if (typeof sendEmailNotification === 'function') {
          sendEmailNotification({
            recipientEmail: activeRole === 'admin' ? 'admin@college.edu' : enteredValue,
            subject: activeRole === 'admin' ? 'New Admin Login Alert' : 'Login Successful',
            messageText: activeRole === 'admin'
              ? 'A new administrator login was detected in the academic portal.'
              : 'Your student portal login was successful.',
            type: 'login'
          });
        }

        // Auto-redirect after animation
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 2500);
      }, 1200);
    } else {
      showMessage('error', `Invalid ${activeRole} credentials. Please use the demo values shown below the form.`);
    }
  });

  // Toggle password visibility
  togglePasswordButton.addEventListener('click', togglePasswordVisibility);

  // Forgot password link
  forgotPasswordLink.addEventListener('click', function(event) {
    event.preventDefault();
    showMessage('error', 'Password reset will be connected to Firebase later.');
  });

  // Load remembered email on page load
  loadRememberedEmail();
})();