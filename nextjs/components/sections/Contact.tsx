import ContactForm from '@/components/ui/ContactForm';

/** contact: enquiry form between two street-photo slabs, then address, phone, email and hours (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" data-tone="dark" aria-labelledby="ct-title">
      <div className="ct__stage">
        <div className="ct__slab ct__slab--l" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1788263191133-f97e2749972d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGFzdGVsJTIwYnVpbGRpbmclMjBzdHJlZXQlMjBwZWRlc3RyaWFufGVufDF8MHx8fDE3OTEyOTUyMjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1067" />
        </div>
        <ContactForm />
        <div className="ct__slab ct__slab--r" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1788263191133-f97e2749972d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGFzdGVsJTIwYnVpbGRpbmclMjBzdHJlZXQlMjBwZWRlc3RyaWFufGVufDF8MHx8fDE3OTEyOTUyMjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1067" />
        </div>
      </div>
      <dl className="ct__details">
        <div>
          <dt className="m-text-4">Studio</dt>
          <dd>Ropewalk Yard 9<br />Bristol BS1 6XN</dd>
        </div>
        <div>
          <dt className="m-text-4">Telephone</dt>
          <dd>
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441170000000">+44 117 000 0000</a>
          </dd>
        </div>
        <div>
          <dt className="m-text-4">Email</dt>
          <dd>
            <a data-8b-placeholder="email" className="m-link" href="mailto:studio@midblock.example">studio@midblock.example</a>
          </dd>
        </div>
        <div>
          <dt className="m-text-4">Hours</dt>
          <dd>Monday to Friday, 9:00–18:00. Site walks on Thursdays.</dd>
        </div>
      </dl>
    </section>
  );
}
