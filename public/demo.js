document.addEventListener('DOMContentLoaded', () => {
  console.log('Demo page loaded, initializing...');

  const emailInput = document.getElementById('emailInput');
  const factorsInput = document.getElementById('factorsInput');
  const generateBtn = document.getElementById('generateBtn');
  const clearBtn = document.getElementById('clearBtn');
  const loading = document.getElementById('loading');
  const error = document.getElementById('error');
  const success = document.getElementById('success');
  const responsesContainer = document.getElementById('responsesContainer');
  const placeholder = document.getElementById('placeholder');

  console.log('Elements found:', {
    emailInput: !!emailInput,
    generateBtn: !!generateBtn,
    clearBtn: !!clearBtn,
    loading: !!loading,
    error: !!error,
    success: !!success,
    responsesContainer: !!responsesContainer,
    placeholder: !!placeholder
  });

  if (!generateBtn) {
    console.error('Generate button not found!');
    return;
  }

  generateBtn.addEventListener('click', async () => {
    console.log('Generate button clicked');
    const email = emailInput.value.trim();
    const factors = factorsInput.value.trim();

    if (!email) {
      showError('Please enter a customer email');
      return;
    }

    generateBtn.disabled = true;
    loading.style.display = 'block';
    error.style.display = 'none';
    success.style.display = 'none';
    responsesContainer.innerHTML = '';
    placeholder.style.display = 'block';

    try {
      console.log('Sending email to API:', email, 'Factors:', factors);
      const response = await fetch('/api/demo/generate-response', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, factors })
      });

      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);

      if (!response.ok) {
        throw new Error(data.error || data.message || 'Failed to generate responses');
      }

      if (!data.success) {
        throw new Error(data.error || 'API returned unsuccessful response');
      }

      displayResponses(data.suggestions);
      success.style.display = 'block';
      placeholder.style.display = 'none';
    } catch (err) {
      console.error('Error:', err);
      showError('Error: ' + err.message);
    } finally {
      generateBtn.disabled = false;
      loading.style.display = 'none';
    }
  });

  clearBtn.addEventListener('click', () => {
    console.log('Clear button clicked');
    emailInput.value = '';
    factorsInput.value = '';
    responsesContainer.innerHTML = '';
    error.style.display = 'none';
    success.style.display = 'none';
    placeholder.style.display = 'block';
    emailInput.focus();
  });

  function displayResponses(responses) {
    console.log('Displaying responses:', responses);

    // Filter to only numbered response options (1., 2., 3., etc.)
    const filteredResponses = responses.filter(response => {
      const trimmed = response.trim();
      return /^\d+\.\s/.test(trimmed);
    });

    responsesContainer.innerHTML = filteredResponses
      .map((response, index) => {
        if (!response.trim()) return '';
        return `
          <div class="response-item">
            <div class="response-label">Option ${index + 1}</div>
            <div class="response-text">${response.replace(/^\d+\.\s*/, '')}</div>
          </div>
        `;
      })
      .filter(item => item !== '')
      .join('');
  }

  function showError(message) {
    console.log('Showing error:', message);
    error.textContent = message;
    error.style.display = 'block';
    responsesContainer.innerHTML = '';
    placeholder.style.display = 'block';
  }

  // Focus on email input on load
  emailInput.focus();
  console.log('Demo initialized successfully');
});
