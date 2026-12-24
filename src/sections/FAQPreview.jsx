import { ArrowRight, MessageCircle } from 'lucide-react';
import { faqs } from '../data/content.js';
import Accordion from '../components/Accordion.jsx';
import Button from '../components/Button.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';

export default function FAQPreview() {
  const previewItems = faqs.slice(0, 5);

  return (
    <section className="section faq-preview" id="faq-preview" aria-labelledby="faq-preview-title">
      <div className="container faq-preview__grid">
        <Reveal className="faq-preview__intro">
          <SectionHeading
            eyebrow="Good to know"
            title={
              <>
                Questions? <em>We’ve got answers.</em>
              </>
            }
            description="Everything you need to know before booking your first hour of help. Can’t find what you’re looking for? Our support team is one message away."
          />

          <div className="faq-preview__support">
            <span className="faq-preview__support-icon" aria-hidden="true">
              <MessageCircle size={20} />
            </span>
            <div className="faq-preview__support-copy">
              <strong>Still have a question?</strong>
              <p>Real people, seven days a week. Average reply under 5 minutes.</p>
            </div>
            <Button to="/contact" variant="dark" size="sm" icon={ArrowRight}>
              Ask us
            </Button>
          </div>

          <Button to="/faq" variant="outline" icon={ArrowRight} className="faq-preview__all">
            Visit the help centre
          </Button>
        </Reveal>

        <Reveal className="faq-preview__accordion" delay={120}>
          <Accordion items={previewItems} defaultOpenId={previewItems[0].id} idPrefix="home-faq" />
        </Reveal>
      </div>
    </section>
  );
}
