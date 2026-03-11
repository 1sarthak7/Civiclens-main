import React from 'react';
import './Card.css';

const Card = ({ children, className = '', noPadding = false, ...props }) => {
  return (
    <div className={`card ${noPadding ? 'card-no-padding' : ''} ${className}`.trim()} {...props}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '', title, subtitle }) => (
  <div className={`card-header ${className}`.trim()}>
    {title && <h3 className="card-title">{title}</h3>}
    {subtitle && <p className="card-subtitle">{subtitle}</p>}
    {children}
  </div>
);

export const CardContent = ({ children, className = '' }) => (
  <div className={`card-content ${className}`.trim()}>
    {children}
  </div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`card-footer ${className}`.trim()}>
    {children}
  </div>
);

export default Card;
