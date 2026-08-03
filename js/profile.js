document.addEventListener('DOMContentLoaded', () => {
const form = document.getElementById('profileForm');
const cancelBtn = document.getElementById('cancelBtn');

 const inputs = {
    firstName: document.getElementById('firstName'),
    lastName: document.getElementById('lastName'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    location: document.getElementById('location'),
    jobTitle: document.getElementById('jobTitle'),
    bio: document.getElementById('bio'),
};
const loadProfileData = () => {
    const savedData = localStorage.getItem('userProfileData');
    if (savedData) {
    try {
        const formData = JSON.parse(savedData);
        
        Object.keys(inputs).forEach((key) => {
        if (formData[key] !== undefined && inputs[key]) {
            inputs[key].value = formData[key];
        }
        });
    } catch (error) {
        console.error('Error parsing stored profile data:', error);
    }
    }
  };
  loadProfileData();
  form.addEventListener('submit', (event) => {
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    } else {
      event.preventDefault();
    const formData = {
        firstName: inputs.firstName.value.trim(),
        lastName: inputs.lastName.value.trim(),
        email: inputs.email.value.trim(),
        phone: inputs.phone.value.trim(),
        location: inputs.location.value.trim(),
        jobTitle: inputs.jobTitle.value.trim(),
        bio: inputs.bio.value.trim(),
    };

      localStorage.setItem('userProfileData', JSON.stringify(formData));

      console.log('Saved to localStorage:', formData);
      alert('Profile saved to local storage successfully!');
    }

    form.classList.add('was-validated');
  });
  cancelBtn.addEventListener('click', () => {
    form.reset();
    form.classList.remove('was-validated');
    loadProfileData();
  });
});