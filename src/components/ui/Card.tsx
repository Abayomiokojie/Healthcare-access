import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card = ({ children, className = '', ...props }: CardProps) => (
  <div
    className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-6 transition-all ${className}`}
    {...props}
  >
    {children}
  </div>
);

export default Card;
