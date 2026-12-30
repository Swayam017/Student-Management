import { useMemo, useState } from "react";
import { GraduationCap, Users, UserCheck, BookOpen, Search, Plus, Bell, ChevronDown, LayoutDashboard, GraduationCap as Cap, Settings, SlidersHorizontal, Sparkles } from "lucide-react";
import { useStudents } from "./context/StudentContext";
import StudentModal from "./components/StudentModal";
import StudentTable from "./components/StudentTable";
import AIInsights from "./components/AIInsights";

export default function App() {
  const { students, deleteStudent } = useStudents();
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const courses = [...new Set(students.map((student) => student.course).filter(Boolean))];
  const filteredStudents = useMemo(() => students.filter((student) => {
    const query = search.toLowerCase();
    const matchesSearch = [student.name, student.mobile, student.email, student.address, student.course]
      .some((value) => (value || "").toLowerCase().includes(query));
    return matchesSearch && (courseFilter === "all" || student.course === courseFilter);
  }), [students, search, courseFilter]);

  const openAdd = () => { setEditingStudent(null); setModalOpen(true); };
  const openEdit = (student) => { setEditingStudent(student); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditingStudent(null); };
  const handleDelete = (student) => {
    if (window.confirm(`Delete ${student.name}'s record? This cannot be undone.`)) deleteStudent(student.id);
  };

  const averageAttendance = students.length
    ? Math.round(students.reduce((sum, student) => sum + Number(student.attendance || 0), 0) / students.length)
    : 0;
  const averageMarks = students.length
    ? Math.round(students.reduce((sum, student) => sum + Number(student.marks || 0), 0) / students.length)
    : 0;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#"><div className="brand-mark"><GraduationCap size={23} /></div><span>studently<small>STUDENT MANAGEMENT</small></span></a>
        <div className="side-label">WORKSPACE</div>
        <nav className="side-nav">
          <a className="nav-link active" href="#dashboard"><LayoutDashboard size={18} />Overview</a>
          <a className="nav-link" href="#students"><Users size={18} />All students<span className="nav-count">{students.length}</span></a>
          <a className="nav-link" href="#insights"><Sparkles size={18} />AI insights</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-spark"><Sparkles size={17} /></div><strong>Make progress visible.</strong><p>Keep student records organized in one place.</p></div>
          <div className="profile-mini"><div className="profile-avatar">SA</div><div><strong>School Admin</strong><small>Administrator</small></div><ChevronDown size={16} /></div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div>
          <div className="topbar-right"><span className="today-label">STUDENT DIRECTORY</span><button className="notification-button" aria-label="Notifications"><Bell size={18} /><i /></button><div className="top-avatar">SA</div></div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div><div className="eyebrow">YOUR CAMPUS AT A GLANCE</div><h1>Student overview<span>.</span></h1><p>Manage your students and keep track of their progress.</p></div>
            <button className="button button-primary add-button" onClick={openAdd}><Plus size={18} /> Add new student</button>
          </section>

          <section className="stats-grid">
            <article className="stat-card"><div className="stat-top"><span>Total students</span><div className="stat-icon purple"><Users size={19} /></div></div><div className="stat-number">{students.length}</div><div className="stat-foot"><span className="stat-dot purple-dot" />Student records in directory</div></article>
            <article className="stat-card"><div className="stat-top"><span>Courses represented</span><div className="stat-icon blue"><BookOpen size={19} /></div></div><div className="stat-number">{courses.length}</div><div className="stat-foot"><span className="stat-dot blue-dot" />Unique courses / departments</div></article>
            <article className="stat-card"><div className="stat-top"><span>Avg. attendance</span><div className="stat-icon green"><UserCheck size={19} /></div></div><div className="stat-number">{averageAttendance}<small>%</small></div><div className="stat-foot"><span className="stat-dot green-dot" />Across all student records</div></article>
            <article className="stat-card"><div className="stat-top"><span>Average marks</span><div className="stat-icon orange"><GraduationCap size={19} /></div></div><div className="stat-number">{averageMarks}<small>%</small></div><div className="stat-foot"><span className="stat-dot orange-dot" />Academic performance average</div></article>
          </section>

          <div id="insights"><AIInsights /></div>

          <section className="directory-section" id="students">
            <div className="directory-heading"><div><div className="eyebrow">DIRECTORY</div><h2>All students <span className="count-badge">{filteredStudents.length}</span></h2><p>View and manage student information.</p></div><button className="button button-outline" onClick={openAdd}><Plus size={16} /> Add student</button></div>
            <div className="table-toolbar">
              <div className="search-box"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, email, phone..." /></div>
              <label className="filter-box"><SlidersHorizontal size={16} /><select value={courseFilter} onChange={(event) => setCourseFilter(event.target.value)}><option value="all">All courses</option>{courses.map((course) => <option key={course} value={course}>{course}</option>)}</select></label>
            </div>
            <StudentTable students={filteredStudents} onEdit={openEdit} onDelete={handleDelete} />
            <div className="table-footer">Showing <strong>{filteredStudents.length}</strong> of <strong>{students.length}</strong> students <span>Changes are saved automatically on this device.</span></div>
          </section>
          <footer className="footer">© 2026 Studently <span>Built for better student experiences.</span></footer>
        </div>
      </main>

      <StudentModal open={modalOpen} onClose={closeModal} student={editingStudent} />
    </div>
  );
}
