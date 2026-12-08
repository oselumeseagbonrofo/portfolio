'use client';

import * as React from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { profile } from '@/content/site';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [status, setStatus] = React.useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = React.useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');

      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'An unexpected error occurred.');
    }
  };

  return (
    <section id="contact" className="pt-12">
      <h2 className="font-display text-2xl font-normal tracking-tight text-foreground">Contact</h2>
      <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">
        For research collaborations, Master&apos;s/PhD opportunities, or questions about my work, email{' '}
        <a href={`mailto:${profile.email}`} className="academic-link font-mono text-[0.9em]">
          {profile.email}
        </a>{' '}
        or send a message below.
      </p>

      <form className="mt-6 max-w-xl space-y-4" onSubmit={handleSubmit} autoComplete="off">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
              disabled={status === 'loading'}
              className="form-field"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-muted-foreground">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              inputMode="email"
              required
              disabled={status === 'loading'}
              className="form-field"
              placeholder="you@institution.edu"
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-muted-foreground">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            autoComplete="off"
            required
            disabled={status === 'loading'}
            className="form-field resize-y"
            placeholder="Write your message…"
          />
        </div>

        <div aria-live="polite" aria-atomic="true">
          {status === 'success' ? (
            <div className="flex items-center gap-2 rounded-md border border-emerald-600/40 bg-emerald-500/10 px-3.5 py-2.5 text-sm text-foreground">
              <CheckCircle2 size={16} className="shrink-0 text-emerald-600" aria-hidden="true" />
              <span>Message sent successfully.</span>
            </div>
          ) : null}

          {status === 'error' ? (
            <div className="flex items-center gap-2 rounded-md border border-destructive/45 bg-destructive/10 px-3.5 py-2.5 text-sm text-foreground">
              <AlertCircle size={16} className="shrink-0 text-destructive" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-65"
        >
          {status === 'loading' ? (
            <>
              <Loader2 size={15} className="animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            'Send message'
          )}
        </button>
      </form>
    </section>
  );
}
