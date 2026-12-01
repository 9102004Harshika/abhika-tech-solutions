import PageHero from "../components/PageHero";
import ContactForm from "../components/ContactForm";
import { company } from "../data/content";

export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Get in touch" title="We'd love to hear from you." lede="Write, call, or send a note. The studio is in Kandivali West, Mumbai." />
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 lg:grid-cols-2 lg:px-12">
        <div className="bg-tertiary/60 p-8">
          <h2 className="font-header text-3xl text-text">Contact Information</h2>
          <dl className="mt-8 space-y-6 text-lg">
            <div>
              <dt className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">Address</dt>
              <dd className="mt-1">{company.address}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">Email</dt>
              <dd className="mt-1">
                <a className="break-all hover:text-primary" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">Phone</dt>
              <dd className="mt-1">
                <a href={company.phoneHref}>{company.phone}</a>
              </dd>
            </div>
          </dl>
        </div>
        <div className="border-t-4 border-primary bg-white p-8">
          <h2 className="mb-6 font-header text-3xl text-primary">Send Us a Message</h2>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
