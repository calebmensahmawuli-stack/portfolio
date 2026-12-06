import { useEffect, useRef, useState } from 'react';
import { FORMSPREE_ID } from '../data/contact.js';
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
  const [status, setStatus] = useState('idle');   // idle | sending | sent | error
  const [sentTo, setSentTo] = useState({ name: '', email: '' });
  const fieldRefs = { name: useRef(null), email: useRef(null), message: useRef(null) };
  const sentRef = useRef(null);

  // After sending, move focus to the confirmation so screen-reader users hear it.
  useEffect(() => { if (status === 'sent') sentRef.current?.focus(); }, [status]);

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstBad = ['name', 'email', 'message'].find((k) => found[k]);
    if (firstBad) { fieldRefs[firstBad].current.focus(); return; }

    // The hidden field is only ever filled by bots. Pretend it worked and send nothing.
    if (values._gotcha) { setSentTo({ name: values.name.trim(), email: values.email.trim() }); setValues(EMPTY); setStatus('sent'); return; }

    if (!FORMSPREE_ID) {
      if (import.meta.env?.DEV) console.warn('Contact form: add your Formspree ID in src/data/contact.js');
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          _subject: `Portfolio message from ${values.name.trim()}`,
        }),
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      setSentTo({ name: values.name.trim(), email: values.email.trim() });
      setValues(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-success" role="status" tabIndex={-1} ref={sentRef}>
        <h3>Message sent</h3>
        <p>Thank you, {sentTo.name}. I'll reply to {sentTo.email} as soon as I can.</p>
        <button type="button" className="btn btn--ghost" onClick={() => setStatus('idle')}>Send another message</button>
      </div>
    );
  }

  const sending = status === 'sending';
  const field = (key, label, input) => (
    <div className="field">
      <label htmlFor={`contact-${key}`}>{label} <span className="req">(required)</span></label>
      {input}
      {errors[key] && <p className="field-error" id={`contact-${key}-error`}>{errors[key]}</p>}
    </div>
  );
  const aria = (key) => ({ 'aria-invalid': errors[key] ? 'true' : undefined, 'aria-describedby': errors[key] ? `contact-${key}-error` : undefined });

  return (
    <form className="form" onSubmit={handleSubmit} noValidate aria-label="Contact form">
      {status === 'error' && (
        <div className="form-alert" role="alert">
          Sorry, your message couldn't be sent. Please try again, or email me at{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </div>
      )}

      {field('name', 'Name',
        <input id="contact-name" ref={fieldRefs.name} type="text" autoComplete="name" maxLength={100}
               value={values.name} onChange={set('name')} {...aria('name')} />)}
      {field('email', 'Email',
        <input id="contact-email" ref={fieldRefs.email} type="email" autoComplete="email" maxLength={254}
               value={values.email} onChange={set('email')} {...aria('email')} />)}
      {field('message', 'Message',
        <textarea id="contact-message" ref={fieldRefs.message} rows={6} maxLength={5000}
                  value={values.message} onChange={set('message')} {...aria('message')} />)}

      {/* Spam trap: invisible to people and screen readers, tempting to bots. */}
      <div className="hp" aria-hidden="true">
        <label>Leave this field empty
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" value={values._gotcha} onChange={set('_gotcha')} />
        </label>
      </div>

      <button type="submit" className="btn btn--primary" disabled={sending} aria-busy={sending}>
        {sending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
