import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  disabled,
  ...props 
}) => {
  
  const baseStyles = "font-bold py-3 px-6 rounded-2xl transition-all transform active:scale-95 border-b-4 focus:outline-none uppercase tracking-wide text-sm sm:text-base flex items-center justify-center";
  
  const variants = {
    primary: "bg-blue-500 hover:bg-blue-400 text-white border-blue-700 active:border-b-0",
    secondary: "bg-white hover:bg-gray-50 text-gray-700 border-gray-200 active:border-b-0",
    success: "bg-green-500 hover:bg-green-400 text-white border-green-700 active:border-b-0",
    danger: "bg-red-500 hover:bg-red-400 text-white border-red-700 active:border-b-0",
    outline: "bg-transparent border-2 border-gray-300 text-gray-400 hover:border-gray-400 border-b-4", // Outline doesn't fill
    ghost: "bg-transparent text-blue-500 hover:bg-blue-50 border-transparent shadow-none border-b-0 active:scale-100",
  };

  const disabledStyles = "opacity-50 cursor-not-allowed transform-none active:scale-100 active:border-b-4";

  return (
    <button
      className={`
        ${baseStyles} 
        ${variants[variant]} 
        ${fullWidth ? 'w-full' : ''} 
        ${disabled ? disabledStyles : ''}
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;