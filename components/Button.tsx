import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  className = '', 
  variant = 'primary', 
  fullWidth = true,
  disabled,
  ...props 
}) => {
  const baseStyles = "py-3.5 px-6 rounded-lg font-bold text-lg transition-all duration-200 active:scale-[0.98]";
  
  const variants = {
    primary: disabled 
      ? "bg-red-300 text-white cursor-not-allowed" 
      : "bg-[#E31837] hover:bg-[#c4122d] text-white shadow-md hover:shadow-lg",
    secondary: "bg-white border-2 border-[#E31837] text-[#E31837] hover:bg-red-50",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};