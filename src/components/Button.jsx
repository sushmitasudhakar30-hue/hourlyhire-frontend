import './Button.css';

export default function Button({ variant = 'primary', children, ...props }) {
  return (
    <button className={`hh-btn hh-btn--${variant}`} {...props}>
      {children}
    </button>
  );
}
