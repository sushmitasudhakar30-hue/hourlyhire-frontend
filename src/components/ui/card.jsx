import * as React from 'react';

const joinClasses = (...classes) => classes.filter(Boolean).join(' ');

export const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} data-slot="card" className={joinClasses('ui-card', className)} {...props} />
));
Card.displayName = 'Card';

export const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} data-slot="card-content" className={joinClasses('ui-card__content', className)} {...props} />
));
CardContent.displayName = 'CardContent';
