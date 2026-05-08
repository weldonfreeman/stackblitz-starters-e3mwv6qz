console.log('Hello!');











function showSurvey() {
  const survey = document.getElementById('survey');

  if (survey) {
    survey.scrollIntoView({
      behavior: 'smooth'
    });
  }
}

const form = document.getElementById('surveyForm');

if (form) {

  // MULTI STEP FORM
  const formSteps = Array.from(
    document.querySelectorAll('.form-step')
  );

  let currentStep = 0;

  function showStep(step) {
    formSteps.forEach((stepDiv, index) => {
      stepDiv.classList.toggle(
        'active',
        index === step
      );
    });
  }

  // NEXT BUTTONS
  document.querySelectorAll('.next-btn')
    .forEach(btn => {

      btn.addEventListener('click', () => {

        if (currentStep < formSteps.length - 1) {
          currentStep++;

          showStep(currentStep);
        }

      });

    });

  // PREVIOUS BUTTONS
  document.querySelectorAll('.prev-btn')
    .forEach(btn => {

      btn.addEventListener('click', () => {

        if (currentStep > 0) {
          currentStep--;

          showStep(currentStep);
        }

      });

    });

  // FORM SUBMIT
  form.addEventListener('submit', function(e) {

    e.preventDefault();

    const confirmation =
      document.getElementById('confirmation');

    confirmation.style.display = 'block';

    form.reset();

    currentStep = 0;

    if (formSteps.length > 0) {
      showStep(currentStep);
    }

  });

  if (formSteps.length > 0) {
    showStep(currentStep);
  }

}