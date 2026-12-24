import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getService } from '../data/services.js';
import { formatINR } from '../utils/locale.js';

const SITE = 'HourlyHire';
const DEFAULT_DESCRIPTION =
  'HourlyHire connects you with vetted local professionals for everyday work — cleaning, handyman repairs, moving, gardening, events, pet care and more.';

const PAGE_META = {
  '/': {
    title: 'HourlyHire — Find trusted hourly help, right when you need it',
    description: DEFAULT_DESCRIPTION,
  },
  '/about': {
    title: `About Us — ${SITE}`,
    description:
      'Meet the team and the values behind HourlyHire, and see how every professional is vetted before joining the marketplace.',
  },
  '/how-it-works': {
    title: `How It Works — ${SITE}`,
    description:
      'Search, compare vetted pros by hourly rate and reviews, then book the hours you need. See how HourlyHire keeps every booking simple and protected.',
  },
  '/services': {
    title: `Browse Services — ${SITE}`,
    description:
      'Explore 14 services across 8 categories with clear hourly pricing, verified pros and real reviews.',
  },
  '/faq': {
    title: `Frequently Asked Questions — ${SITE}`,
    description:
      'Answers about hourly pricing, bookings, payments, trust and safety, and working on HourlyHire.',
  },
  '/contact': {
    title: `Contact Us — ${SITE}`,
    description:
      'Questions about a service, a booking or joining as a pro? Send the HourlyHire team a note and we will get back to you.',
  },
  '/signin': {
    title: `Sign in — ${SITE}`,
    description:
      'Sign in or create an HourlyHire account to book trusted hourly help and manage your bookings.',
  },
  '/terms': {
    title: `Terms & Conditions — ${SITE}`,
    description:
      'Plain-language terms explaining how HourlyHire works, what you can expect from us and what we ask of you in return.',
  },
};

function resolveMeta(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (PAGE_META[path]) return PAGE_META[path];

  if (path.startsWith('/services/')) {
    const slug = decodeURIComponent(path.slice('/services/'.length));
    const service = getService(slug);
    if (service) {
      return {
        title: `${service.title} — ${SITE}`,
        description: `${service.tagline} From ${formatINR(service.price)}/hr with verified workers, real reviews and transparent hourly rates in India.`,
      };
    }
    return { title: `Service not found — ${SITE}`, description: DEFAULT_DESCRIPTION };
  }

  if (path === '/services') return PAGE_META['/services'];
  return { title: `Page not found — ${SITE}`, description: DEFAULT_DESCRIPTION };
}

// Keeps the browser tab title and meta description in sync with the current route.
export default function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = resolveMeta(pathname);
    document.title = meta.title;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', 'description');
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', meta.description);
  }, [pathname]);

  return null;
}
