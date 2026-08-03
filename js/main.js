 

 const form = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const toggleEye = document.getElementById('toggleEye');
 
  toggleEye.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';
    toggleEye.textContent = isPassword ? '🙈' : '👁';
  });
 
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
 
    if (!emailInput.value.trim() || !emailInput.checkValidity()) {
      emailInput.classList.add('is-invalid');
      valid = false;
    } else {
      emailInput.classList.remove('is-invalid');
    }
 
    if (!passwordInput.value.trim()) {
      passwordInput.classList.add('is-invalid');
      valid = false;
    } else {
      passwordInput.classList.remove('is-invalid');
    }
 
    if (valid) {
      alert('Signed in successfully (demo).');
    }
  });
 
  emailInput.addEventListener('input', () => {
    if (emailInput.checkValidity()) emailInput.classList.remove('is-invalid');
  });
  passwordInput.addEventListener('input', () => {
    if (passwordInput.value.trim()) passwordInput.classList.remove('is-invalid');
  });