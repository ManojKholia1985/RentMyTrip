// Smooth scroll for navbar links
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: 'smooth'
      });
    }
  });
});

// Form submission with simple validation and Formspree integration
const form = document.getElementById('bookingForm');
const statusBox = document.getElementById('formStatus');

if (form) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    statusBox.textContent = '';
    statusBox.className = 'form-status';

    // Check at least one service selected
    const services = [...form.querySelectorAll('input[name="services"]:checked')];
    if (services.length === 0) {
      statusBox.textContent = 'Please select at least one service.';
      statusBox.classList.add('error');
      return;
    }

    // Simple date validation
    const checkin = form.checkin.value;
    const checkout = form.checkout.value;
    if (checkin && checkout && checkin > checkout) {
      statusBox.textContent = 'End date must be after start date.';
      statusBox.classList.add('error');
      return;
    }

    // Send data to Formspree
    const formData = new FormData(form);

    try {
      statusBox.textContent = 'Submitting your request...';
      const response = await fetch(form.action, {
        method: form.method,
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        form.reset();
        statusBox.textContent = 'Thank you! Your booking request has been sent.';
        statusBox.classList.add('success');
      } else {
        statusBox.textContent = 'Something went wrong. Please try again later.';
        statusBox.classList.add('error');
      }
    } catch (err) {
      statusBox.textContent = 'Network error. Please check your connection.';
      statusBox.classList.add('error');
    }
  });
}
