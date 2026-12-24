/*
 * From Uiverse.io by satyamchaudharydev - https://uiverse.io/satyamchaudharydev/red-cow-21
 * MIT License, Copyright (c) satyamchaudharydev (satyam)
 *
 * Adapted to a small React component with scoped `hh-line-loader` classes so
 * the generic `.loader` name cannot collide with existing styles. Colours,
 * size and speed can be tuned through the CSS custom properties documented in
 * `src/styles/line-loader.css`.
 */
export default function LineLoader({
  className = '',
  duration = 0.6,
  label,
  ...props
}) {
  return (
    <span
      {...props}
      className={`hh-line-loader${className ? ` ${className}` : ''}`}
      style={{ '--hh-line-loader-duration': `${duration}s` }}
      role={label ? 'progressbar' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
    />
  );
}
