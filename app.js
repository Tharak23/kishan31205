(function () {
  const formKey = 'registrationFormData';

  const form = document.getElementById('registration-form');
  const fullName = document.getElementById('fullName');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirmPassword');
  const submitButton = document.getElementById('submitButton');
  const clearButton = document.getElementById('clearButton');
  const formMessage = document.getElementById('formMessage');

  function setError(input, message) {
    const errorEl = document.querySelector(`.error[data-error-for="${input.id}"]`);
    if (errorEl) errorEl.textContent = message || '';
  }

  function clearErrors() {
    document.querySelectorAll('.error').forEach(el => (el.textContent = ''));
  }

  function validate() {
    clearErrors();
    let ok = true;

    if (!fullName.value.trim()) {
      setError(fullName, 'Full name is required');
      ok = false;
    }

    if (!email.value.trim()) {
      setError(email, 'Email is required');
      ok = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      setError(email, 'Enter a valid email');
      ok = false;
    }

    if (!password.value) {
      setError(password, 'Password is required');
      ok = false;
    } else if (password.value.length < 6) {
      setError(password, 'At least 6 characters');
      ok = false;
    }

    if (confirmPassword.value !== password.value) {
      setError(confirmPassword, 'Passwords do not match');
      ok = false;
    }

    return ok;
  }

  function saveToLocalStorage() {
    const data = {
      fullName: fullName.value,
      email: email.value,
      // Do not store passwords in localStorage in real apps
      savedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(formKey, JSON.stringify(data));
    } catch (_) {}
  }

  function loadFromLocalStorage() {
    try {
      const raw = localStorage.getItem(formKey);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.fullName) fullName.value = data.fullName;
      if (data.email) email.value = data.email;
    } catch (_) {}
  }

  function clearLocalStorage() {
    try { localStorage.removeItem(formKey); } catch (_) {}
  }

  function setMessage(text) {
    formMessage.textContent = text || '';
  }

  form.addEventListener('input', () => {
    saveToLocalStorage();
    setMessage('');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    setMessage('');

    if (!validate()) return;

    submitButton.disabled = true;

    // Simulate local registration
    setTimeout(() => {
      saveToLocalStorage();
      setMessage('Registered locally. Data saved on this device.');
      form.reset();
      submitButton.disabled = false;
    }, 500);
  });

  clearButton.addEventListener('click', () => {
    clearLocalStorage();
    form.reset();
    clearErrors();
    setMessage('Saved data cleared.');
  });

  loadFromLocalStorage();
})();



