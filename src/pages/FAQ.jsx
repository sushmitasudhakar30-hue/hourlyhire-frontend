import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, LifeBuoy, MessageCircle, Search, Sparkles } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Accordion from '../components/Accordion.jsx';
import Button from '../components/Button.jsx';
import Reveal from '../components/Reveal.jsx';
import { faqCategories, faqs } from '../data/content.js';

const popularTopics = [
  'hourly-pricing',
  'vetted',
  'cancel-reschedule',
  'not-happy',
  'join-as-worker',
  'worker-payouts',
];

export default function FAQ() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const initialCategory = faqCategories.includes(categoryParam) ? categoryParam : faqCategories[0];
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState('');
  const [jumpId, setJumpId] = useState(null);

  useEffect(() => {
    if (faqCategories.includes(categoryParam)) setCategory(categoryParam);
  }, [categoryParam]);

  const handleCategory = (next) => {
    setJumpId(null);
    setCategory(next);
    if (next === faqCategories[0]) {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category: next }, { replace: true });
    }
  };

  // Open a specific question (from the hero or the quick-answer strip), switch to
  // its topic and bring it into view.
  const jumpToFaq = (faq) => {
    setQuery('');
    setJumpId(faq.id);
    setCategory(faq.category);
    setSearchParams({ category: faq.category }, { replace: true });
    window.setTimeout(() => {
      document
        .getElementById(`faq-page-panel-${faq.id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 160);
  };

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return faqs.filter((faq) => {
      const inCategory = category === faqCategories[0] || faq.category === category;
      if (!inCategory) return false;
      if (!term) return true;
      return `${faq.question} ${faq.answer} ${faq.category}`.toLowerCase().includes(term);
    });
  }, [category, query]);

  const countFor = (name) =>
    name === faqCategories[0] ? faqs.length : faqs.filter((faq) => faq.category === name).length;

  const reset = () => {
    setQuery('');
    setJumpId(null);
    handleCategory(faqCategories[0]);
  };

  const popular = popularTopics.map((id) => faqs.find((faq) => faq.id === id)).filter(Boolean);

  return (
    <>
      <PageHero
        eyebrow="Help centre"
        title={
          <>
            Questions? <em>We’ve got answers.</em>
          </>
        }
        description="Everything you need to know about booking help, paying for it and working with HourlyHire. Browse by topic or search for a specific question."
        breadcrumbs={[{ label: 'FAQ' }]}
      >
        <div className="faq-hero__search">
          <Search size={19} aria-hidden="true" />
          <label htmlFor="faq-search" className="sr-only">
            Search frequently asked questions
          </label>
          <input
            id="faq-search"
            type="search"
            placeholder="Search questions — try “refund”, “vetting” or “payouts”"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              if (jumpId) setJumpId(null);
            }}
          />
          {query && (
            <button type="button" className="faq-hero__clear" onClick={() => setQuery('')}>
              Clear
            </button>
          )}
        </div>
        <div className="faq-hero__topics">
          <span>
            <Sparkles size={14} aria-hidden="true" /> Popular:
          </span>
          {popularTopics.slice(0, 4).map((id) => {
            const faq = faqs.find((item) => item.id === id);
            if (!faq) return null;
            return (
              <button key={id} type="button" className="faq-hero__topic" onClick={() => jumpToFaq(faq)}>
                {faq.question}
              </button>
            );
          })}
        </div>
      </PageHero>

      <section className="section faq-page" aria-labelledby="faq-list-title">
        <div className="container faq-page__layout">
          <aside className="faq-page__aside">
            <Reveal className="faq-topics">
              <span className="eyebrow eyebrow--plain">Browse by topic</span>
              <div className="faq-topics__list" role="tablist" aria-label="FAQ categories">
                {faqCategories.map((name) => (
                  <button
                    key={name}
                    type="button"
                    role="tab"
                    aria-selected={category === name}
                    className={`faq-topics__btn${category === name ? ' is-active' : ''}`}
                    onClick={() => handleCategory(name)}
                  >
                    <span>{name}</span>
                    <em>{countFor(name)}</em>
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal className="faq-support-card" delay={100}>
              <span className="faq-support-card__icon" aria-hidden="true">
                <LifeBuoy size={22} />
              </span>
              <h3>Still stuck?</h3>
              <p>
                Our support team is real people, seven days a week. Average reply time under five minutes
                during opening hours.
              </p>
              <Button to="/contact" icon={ArrowRight} size="sm" className="faq-support-card__btn">
                Contact support
              </Button>
              <small>Mon–Sun · 7:00 AM – 10:00 PM PT</small>
            </Reveal>
          </aside>

          <div className="faq-page__main">
            <div className="faq-page__head">
              <div>
                <h2 id="faq-list-title">
                  {query.trim() ? (
                    <>
                      Search results for <em>“{query.trim()}”</em>
                    </>
                  ) : category === faqCategories[0] ? (
                    <>
                      All questions, <em>answered.</em>
                    </>
                  ) : (
                    <>
                      {category} <em>questions.</em>
                    </>
                  )}
                </h2>
                <p aria-live="polite">
                  Showing {filtered.length} of {faqs.length} questions
                </p>
              </div>
              <span className="faq-page__count" aria-hidden="true">
                <BookOpen size={16} /> {filtered.length} {filtered.length === 1 ? 'answer' : 'answers'}
              </span>
            </div>

            {filtered.length > 0 ? (
              <Accordion
                key={`${category}-${query.trim()}-${jumpId || 'default'}`}
                items={filtered}
                defaultOpenId={jumpId || filtered[0]?.id}
                idPrefix="faq-page"
                showCategory={category === faqCategories[0]}
              />
            ) : (
              <Reveal className="empty-state empty-state--compact">
                <span className="empty-state__icon" aria-hidden="true">
                  <Search size={26} strokeWidth={1.8} />
                </span>
                <h3>No answers matched your search</h3>
                <p>
                  Try a different keyword, browse all questions, or send us a message — we are happy to help
                  with anything that is not covered here.
                </p>
                <div className="empty-state__actions">
                  <Button type="button" onClick={reset} variant="dark">
                    Reset search
                  </Button>
                  <Button to="/contact" variant="outline" icon={MessageCircle}>
                    Ask a question
                  </Button>
                </div>
              </Reveal>
            )}

            <Reveal className="faq-page__more">
              <div>
                <strong>Can’t find the answer you were looking for?</strong>
                <span>Send us a note and a real person will get back to you shortly.</span>
              </div>
              <div className="faq-page__more-actions">
                <Button to="/contact" icon={ArrowRight}>
                  Contact us
                </Button>
                <Button to="/services" variant="outline" icon={Search} iconPosition="start">
                  Browse services
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="faq-topics-strip" aria-label="Popular questions">
        <div className="container">
          <Reveal className="faq-topics-strip__inner">
            <div className="faq-topics-strip__intro">
              <span className="eyebrow eyebrow--light">Most read this week</span>
              <h2>
                Quick answers to the <em>popular questions.</em>
              </h2>
            </div>
            <div className="faq-topics-strip__list">
              {popular.slice(0, 4).map((faq) => (
                <button
                  key={faq.id}
                  type="button"
                  className="faq-quick"
                  onClick={() => jumpToFaq(faq)}
                >
                  <span>{faq.category}</span>
                  <strong>{faq.question}</strong>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
