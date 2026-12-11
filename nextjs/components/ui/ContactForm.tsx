'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you. We will write within a week with a date to walk the plot.';
const INVALID = 'Please add your name, an email address and the address of the plot.';

/**
 * The enquiry form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive enquiries, post `new FormData(form)` to your endpoint (Formspree or similar) inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const value = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | null)?.value.trim() ?? '';
    const email = form.elements.namedItem('email') as HTMLInputElement | null;
    const ok = ['name', 'email', 'plot'].every(value) && !!email?.checkValidity();
    setStatus(ok ? SENT : INVALID);
    if (ok) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="m-block ct__form" action="#" method="post" noValidate onSubmit={submit}>
      <h2 className="m-text-3" id="ct-title">Bring us a plot</h2>
      <p className="m-text-5">Send an address and a rough width. We reply within a week, usually with a date to walk it together.</p>
      <div className="ct__fields">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__input" name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__input" name="email" type="email" autoComplete="email" required />
        </label>
        {" "}
        <label className="m-field ct__wide">
          <span className="m-field__label">Address of the plot</span>
          <input className="m-field__input" name="plot" type="text" autoComplete="street-address" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Rough width in metres</span>
          <input className="m-field__input" name="width" type="number" inputMode="decimal" min="1" max="30" step="0.1" />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">You are</span>
          <select className="m-field__input" name="role">
            <option>The owner</option>
            <option>A neighbour</option>
            <option>Buying it</option>
            <option>Just curious</option>
          </select>
        </label>
        {" "}
        <label className="m-field ct__wide">
          <span className="m-field__label">Anything we should know</span>
          <textarea className="m-field__input" name="message" rows={4} />
        </label>
      </div>
      <p>
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send the plot</span>
        </button>
      </p>
      <p className="ct__status" role="status" hidden={status === null} data-sent-text={SENT} data-error-text={INVALID}>{status}</p>
    </form>
  );
}
