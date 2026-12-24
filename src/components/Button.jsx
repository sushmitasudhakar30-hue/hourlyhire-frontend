import { Link } from 'react-router-dom';

/**
 * Shared button used for links and actions.
 * - `to`   -> React Router <Link>
 * - `href` -> native <a> (hash links, external links)
 * - neither -> <button>
 */
export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'end',
  className = '',
  ...rest
}) {
  const classes = ['btn', `btn--${variant}`, size !== 'md' ? `btn--${size}` : '', className]
    .filter(Boolean)
    .join(' ');

  const iconSize = size === 'sm' ? 16 : 18;
  const content = (
    <>
      {Icon && iconPosition === 'start' && (
        <Icon className="btn__icon btn__icon--start" size={iconSize} strokeWidth={2.2} aria-hidden="true" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === 'end' && (
        <Icon className="btn__icon btn__icon--end" size={iconSize} strokeWidth={2.2} aria-hidden="true" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
