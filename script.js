const tabPatient = document.getElementById('tab-patient');
  const tabDoctor = document.getElementById('tab-doctor');
  const banner = document.getElementById('doctor-banner');
  const nameField = document.getElementById('full-name');
  const emailField = document.getElementById('work-email');
  const nextBtn = document.getElementById('next-btn');

  function setRole(role){
    if(role === 'doctor'){
      tabDoctor.classList.add('active');
      tabPatient.classList.remove('active');
      banner.style.display = 'block';
      nameField.placeholder = "Dr. Nkeme' Fotso";
      emailField.placeholder = 'doctor@hospital.com';
    } else {
      tabPatient.classList.add('active');
      tabDoctor.classList.remove('active');
      banner.style.display = 'none';
      nameField.placeholder = 'Jane Doe';
      emailField.placeholder = 'you@example.com';
    }
  }

  tabPatient.addEventListener('click', () => setRole('patient'));
  tabDoctor.addEventListener('click', () => setRole('doctor'));

  nextBtn.addEventListener('click', () => {
    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const phone = document.getElementById('phone').value.trim();
    if(!name || !email || !phone){
      alert('Please fill in all fields to continue.');
      return;
    }
    alert('Account details captured. Continuing to the next step...');
  });

  // default state: doctor tab active, banner visible
  setRole('doctor');
