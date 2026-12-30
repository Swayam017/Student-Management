import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, UserRound, Phone, MapPin, Mail, BookOpen, CalendarCheck, Award } from "lucide-react";
import { useStudents } from "../context/StudentContext";

const emptyForm = {
  name: "", mobile: "", email: "", address: "", course: "",
  attendance: "85", marks: "75"
};

export default function StudentModal({ open, onClose, student }) {
  const { addStudent, updateStudent } = useStudents();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setForm(student ? {
        name: student.name ?? "",
        mobile: student.mobile ?? "",
        email: student.email ?? "",
        address: student.address ?? "",
        course: student.course ?? "",
        attendance: String(student.attendance ?? 85),
        marks: String(student.marks ?? 75)
      } : emptyForm);
      setError("");
    }
  }, [open, student]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.mobile.trim() || !form.address.trim()) {
      setError("Name, mobile number and address are required.");
      return;
    }
    if (!/^[0-9]{10}$/.test(form.mobile.trim())) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }
    const payload = {
      ...form,
      name: form.name.trim(),
      mobile: form.mobile.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      course: form.course.trim() || "Not specified",
      attendance: Number(form.attendance),
      marks: Number(form.marks)
    };
    student ? updateStudent(student.id, payload) : addStudent(payload);
    onClose();
  };

  const field = (label, name, Icon, props = {}) => (
    <label className="field">
      <span>{label}</span>
      <div className="input-wrap">
        <Icon size={17} />
        <input name={name} value={form[name]} onChange={handleChange} {...props} />
      </div>
    </label>
  );

  return createPortal(
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading">
          <div>
            <span className="eyebrow">{student ? "UPDATE RECORD" : "NEW ENROLLMENT"}</span>
            <h2 id="modal-title">{student ? "Edit student" : "Add a student"}</h2>
            <p>Enter the student's details below.</p>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close modal"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {field("Full name *", "name", UserRound, { placeholder: "e.g. Riya Sharma", autoFocus: true })}
            {field("Mobile number *", "mobile", Phone, { placeholder: "10-digit mobile", inputMode: "numeric", maxLength: 10 })}
            {field("Email address", "email", Mail, { placeholder: "student@example.com", type: "email" })}
            {field("Course / Department", "course", BookOpen, { placeholder: "e.g. Computer Science" })}
            <div className="field full-field">
              <span>Address *</span>
              <div className="input-wrap"><MapPin size={17} /><input name="address" value={form.address} onChange={handleChange} placeholder="City, State" /></div>
            </div>
            <label className="field">
              <span>Attendance (%)</span>
              <div className="input-wrap"><CalendarCheck size={17} /><input type="number" min="0" max="100" name="attendance" value={form.attendance} onChange={handleChange} /></div>
            </label>
            <label className="field">
              <span>Average marks (%)</span>
              <div className="input-wrap"><Award size={17} /><input type="number" min="0" max="100" name="marks" value={form.marks} onChange={handleChange} /></div>
            </label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="modal-actions">
            <button type="button" className="button button-quiet" onClick={onClose}>Cancel</button>
            <button type="submit" className="button button-primary">{student ? "Save changes" : "Add student"}</button>
          </div>
        </form>
      </section>
    </div>,
    document.body
  );
}
