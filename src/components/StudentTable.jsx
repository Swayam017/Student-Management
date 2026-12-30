import { MapPin, Pencil, Trash2, Mail, Phone, MoreHorizontal } from "lucide-react";

const initials = (name) => name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
const colors = ["avatar-violet", "avatar-blue", "avatar-orange", "avatar-green"];

export default function StudentTable({ students, onEdit, onDelete }) {
  if (!students.length) {
    return <div className="empty-state"><div className="empty-icon">✦</div><h3>No students found</h3><p>Try a different search or add a new student.</p></div>;
  }

  return (
    <div className="table-scroll">
      <table className="student-table">
        <thead><tr><th>STUDENT</th><th>COURSE</th><th>CONTACT</th><th>ATTENDANCE</th><th>MARKS</th><th className="actions-head">ACTIONS</th></tr></thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={student.id}>
              <td>
                <div className="student-identity">
                  <div className={`avatar ${colors[index % colors.length]}`}>{initials(student.name || "Student")}</div>
                  <div><strong>{student.name}</strong><small><MapPin size={12} />{student.address}</small></div>
                </div>
              </td>
              <td><span className="course-pill">{student.course || "Not specified"}</span></td>
              <td><div className="contact-cell"><span><Phone size={13} />{student.mobile}</span>{student.email && <span><Mail size={13} />{student.email}</span>}</div></td>
              <td><div className="metric"><div className="progress-track"><span style={{ width: `${student.attendance ?? 0}%` }} /></div><b>{student.attendance ?? 0}%</b></div></td>
              <td><strong className="marks-value">{student.marks ?? 0}%</strong></td>
              <td><div className="row-actions">
                <button className="table-action edit-action" onClick={() => onEdit(student)} aria-label={`Edit ${student.name}`}><Pencil size={15} /></button>
                <button className="table-action delete-action" onClick={() => onDelete(student)} aria-label={`Delete ${student.name}`}><Trash2 size={15} /></button>
              </div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
