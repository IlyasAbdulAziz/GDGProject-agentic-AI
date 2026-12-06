import { useState } from 'react';
import { subscribeNewsletter } from '../../services/coffeaApi';
import newsletterBeansImg from '../../assets/newsletter-beans.png';
import mailIcon from '../../assets/icon-mail.svg';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !trimmed.includes('@')) {
      setStatus('error');
      setFeedback('Masukkan alamat email yang valid.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const res = await subscribeNewsletter(trimmed);
      setStatus('success');
      setFeedback(
        res.message || 'Terima kasih! Kode diskon 15% telah dikirim ke email kamu.'
      );
      setEmail('');
    } catch (err) {
      setStatus('error');
      setFeedback(err.message || 'Gagal mendaftar newsletter.');
    }
  };

  return (
    <section
      id="newsletter"
      aria-label="Berlangganan newsletter Coffea"
      className="relative overflow-hidden bg-cream-strip py-16 lg:py-20"
    >
      <img
        src={newsletterBeansImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden h-full w-80 object-cover opacity-85 lg:block"
      />
      <img
        src={newsletterBeansImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-80 rotate-180 -scale-y-100 object-cover opacity-85 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
        <h2 className="font-ui text-section-title font-semibold text-espresso-dark">
          Join in and get 15% off!
        </h2>
        <p className="mt-2 font-ui text-ui-base font-medium text-espresso-dark">
          Subscribe to our newsletter and get 15% off discount code.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
        >
          <label className="flex flex-1 items-center gap-3 rounded-pill bg-surface-ivory px-6 py-3">
            <img src={mailIcon} alt="" aria-hidden="true" className="h-6 w-6 shrink-0" />
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email address"
              aria-label="Email address"
              disabled={status === 'submitting'}
              className="w-full bg-transparent font-ui text-ui-base font-medium text-espresso-dark placeholder:font-semibold placeholder:text-espresso-dark focus:outline-none"
            />
          </label>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="cursor-pointer rounded-pill bg-espresso-dark px-7 py-3 font-ui text-ui-base font-semibold text-surface-ivory transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
          >
            {status === 'submitting' ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>

        {feedback && (
          <p
            role={status === 'error' ? 'alert' : 'status'}
            className={`mt-4 font-ui text-sm font-medium ${
              status === 'error' ? 'text-roast-deep' : 'text-espresso-dark'
            }`}
          >
            {feedback}
          </p>
        )}
      </div>
    </section>
  );
}
