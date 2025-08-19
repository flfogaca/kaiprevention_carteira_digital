import React from 'react';

interface KaiButtonProps {
  variant?: 'primary' | 'secondary' | 'cta' | 'outline';
  size?: 'small' | 'medium' | 'large';
  className?: string;
  children: React.ReactNode;
  uppercase?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const KaiButton: React.FC<KaiButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  className = '',
  children,
  uppercase = true,
  onClick,
  type = 'button',
  disabled = false
}) => {
  const baseClasses = `inline-block text-center cursor-pointer font-medium ${uppercase ? 'uppercase' : ''} tracking-wide transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed`;

  const variantClasses = {
    primary: "bg-gradient-to-r from-primary-light to-primary-main text-white hover:shadow-lg",
    secondary: "bg-gradient-to-r from-secondary-dark to-secondary-light hover:from-secondary-dark/90 hover:to-secondary-light/90 text-white shadow-[0px_8px_25px_rgba(0,_0,_0,0.15)] hover:shadow-[0px_12px_35px_rgba(0,_0,_0,0.25)]",
    cta: "bg-gradient-to-r from-primary-light to-primary-main text-white hover:shadow-xl",
    outline: "border-2 border-primary-main text-primary-main hover:bg-primary-main hover:text-white"
  };

  const sizeClasses = {
    small: "px-6 py-3 text-sm rounded-lg",
    medium: "px-7 py-3.5 text-base rounded-lg",
    large: "px-8 py-4 text-lg rounded-lg"
  };

  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default KaiButton;
