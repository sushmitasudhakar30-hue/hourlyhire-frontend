const joinClasses = (...classes) => classes.filter(Boolean).join(' ');

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  duration = '40s',
  ariaLabel,
  ariaLive = 'off',
  ariaRole = 'marquee',
  style,
  ...props
}) {
  return (
    <div
      {...props}
      data-slot="marquee"
      className={joinClasses('marquee', vertical ? 'marquee--vertical' : 'marquee--horizontal', className)}
      style={{ ...style, '--marquee-duration': duration }}
      aria-label={ariaLabel}
      aria-live={ariaLive}
      role={ariaRole}
      tabIndex={0}
    >
      {Array.from({ length: Math.max(1, repeat) }, (_, index) => (
        <div
          key={index}
          className={joinClasses(
            'marquee__track',
            vertical ? 'marquee__track--vertical' : 'marquee__track--horizontal',
            pauseOnHover && 'marquee__track--pause-on-hover',
            reverse && 'marquee__track--reverse',
          )}
          aria-hidden={index > 0}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
