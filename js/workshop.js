const registrationForm = document.getElementById('workshopRegistrationForm');
const registrationStatus = document.getElementById('registrationStatus');

registrationForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!registrationForm.reportValidity()) return;

  const name = registrationForm.elements.namedItem('name').value.trim();
  registrationStatus.textContent = `Thanks, ${name}! You have successfully registered for the workshop. A confirmation email will be sent to you shortly.`;
  registrationForm.reset();
});
