/**
 * Contact form submission service.
 *
 * Currently operates in local validation + mailto-handoff mode because
 * no external backend / EmailJS / Formspree endpoint is configured yet.
 *
 * To enable direct form submission later:
 * 1. Add VITE_FORMSPREE_ENDPOINT in `.env` (or replace with EmailJS).
 * 2. Check `import.meta.env.VITE_FORMSPREE_ENDPOINT` below and POST JSON.
 */

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';

export function validateContactForm({ name, email, subject, message }) {
  const errors = {};

  if (!name.trim() || name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject.trim() || subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject.';
  }

  if (!message.trim() || message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}

export async function submitContactInquiry(payload) {
  if (FORMSPREE_ENDPOINT) {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error('Unable to send message through the configured form endpoint.');
    }

    return {
      mode: 'api',
      message: 'Your message has been delivered successfully. Thank you for reaching out!'
    };
  }

  // Honest integration point: never pretend a backend email was sent when none is connected.
  return {
    mode: 'handoff',
    message:
      'Form validation passed! No backend mail service is connected yet — please use the "Open in Email App" button below or email maitri.thakkar1810@gmail.com directly.'
  };
}
