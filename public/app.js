(function () {
  const questions = window.AGRIONA_QUESTIONS || [];
  const form = document.getElementById('discoveryForm');
  const questionsContainer = document.getElementById('questionsContainer');
  const progressCountEl = document.getElementById('progressCount');
  const progressPercentEl = document.getElementById('progressPercent');
  const progressFillEl = document.getElementById('progressFill');
  const progressTrackEl = document.getElementById('progressTrack');
  const progressBarWrapper = document.getElementById('progressBarWrapper');
  const formAlert = document.getElementById('formAlert');
  const submitBtn = document.getElementById('submitBtn');
  const btnLabel = submitBtn.querySelector('.btn-label');
  const btnSpinner = submitBtn.querySelector('.btn-spinner');
  const thankYouView = document.getElementById('thankYouView');

  const selectedAnswers = {};

  function renderQuestions() {
    const fragment = document.createDocumentFragment();

    questions.forEach((q) => {
      const card = document.createElement('section');
      card.className = 'card question-card';
      card.id = `question-card-${q.id}`;
      card.setAttribute('aria-labelledby', `question-title-${q.id}`);

      const tag = document.createElement('div');
      tag.className = 'section-tag';
      tag.textContent = `QUESTION ${q.number} · ${q.category}`;

      const title = document.createElement('h2');
      title.className = 'question-title';
      title.id = `question-title-${q.id}`;
      title.textContent = q.question;

      const optionsGrid = document.createElement('div');
      optionsGrid.className = 'options-grid';
      optionsGrid.setAttribute('role', 'radiogroup');
      optionsGrid.setAttribute('aria-labelledby', title.id);

      ['A', 'B', 'C', 'D'].forEach((letter) => {
        const label = document.createElement('label');
        label.className = 'option-item';

        const input = document.createElement('input');
        input.type = 'radio';
        input.name = `q${q.id}`;
        input.value = letter;

        input.addEventListener('change', () => {
          selectedAnswers[`q${q.id}`] = letter;
          card.classList.remove('has-error');
          optionsGrid.querySelectorAll('.option-item').forEach((item) => {
            item.classList.remove('selected');
          });
          label.classList.add('selected');
          updateProgress();
          hideAlert();
        });

        const badge = document.createElement('span');
        badge.className = 'option-badge';
        badge.textContent = letter;

        const text = document.createElement('span');
        text.className = 'option-text';
        text.textContent = q.options[letter];

        label.appendChild(input);
        label.appendChild(badge);
        label.appendChild(text);
        optionsGrid.appendChild(label);
      });

      card.appendChild(tag);
      card.appendChild(title);
      card.appendChild(optionsGrid);
      fragment.appendChild(card);
    });

    questionsContainer.appendChild(fragment);
  }

  function updateProgress() {
    const answeredCount = Object.keys(selectedAnswers).length;
    const total = questions.length;
    const pct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;

    progressCountEl.textContent = `${answeredCount} of ${total} questions answered`;
    progressPercentEl.textContent = `${pct}%`;
    progressFillEl.style.width = `${pct}%`;
    progressTrackEl.setAttribute('aria-valuenow', String(answeredCount));
  }

  function showAlert(message) {
    formAlert.textContent = message;
    formAlert.hidden = false;
  }

  function hideAlert() {
    formAlert.hidden = true;
    formAlert.textContent = '';
  }

  function setLoading(isLoading) {
    submitBtn.disabled = isLoading;
    btnLabel.textContent = isLoading ? 'Submitting...' : 'Submit Assessment';
    btnSpinner.hidden = !isLoading;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    hideAlert();

    document.querySelectorAll('.card.has-error').forEach((el) => el.classList.remove('has-error'));

    const ownerName = document.getElementById('ownerName').value.trim();
    const designation = document.getElementById('designation').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const finalInput = document.getElementById('finalInput').value.trim();

    if (!ownerName) {
      const card = document.querySelector('.respondent-card');
      card.classList.add('has-error');
      showAlert('Please enter Owner / Respondent Name.');
      document.getElementById('ownerName').focus();
      return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      const card = document.querySelector('.respondent-card');
      card.classList.add('has-error');
      showAlert('Please enter a valid Email address.');
      document.getElementById('email').focus();
      return;
    }

    const firstMissing = questions.find((q) => !selectedAnswers[`q${q.id}`]);
    if (firstMissing) {
      const card = document.getElementById(`question-card-${firstMissing.id}`);
      card.classList.add('has-error');
      showAlert(`Please answer Question ${firstMissing.number} before submitting.`);
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ownerName,
          designation,
          email,
          phone,
          answers: selectedAnswers,
          finalInput
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Submission failed. Please try again.');
      }

      form.hidden = true;
      progressBarWrapper.hidden = true;
      thankYouView.hidden = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      showAlert(err.message || 'Unable to submit the form right now.');
    } finally {
      setLoading(false);
    }
  });

  renderQuestions();
  updateProgress();
})();

