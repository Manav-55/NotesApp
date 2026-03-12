function Textarea({ 
  label, 
  name, 
  value, 
  onChange, 
  placeholder, 
  rows = 4, 
  required = false 
}) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
          {label}
        </label>
      )}
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className="w-full px-4 py-2.5 bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)] rounded-lg focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent outline-none transition-all resize-y placeholder:text-[var(--text-muted)]"
      />
    </div>
  );
}

export default Textarea;