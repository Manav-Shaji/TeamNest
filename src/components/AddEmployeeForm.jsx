import { Formik } from "formik";
import * as Yup from "yup";
import EmployeeFormField from "./EmployeeFormField.jsx";

const employeeValues = {
  name: "",
  email: "",
  phone: "",
  jobTitle: "",
  department: "Engineering",
  location: "",
  workMode: "Office",
  employmentType: "Full Time",
  status: "Active",
};

const employeeSchema = Yup.object({
  name: Yup.string().trim().required("Name is required."),
  email: Yup.string()
    .email("Enter a valid email address.")
    .required("Email is required."),
  phone: Yup.string().trim().required("Phone is required."),
  jobTitle: Yup.string().trim().required("Job title is required."),
  department: Yup.string().trim().required("Department is required."),
  location: Yup.string().trim().required("Location is required."),
});

const fields = [
  ["name", "Name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["jobTitle", "Job title"],
  ["department", "Department"],
  ["location", "Location"],
];

function AddEmployeeForm({ modalRef, onSubmit, onClose }) {
  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={handleBackdropClick}>
      <Formik initialValues={employeeValues} validationSchema={employeeSchema} onSubmit={onSubmit}>
        {(form) => (
          <form ref={modalRef} className="add-modal card shadow" role="dialog"
            aria-modal="true" aria-labelledby="add-employee-title" noValidate onSubmit={form.handleSubmit}>
            <h2 id="add-employee-title">Add new employee</h2>
            <div className="form-grid">
              {fields.map(([name, label]) => (
                <EmployeeFormField key={name} name={name} label={label} form={form} autoFocus={name === "name"} />
              ))}
            </div>
            <div className="form-actions">
              <button type="button" className="secondary-button" onClick={onClose}>Cancel</button>
              <button type="submit" className="primary-button">Add employee</button>
            </div>
          </form>
        )}
      </Formik>
    </div>
  );
}
export default AddEmployeeForm;
