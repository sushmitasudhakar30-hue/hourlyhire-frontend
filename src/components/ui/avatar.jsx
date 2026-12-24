import * as React from 'react';

const joinClasses = (...classes) => classes.filter(Boolean).join(' ');

export const Avatar = React.forwardRef(({ className, ...props }, ref) => (
  <span ref={ref} data-slot="avatar" className={joinClasses('ui-avatar', className)} {...props} />
));
Avatar.displayName = 'Avatar';

export const AvatarImage = React.forwardRef(({ className, ...props }, ref) => (
  <img ref={ref} data-slot="avatar-image" className={joinClasses('ui-avatar__image', className)} {...props} />
));
AvatarImage.displayName = 'AvatarImage';

export const AvatarFallback = React.forwardRef(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="avatar-fallback"
    className={joinClasses('ui-avatar__fallback', className)}
    {...props}
  />
));
AvatarFallback.displayName = 'AvatarFallback';
