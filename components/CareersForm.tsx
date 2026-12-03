// @ts-nocheck
'use client';


import React, { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface CareersFormProps {
  title?: string;
}

const MAX_RESUME_BYTES = 10 * 1024 * 1024; // 10 MB

const CareersForm: React.FC<CareersFormProps> = ({ title }) => {
  const formRef = useRef<HTMLFormElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const isAe = pathname === '/ae' || Boolean(pathname?.startsWith('/ae/'));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState('');
  const [status, setStatus] = useState<{
    type: 'idle' | 'success' | 'error';
    message: string;
  }>({ type: 'idle', message: '' });

  useEffect(() => {
    if (formRef.current) {
      const fields = formRef.current.querySelectorAll('input, textarea, select');
      const handleFocus = (e: Event) => {
        const field = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
        field.closest('label')?.classList.add('active');
      };
      const handleBlur = (e: Event) => {
        const field = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
        field.closest('label')?.classList.toggle('active', Boolean(field.value) && field.value !== '');
      };

      fields.forEach((field) => {
        field.addEventListener('focus', handleFocus);
        field.addEventListener('blur', handleBlur);
        field.addEventListener('change', handleBlur);
      });

      return () => {
        fields.forEach((field) => {
          field.removeEventListener('focus', handleFocus);
          field.removeEventListener('blur', handleBlur);
          field.removeEventListener('change', handleBlur);
        });
      };
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setSelectedFileName(file ? file.name : '');
    if (status.type === 'error') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const resume = formData.get('resume');

    if (!(resume instanceof File) || resume.size === 0) {
      setStatus({
        type: 'error',
        message: 'Please attach your resume (PDF, DOC, or DOCX).',
      });
      return;
    }

    if (resume.size > MAX_RESUME_BYTES) {
      setStatus({
        type: 'error',
        message: 'Resume file size must be 10 MB or less.',
      });
      return;
    }

    formData.append('sourcePath', pathname || '/careers/');

    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch('/api/careers/', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus({
          type: 'error',
          message:
            data.error ||
            'Unable to submit your application right now. Please email hr@theimpulsedigital.com.',
        });
        setIsSubmitting(false);
        return;
      }

      setStatus({
        type: 'success',
        message:
          data.message ||
          'Thank you! Your application has been sent to our HR team.',
      });
      form.reset();
      setSelectedFileName('');
      form.querySelectorAll('label.active').forEach((label) => {
        label.classList.remove('active');
      });

      const thankYouUrl = isAe ? '/ae/thank-you/' : '/thank-you/';
      router.push(thankYouUrl);
      return;
    } catch {
      setStatus({
        type: 'error',
        message:
          'Network error while submitting your application. Please try again or email hr@theimpulsedigital.com.',
      });
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-form" className="contact glass-panel">
      <div className="container" style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
        <div className="contact-left" style={{ flex: '1 1 400px', position: 'relative', overflow: 'visible' }}>
          <h2 className="section-heading split-text" style={{ position: 'relative', zIndex: 1 }} dangerouslySetInnerHTML={{ __html: title || "Join the<br>team." }}>
          </h2>
          <div className="contact-details" style={{ marginTop: '3rem', position: 'relative', zIndex: 1 }}>
            <a href={isAe ? "tel:+97145276816" : "tel:+919769285224"} className="contact-channel">
              <div className="contact-channel-icon">
                <i className="fas fa-phone"></i>
              </div>
              <div className="contact-channel-body">
                <span className="contact-channel-label">Call us</span>
                <span className="contact-channel-value">{isAe ? "+97145276816" : "+91-9769285224"}</span>
              </div>
              <div className="contact-channel-arrow"><i className="fas fa-arrow-right"></i></div>
            </a>
            <a href="mailto:hr@theimpulsedigital.com" className="contact-channel">
              <div className="contact-channel-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <div className="contact-channel-body">
                <span className="contact-channel-label">Email HR</span>
                <span className="contact-channel-value">hr@theimpulsedigital.com</span>
              </div>
              <div className="contact-channel-arrow"><i className="fas fa-arrow-right"></i></div>
            </a>
          </div>
        </div>
        <div className="contact-right contact-page" style={{ flex: '1 1 500px' }}>
            <form
              className="contact-shell-form"
              method="POST"
              action="/api/careers/"
              encType="multipart/form-data"
              onSubmit={handleSubmit}
              ref={formRef}
            >
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
              />
              <div className="contact-form-grid">
                <label>
                  <span>Your name <span style={{color: '#ff4d4d'}}>*</span></span>
                  <input type="text" name="name" autoComplete="name" required />
                </label>
                <label>
                  <span>Email <span style={{color: '#ff4d4d'}}>*</span></span>
                  <input type="email" name="email" autoComplete="email" required />
                </label>
                <label>
                  <span>Phone number <span style={{color: '#ff4d4d'}}>*</span></span>
                  <input type="tel" name="phone" autoComplete="tel" required />
                </label>
                <label>
                  <span>Select position <span style={{color: '#ff4d4d'}}>*</span></span>
                  <select name="position" required defaultValue="">
                    <option value="" disabled></option>
                    <option value="account-manager">Account Manager</option>
                    <option value="digital-marketing-manager">Digital Marketing Manager</option>
                    <option value="hr-executive">HR Executive</option>
                    <option value="social-media-intern">Social Media Intern</option>
                    <option value="seo-executive">SEO Executive</option>
                    <option value="general-application">Other / General Application</option>
                  </select>
                </label>
              </div>
              <label className="contact-message-field">
                <span>Message (Optional)</span>
                <textarea name="message" rows={5}></textarea>
              </label>
              <label className="contact-upload-field">
                <span>Attach your resume <span style={{color: '#ff4d4d'}}>*</span></span>
                <input
                  type="file"
                  name="resume"
                  required
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                />
                <strong>
                  {selectedFileName
                    ? `Selected: ${selectedFileName}`
                    : 'Have your resume ready? Attach it here.'}
                </strong>
                <em>Accepted formats: PDF, DOC, DOCX (Max 10 MB)</em>
              </label>
              {status.type !== 'idle' && (
                <div
                  role={status.type === 'error' ? 'alert' : 'status'}
                  style={{
                    marginTop: '1rem',
                    padding: '0.9rem 1.1rem',
                    borderRadius: '8px',
                    fontSize: '0.95rem',
                    lineHeight: 1.5,
                    background:
                      status.type === 'success'
                        ? 'rgba(34, 197, 94, 0.14)'
                        : 'rgba(239, 68, 68, 0.14)',
                    border:
                      status.type === 'success'
                        ? '1px solid rgba(34, 197, 94, 0.45)'
                        : '1px solid rgba(239, 68, 68, 0.45)',
                    color: status.type === 'success' ? '#bbf7d0' : '#fecaca',
                  }}
                >
                  {status.message}
                </div>
              )}
              <button
                type="submit"
                className="contact-submit"
                disabled={isSubmitting}
                style={isSubmitting ? { opacity: 0.7, cursor: 'not-allowed' } : undefined}
              >
                <span>{isSubmitting ? 'Submitting Application...' : 'Submit Application'}</span>
              </button>
            </form>
        </div>
      </div>
    </section>
  );
};

export default CareersForm;
