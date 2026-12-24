export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
  as: Heading = 'h2',
}) {
  return (
    <div
      className={[
        'section-heading',
        `section-heading--${align}`,
        light ? 'section-heading--light' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Heading className="section-heading__title">{title}</Heading>
      {description && <p className="section-heading__desc">{description}</p>}
    </div>
  );
}
