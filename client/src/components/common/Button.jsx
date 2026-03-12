function Button({ 
  children, 
  onClick, 
  type = "button", 
  variant = "primary", 
  disabled = false,
  fullWidth = false 
}) {
  const baseClasses = "px-5 py-2 rounded-lg font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center";
  
  const variants = {
    primary: "bg-[var(--accent)] text-[var(--accent-text)] hover:bg-[var(--accent-hover)] hover:-translate-y-0.5 shadow-sm active:translate-y-0 active:scale-95",
    secondary: "bg-[var(--bg-elevated)] backdrop-blur-md text-[var(--text-primary)] border border-[var(--border)] hover:bg-[var(--bg-secondary)] shadow-sm active:scale-95",
    danger: "bg-[var(--danger)] text-white hover:bg-[var(--danger-hover)] hover:-translate-y-0.5 shadow-sm active:translate-y-0 active:scale-95"
  };
  
  const widthClass = fullWidth ? "w-full" : "";
  
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${widthClass}`}
    >
      {children}
    </button>
  );
}

export default Button;