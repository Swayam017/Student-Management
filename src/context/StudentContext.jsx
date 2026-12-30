import { createContext, useContext, useEffect, useMemo, useState } from "react";

const StudentContext = createContext(null);

const starterStudents = [
  {
    id: "s-101",
    name: "Riya Sharma",
    mobile: "9876543210",
    email: "riya.sharma@example.com",
    address: "Bengaluru, Karnataka",
    course: "Computer Science",
    attendance: 92,
    marks: 88,
    createdAt: Date.now() - 86400000 * 4
  },
  {
    id: "s-102",
    name: "Arjun Patel",
    mobile: "9123456780",
    email: "arjun.patel@example.com",
    address: "Mysuru, Karnataka",
    course: "Information Technology",
    attendance: 78,
    marks: 73,
    createdAt: Date.now() - 86400000 * 2
  },
  {
    id: "s-103",
    name: "Meera Das",
    mobile: "9988776655",
    email: "meera.das@example.com",
    address: "Bhubaneswar, Odisha",
    course: "Electronics",
    attendance: 96,
    marks: 94,
    createdAt: Date.now() - 86400000
  }
];

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem("student-manager-students");
      return saved ? JSON.parse(saved) : starterStudents;
    } catch {
      return starterStudents;
    }
  });

  useEffect(() => {
    localStorage.setItem("student-manager-students", JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    const newStudent = { ...student, id: crypto.randomUUID(), createdAt: Date.now() };
    setStudents((current) => [newStudent, ...current]);
  };

  const updateStudent = (id, updates) => {
    setStudents((current) =>
      current.map((student) => student.id === id ? { ...student, ...updates } : student)
    );
  };

  const deleteStudent = (id) => {
    setStudents((current) => current.filter((student) => student.id !== id));
  };

  const value = useMemo(
    () => ({ students, addStudent, updateStudent, deleteStudent }),
    [students]
  );

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

export function useStudents() {
  const context = useContext(StudentContext);
  if (!context) throw new Error("useStudents must be used inside StudentProvider");
  return context;
}
