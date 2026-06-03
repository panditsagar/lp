document.addEventListener('DOMContentLoaded', () => {

  const modal = document.getElementById('applyModal');
  const triggerBtns = document.querySelectorAll('.trigger-modal-btn');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const form = document.getElementById('applyForm');
  const formContainer = document.getElementById('formContainer');
  const successMessage = document.getElementById('successMessage');

  // Open modal handler
  const openModal = () => {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden'; // Lock background scrolling
    resetForm();
  };

  // Close modal handler
  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = ''; // Unlock background scrolling
  };

  triggerBtns.forEach(btn => btn.addEventListener('click', openModal));
  closeModalBtn.addEventListener('click', closeModal);

  // Close modal by clicking the backdrop overlay
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Handle Form submit validation and completion
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      // Collect data values
      const formData = {
        name: document.getElementById('fullName').value.trim(),
        email: document.getElementById('email').value.trim(),
        company: document.getElementById('businessName').value.trim(),
        bottlenecks: document.getElementById('bottlenecks').value.trim()
      };

      console.log('Strategy Inquiry Submitted:', formData);

      // Simulate a submission progress trigger
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Submitting...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Hide standard inputs and display checkmark confirmation box
        formContainer.style.display = 'none';
        successMessage.style.display = 'block';
      }, 800);
    });
  }

  // Reset modal state
  const resetForm = () => {
    if (form) {
      form.reset();
    }
    formContainer.style.display = 'block';
    successMessage.style.display = 'none';
  };

});
