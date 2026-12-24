import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Info, Mail, ShieldCheck } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Button from '../components/Button.jsx';

const LAST_UPDATED = 'December 15, 2026';

const sections = [
  {
    id: 'agreement',
    number: '01',
    title: 'Agreement to these terms',
    body: [
      'These Terms & Conditions (“Terms”) govern your access to and use of the HourlyHire website, applications and services (together, the “Platform”). By browsing services, creating an account or booking help, you agree to these Terms on behalf of yourself and, where relevant, the household or business you represent.',
      'If you do not agree with any part of these Terms, please do not use the Platform. We recommend keeping a copy of this page for your records.',
    ],
  },
  {
    id: 'platform',
    number: '02',
    title: 'What HourlyHire is — and is not',
    body: [
      'HourlyHire is an online marketplace that introduces people and businesses seeking hourly help (“Employers”) with independent local professionals offering services (“Workers” or “Pros”).',
      'Workers on HourlyHire are independent contractors, not employees or agents of HourlyHire. They set their own rates, choose their own hours and decide which bookings to accept. Except where expressly stated, HourlyHire does not supervise, direct or control the way services are performed.',
    ],
    list: [
      'We provide the Platform, verification checks, payment facilitation and customer support.',
      'Workers are responsible for the quality, timeliness and lawful delivery of the services they offer.',
      'Employers are responsible for providing accurate job details, safe access and a respectful working environment.',
    ],
  },
  {
    id: 'accounts',
    number: '03',
    title: 'Eligibility and accounts',
    body: [
      'You must be at least 18 years old and legally able to enter into contracts to create an account or book a service. You agree to provide accurate, current and complete information and to keep it up to date.',
      'You are responsible for safeguarding your login details and for all activity that occurs under your account. Please tell us straight away if you believe someone else has accessed your account without permission.',
    ],
  },
  {
    id: 'bookings',
    number: '04',
    title: 'Bookings, hourly rates and payment',
    body: [
      'Each service listing shows a clear hourly rate. When you book, you choose a date, start time and estimated number of hours. The estimate shown at checkout is the hourly rate multiplied by the hours you selected, plus any applicable trust and support fee and taxes.',
      'When a booking is confirmed, we place a hold on your chosen payment method for the estimated total. Once the job is marked complete, you are charged for the hours actually worked. If a job needs more time, your pro will ask for your approval before continuing.',
      'If the actual hours worked are fewer than you booked, the unused portion is released and you are only charged for the time worked. Receipts are available in your account and sent by email.',
    ],
  },
  {
    id: 'cancellations',
    number: '05',
    title: 'Rescheduling, cancellations and refunds',
    body: [
      'Plans change — we get it. You can reschedule or cancel any booking free of charge up to 24 hours before the scheduled start time.',
      'Inside the 24-hour window, a portion of the booking value may be retained and paid to your pro to compensate for reserved time. If your pro cancels, you will not be charged and we will help you rebook with another professional or issue a full refund.',
      'If you are not satisfied with completed work, tell us within 48 hours. Under our Happiness Promise we will arrange a return visit, match you with another pro or refund any unused hours where appropriate.',
    ],
  },
  {
    id: 'workers',
    number: '06',
    title: 'For professionals on HourlyHire',
    body: [
      'To join as a Worker you must complete our application and verification process, which includes identity checks, reference checks and a review of your skills or portfolio. HourlyHire may approve, decline or temporarily suspend a profile at its discretion, including where we have concerns about safety or quality.',
      'Workers set their own hourly rates and availability and remain free to accept or decline any booking. In return, Workers agree to arrive on time, bring the tools stated on their profile, communicate promptly and treat clients and their property with care.',
      'HourlyHire collects payment from Employers and sends weekly payouts to Workers’ nominated bank accounts, less the marketplace fee shown in the Worker dashboard. Workers are responsible for their own taxes, insurance and any licences required for the services they offer.',
    ],
  },
  {
    id: 'conduct',
    number: '07',
    title: 'Reviews and community conduct',
    body: [
      'Reviews may only be left by Employers who have paid for and completed a booking. Reviews must be honest, relevant and respectful. We remove content that is abusive, discriminatory, defamatory, misleading or contains personal information.',
      'You agree not to use the Platform to harass any person, to circumvent the Platform’s payment process, to make bookings under false pretences or to post unlawful content. We may suspend or close accounts that breach these rules.',
    ],
  },
  {
    id: 'privacy',
    number: '08',
    title: 'Privacy and how we use information',
    body: [
      'We collect the information you give us (such as your name, contact details, address and booking preferences) and limited technical information about how you use the Platform, so that we can provide and improve our services.',
      'We use your information to create and manage your account, connect Employers with Workers, process payments, prevent fraud and keep the Platform safe. We do not sell your personal information to third parties.',
      'You can ask to access, correct or delete the personal information we hold about you at any time by emailing hello@hourlyhire.com. We will respond within the time limits required by applicable law. Where you share information with a Worker or Employer to arrange a booking, that party handles it in line with their own privacy obligations.',
    ],
    list: [
      'We retain account and booking records for as long as needed to operate the Platform and meet legal obligations.',
      'We use cookies and similar technologies to keep you signed in and understand how the site is used.',
      'You can opt out of marketing emails at any time using the unsubscribe link in any message.',
    ],
  },
  {
    id: 'liability',
    number: '09',
    title: 'Limitation of liability',
    body: [
      'The Platform is provided on an “as available” basis. While we work hard to keep everything running smoothly and to verify the professionals who join, we cannot guarantee uninterrupted access or that a particular Worker will be available.',
      'To the fullest extent permitted by law, HourlyHire is not liable for indirect, incidental or consequential losses arising from your use of the Platform or from services performed by independent Workers. Nothing in these Terms limits liability that cannot lawfully be limited.',
    ],
  },
  {
    id: 'changes',
    number: '10',
    title: 'Changes to these terms',
    body: [
      'We may update these Terms from time to time to reflect changes to the Platform or the law. When we make material changes, we will let you know by email or with a clear notice on the site before the changes take effect.',
      'By continuing to use HourlyHire after updated Terms take effect, you agree to be bound by the revised version. The “last updated” date at the top of this page shows when the current version took effect.',
    ],
  },
  {
    id: 'contact',
    number: '11',
    title: 'Contact us',
    body: [
      'If you have any questions about these Terms, your account or a booking, our team is happy to help.',
    ],
  },
];

export default function Terms() {
  const [activeId, setActiveId] = useState('agreement');

  // Highlight the section whose heading has most recently passed under the
  // sticky header. Computing this from live positions (instead of trusting a
  // single observer entry) keeps the right item active after deep links, TOC
  // clicks and fast scrolls alike.
  useEffect(() => {
    let frame = 0;

    const pickActive = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      let current = sections[0].id;
      for (const section of sections) {
        const node = document.getElementById(section.id);
        if (node && node.getBoundingClientRect().top <= 140) current = section.id;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        pickActive();
      });
    };

    pickActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={
          <>
            Terms &amp; <em>Conditions.</em>
          </>
        }
        description="Plain-language terms that explain how HourlyHire works, what you can expect from us and what we ask of you in return. No fine-print games."
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      >
        <div className="terms-hero-meta">
          <span>
            <FileText size={15} aria-hidden="true" /> Last updated: {LAST_UPDATED}
          </span>
          <span>
            <ShieldCheck size={15} aria-hidden="true" /> Version 3.2
          </span>
        </div>
      </PageHero>

      <section className="section terms-page" aria-label="Terms and conditions">
        <div className="container terms-layout">
          <aside className="terms-toc" aria-label="On this page">
            <div className="terms-toc__inner">
              <span className="eyebrow eyebrow--plain">On this page</span>
              <nav>
                <ol>
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className={activeId === section.id ? 'is-active' : ''}
                        aria-current={activeId === section.id ? 'location' : undefined}
                      >
                        <span>{section.number}</span>
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="terms-toc__help">
                <Mail size={17} aria-hidden="true" />
                <p>
                  <strong>Questions about these terms?</strong>
                  <Link to="/contact">Contact our team</Link>
                </p>
              </div>
            </div>
          </aside>

          <article className="terms-content">
            <div className="terms-note" role="note">
              <Info size={18} aria-hidden="true" />
              <p>
                <strong>Sample document.</strong> HourlyHire is a demonstration website. These terms are
                realistic example copy provided for the preview experience and are not legal advice.
              </p>
            </div>

            <p className="terms-lead">
              Welcome to HourlyHire. These Terms &amp; Conditions explain the rules for using our website,
              apps and services. We have written them to be as clear as possible — please read them
              carefully before booking or offering a service.
            </p>

            {sections.map((section) => (
              <section key={section.id} id={section.id} className="terms-section" aria-labelledby={`terms-${section.id}`}>
                <div className="terms-section__head">
                  <span className="terms-section__num" aria-hidden="true">
                    {section.number}
                  </span>
                  <h2 id={`terms-${section.id}`}>{section.title}</h2>
                </div>
                {section.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 36)}>{paragraph}</p>
                ))}
                {section.list && (
                  <ul className="terms-list">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.id === 'contact' && (
                  <div className="terms-contact-card">
                    <div>
                      <strong>HourlyHire, Inc.</strong>
                      <p>
                        412 Alder Street, Suite 210
                        <br />
                        Bengaluru, Karnataka 560001
                      </p>
                    </div>
                    <div className="terms-contact-card__links">
                      <a href="mailto:hello@hourlyhire.com">hello@hourlyhire.com</a>
                      <a href="tel:+919876543210">+91 98765 43210</a>
                    </div>
                    <Button to="/contact" icon={ArrowRight}>
                      Contact us
                    </Button>
                  </div>
                )}
              </section>
            ))}

            <div className="terms-foot">
              <p>Last updated {LAST_UPDATED} · HourlyHire, Inc.</p>
              <div className="terms-foot__links">
                <Link to="/terms#privacy">Privacy</Link>
                <Link to="/faq">Help centre</Link>
                <Link to="/contact">Contact</Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
