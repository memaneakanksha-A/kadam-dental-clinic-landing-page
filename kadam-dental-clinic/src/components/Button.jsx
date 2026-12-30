import React from 'react';

export default function Button({ children, variant = 'primary', as = 'button', className = '', ...props }) {
  const Comp = as;
  return (
    <Comp className={`btn btn--${variant} ${className}`} {...props}>
      {children}
    </Comp>
  );
}
