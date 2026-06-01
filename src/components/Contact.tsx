'use client';

import { useState } from 'react';
import type { InquiryFormData } from '@/types';
import { contactInfoItems, interestOptions } from '@/data/contact';

const EMPTY_FORM: InquiryFormData = {
  name: '',
  company: '',
  email: '',
  country: '',
  interest: interestOptions[0],
  message: '',
};

/**
 * Contact section — info panel on the left, inquiry form on the right.
 * Form validation mirrors the original: name + email are required.
 */
export default function Contact() {
  const [form, setForm]       = useState<InquiryFormData>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError]     = useState('');

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError('Please enter your name and email.');
      return;
    }
    setError('');
    setSubmitted(true);
    setForm(EMPTY_FORM);
    // Scroll success message into view
    setTimeout(() => {
      document.getElementById('okMsg')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 50);
  }

  return (
    <section id="contact">
      <div className="wrap">
        <div className="contact-grid">

          {/* Left: contact info */}
          <div className="contact-info reveal">
            <span className="eyebrow">Get In Touch</span>
            <h2>Let&apos;s build a trade partnership.</h2>
            <p>
              Whether you&apos;re a producer ready to reach new markets, a buyer
              sourcing quality supply, or an investor exploring opportunities —
              we&apos;d like to hear from you. Tell us what you need and we&apos;ll
              respond with next steps.
            </p>

            {contactInfoItems.map((item) => (
              <div className="cinfo" key={item.label}>
                <div className="ci">{item.icon}</div>
                <div>
                  <b>{item.label}</b>
                  <span>{item.value}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Right: inquiry form */}
          <div className="form reveal">
            <h3>Business Inquiry Form</h3>
            <p className="fsub">Share a few details and our team will get back to you.</p>

            <div className="frow">
              <div className="field">
                <label htmlFor="f-name">Full Name</label>
                <input
                  type="text" id="f-name" name="name"
                  placeholder="Your name" autoComplete="name"
                  value={form.name} onChange={handleChange}
                />
              </div>
              <div className="field">
                <label htmlFor="f-company">Company</label>
                <input
                  type="text" id="f-company" name="company"
                  placeholder="Company / organization" autoComplete="organization"
                  value={form.company} onChange={handleChange}
                />
              </div>
            </div>

            <div className="frow">
              <div className="field">
                <label htmlFor="f-email">Email</label>
                <input
                  type="email" id="f-email" name="email"
                  placeholder="you@company.com" autoComplete="email"
                  value={form.email} onChange={handleChange}
                />
              </div>
              <div className="field">
                <label htmlFor="f-country">Country / Market</label>
                <input
                  type="text" id="f-country" name="country"
                  placeholder="e.g. United States" autoComplete="country-name"
                  value={form.country} onChange={handleChange}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="f-interest">I&apos;m interested in</label>
              <select id="f-interest" name="interest" value={form.interest} onChange={handleChange}>
                {interestOptions.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="f-msg">Message</label>
              <textarea
                id="f-msg" name="message"
                placeholder="Tell us about your goods, volumes, target markets, or questions…"
                value={form.message} onChange={handleChange}
              />
            </div>

            {error && (
              <p style={{ color: 'var(--green)', fontSize: '0.88rem', marginBottom: 8 }}>
                {error}
              </p>
            )}

            <button className="btn btn-gold" id="submitBtn" onClick={handleSubmit}>
              <span>Send Inquiry →</span>
            </button>

            <p className="form-note">
              By submitting, you agree to be contacted about your inquiry. We respect your privacy.
            </p>

            <div
              className="ok"
              id="okMsg"
              role="status"
              style={{ display: submitted ? 'block' : 'none' }}
            >
              Thank you — your inquiry has been received. Our team will be in touch shortly.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
