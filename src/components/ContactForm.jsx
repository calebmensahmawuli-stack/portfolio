
import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { site } from '../data/content.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { name: '', email: '', message: '', _gotcha: '' };

function validate(v) {
  const errors = {};

  if (!v.name.trim()) errors.name = 'Enter your name.';
  if (!EMAIL_RE.test(v.email.trim())) errors.email = 'Enter a valid email address.';
  if (v.message.trim().length < 10) errors.message = 'Write at least 10 characters.';

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [sentTo, setSentTo] = useState({ name: '', email: '' });

  const fieldRefs = {
    name: useRef(null),
    email: useRef(null),
    message: useRef(null)
  };

  const sentRef = useRef(null);

  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus();
  }, [status]);

  const set = (key) => (e) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();

    const found = validate(values);
    setErrors(found);

    const firstBad = ['name', 'email', 'message'].find((k) => found[k]);

    if (firstBad) {
      fieldRefs[firstBad].current.focus();
      return;
    }

    // Spam protection
    if (values._gotcha) {
      setSentTo({
        name: values.name.trim(),
        email: values.email.trim()
      });
      setValues(EMPTY);
      setStatus('sent');
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error('EmailJS configuration is missing.');
      setStatus('error');
      return;
    }

    setStatus('sending');

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          user_name: values.name.trim(),
          user_email: values.email.trim(),
          message: values.message.trim(),
          subject: `Portfolio message from ${values.name.trim()}`,
          reply_to: values.email.trim()
        },
        {
          publicKey: publicKey
        }
      );

      setSentTo({
        name: values.name.trim(),
        email: values.email.trim()
      });

      setValues(EMPTY);
      setErrors({});
      setStatus('sent');

    } catch (error) {
      console.error('EmailJS error:', error);
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div
        className="form-success"
        role="status"
        tabIndex={-1}
        ref={sentRef}
      >
        <h3>Message sent</h3>

        <p>
          Thank you, {sentTo.name}.
          I'll reply to {sentTo.email} as soon as I can.
        </p>

        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => setStatus('idle')}
        >
          Send another message
        </button>
      </div>
    );
  }

  const sending = status === 'sending';

  const field = (key, label, input) => (
    <div className="field">
      <label htmlFor={`contact-${key}`}>
        {label} <span className="req">(required)</span>
      </label>

      {input}

      {errors[key] && (
        <p className="field-error" id={`contact-${key}-error`}>
          {errors[key]}
        </p>
      )}
    </div>
  );

  const aria = (key) => ({
    'aria-invalid': errors[key] ? 'true' : undefined,
    'aria-describedby': errors[key]
      ? `contact-${key}-error`
      : undefined
  });

  return (
    <form
      className="form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact form"
    >
      {status === 'error' && (
        <div className="form-alert" role="alert">
          Sorry, your message couldn't be sent. Please try again,
          or email me at{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </div>
      )}

      {field(
        'name',
        'Name',
        <input
          id="contact-name"
          ref={fieldRefs.name}
          type="text"
          autoComplete="name"
          maxLength={100}
          value={values.name}
          onChange={set('name')}
          {...aria('name')}
        />
      )}

      {field(
        'email',
        'Email',
        <input
          id="contact-email"
          ref={fieldRefs.email}
          type="email"
          autoComplete="email"
          maxLength={254}
          value={values.email}
          onChange={set('email')}
          {...aria('email')}
        />
      )}

      {field(
        'message',
        'Message',
        <textarea
          id="contact-message"
          ref={fieldRefs.message}
          rows={6}
          maxLength={5000}
          value={values.message}
          onChange={set('message')}
          {...aria('message')}
        />
      )}

      {/* Spam protection field */}
      <div className="hp" aria-hidden="true">
        <label>
          Leave this field empty
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            value={values._gotcha}
            onChange={set('_gotcha')}
          />
        </label>
      </div>

      <button
        type="submit"
        className="btn btn--primary"
        disabled={sending}
        aria-busy={sending}
      >
        {sending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
