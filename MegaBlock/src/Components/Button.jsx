import React , {forwardRef} from 'react' 
import  Button  from '../Components/Button'

const button = forwardRef(function Button(
  {
    children,
    type = "button",
    bgColor = "bg-blue-600",
    textColor = "text-white",
    className = "",
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={`px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed ${bgColor} ${textColor} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});

export default Button;