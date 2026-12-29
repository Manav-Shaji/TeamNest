import { Formik } from "formik";
import * as Yup from "yup";
import EmployeeFormField from "./EmployeeFormField.jsx";

const employeeSchema = Yup.object({
  name: Yup.string().trim().required("This field is required."),
  email: Yup.string()
    .email("Enter a valid email address.")
    .required("This field is required."),
  phone: Yup.string().trim().required("This field is required."),
  jobTitle: Yup.string().trim().required("This field is required."),
  department: Yup.string().trim().required("This field is required."),
  location: Yup.string().trim().required("This field is required."),
  employmentType: Yup.string().required("This field is required."),
  status: Yup.string().required("This field is required."),
});

const fields = [
  { name: "name", label: "Name" },
  { name: "email", label: "Email" },
  { name: "phone", label: "Phone" },
  { name: "jobTitle", label: "Job title" },
  { name: "department", label: "Department" },
  { name: "location", label: "Location" },
  { name: "employmentType", label: "Employment type", options: ["Full Time", "Contract", "Intern"] },
  { name: "status", label: "Status", options: ["Active", "On Leave", "Notice Period"] },
];

function EditEmployeeForm({ employee, onSave, onCancel }) {
  return (
    <Formik key={employee.id} initialValues={employee} validationSchema={employeeSchema} onSubmit={onSave}>
      {(form) => (
        <form className="edit-form" noValidate onSubmit={form.handleSubmit}>
          <h2>Edit employee profile</h2>
          <div className="form-grid">
            {fields.map((field) => (
              <EmployeeFormField key={field.name} name={field.name}
                label={field.label} options={field.options} form={form} />
            ))}
          </div>
          <div className="form-actions">
            <button type="button" className="secondary-button" onClick={onCancel}>Cancel</button>
            <button type="submit" className="primary-button">Save changes</button>
          </div>
        </form>
      )}
    </Formik>
  );
}

export default EditEmployeeForm;
