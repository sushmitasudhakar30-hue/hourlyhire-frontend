import { Avatar, AvatarFallback, AvatarImage } from './avatar.jsx';
import { Card, CardContent } from './card.jsx';
import { Marquee } from './3d-testimonails.jsx';

const testimonials = [
  {
    name: 'Aarav Mehta',
    username: 'Homeowner · Bengaluru',
    body: 'I found a verified cleaner for the same evening. Clear pricing and a lovely experience.',
    img: '/images/avatars/av1.webp',
    city: '🇮🇳',
  },
  {
    name: 'Priya Sharma',
    username: 'Cafe owner · Pune',
    body: 'The electrician arrived on time, explained everything and finished the job neatly.',
    img: '/images/avatars/av9.webp',
    city: '🇮🇳',
  },
  {
    name: 'Kabir Rao',
    username: 'Employer · Hyderabad',
    body: 'Booking moving help by the hour made our shifting day much less stressful.',
    img: '/images/avatars/av6.webp',
    city: '🇮🇳',
  },
  {
    name: 'Meera Nair',
    username: 'Worker · Kochi',
    body: 'I choose jobs that fit my schedule and receive reliable payouts every week.',
    img: '/images/avatars/av2.webp',
    city: '🇮🇳',
  },
  {
    name: 'Rohan Iyer',
    username: 'Homeowner · Chennai',
    body: 'The gardening service transformed our balcony. I will definitely book again.',
    img: '/images/avatars/av4.webp',
    city: '🇮🇳',
  },
  {
    name: 'Ananya Das',
    username: 'Employer · Kolkata',
    body: 'Real reviews, verified profiles and simple hourly rates make choosing easy.',
    img: '/images/avatars/av5.webp',
    city: '🇮🇳',
  },
];

function TestimonialCard({ img, name, username, body, city }) {
  return (
    <Card className="hero-testimonials__card">
      <CardContent>
        <div className="hero-testimonials__reviewer">
          <Avatar className="hero-testimonials__avatar">
            <AvatarImage src={img} alt={`${name}, HourlyHire customer`} />
            <AvatarFallback>{name[0]}</AvatarFallback>
          </Avatar>
          <div className="hero-testimonials__reviewer-info">
            <figcaption className="hero-testimonials__name">
              <span className="hero-testimonials__name-text">{name}</span>
              <span className="hero-testimonials__city" aria-label="India">{city}</span>
            </figcaption>
            <p className="hero-testimonials__username">{username}</p>
          </div>
        </div>
        <blockquote className="hero-testimonials__body">“{body}”</blockquote>
        <div className="hero-testimonials__meta">
          <span>★★★★★</span>
          <span>Verified booking</span>
        </div>
      </CardContent>
    </Card>
  );
}

const reviews = testimonials.map((review) => <TestimonialCard key={review.name} {...review} />);

export default function HeroTestimonials() {
  return (
    <div className="hero-testimonials" aria-label="Reviews from HourlyHire users across India">
      <div className="hero-testimonials__scene">
        <Marquee vertical pauseOnHover repeat={3} duration="34s" className="hero-testimonials__column">
          {reviews}
        </Marquee>
        <Marquee vertical pauseOnHover reverse repeat={3} duration="39s" className="hero-testimonials__column">
          {reviews}
        </Marquee>
        <Marquee vertical pauseOnHover repeat={3} duration="31s" className="hero-testimonials__column">
          {reviews}
        </Marquee>
        <Marquee vertical pauseOnHover reverse repeat={3} duration="37s" className="hero-testimonials__column">
          {reviews}
        </Marquee>
      </div>
    </div>
  );
}
