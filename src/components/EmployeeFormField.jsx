// The add and edit forms use the same label, input and error layout.
function EmployeeFormField({ name, label, options, form, autoFocus = false }) {
  const { values, errors, touched, handleChange, handleBlur } = form;
  const hasError = touched[name] && Boolean(errors[name]);

  return (
    <label>
      {label}
      {options ? (
        <select name={name} value={values[name]} onChange={handleChange} onBlur={handleBlur}>
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      ) : (
        <input
          name={name}
          autoFocus={autoFocus}
          type={name === "email" ? "email" : "text"}
          value={values[name]}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={hasError}
        />
      )}
      {hasError && <small className="field-error">{errors[name]}</small>}
    </label>
  );
}

export default EmployeeFormField;
