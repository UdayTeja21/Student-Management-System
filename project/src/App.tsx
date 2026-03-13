import { useState, useEffect } from 'react';
import StudentTable from './components/StudentTable';
import StudentForm from './components/StudentForm';
import SearchBar from './components/SearchBar';
import Loader from './components/Loader';
import { GraduationCap } from 'lucide-react';

interface Student {
  id: number;
  name: string;
  email: string;
  age: number;
}

const STORAGE_KEY = 'students_data';

const initialStudents: Student[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 20 },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 22 },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 21 },
];

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const storedStudents = localStorage.getItem(STORAGE_KEY);
      if (storedStudents) {
        setStudents(JSON.parse(storedStudents));
      } else {
        setStudents(initialStudents);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialStudents));
      }
      setLoading(false);
    }, 1500);
  }, []);

  useEffect(() => {
    if (!loading && students.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    }
  }, [students, loading]);

  const handleAddStudent = (studentData: Omit<Student, 'id'>) => {
    const newStudent: Student = {
      ...studentData,
      id: Date.now(),
    };
    setStudents([...students, newStudent]);
  };

  const handleUpdateStudent = (studentData: Omit<Student, 'id'>) => {
    if (editingStudent) {
      setStudents(
        students.map((student) =>
          student.id === editingStudent.id
            ? { ...student, ...studentData }
            : student
        )
      );
      setEditingStudent(null);
    }
  };

  const handleDeleteStudent = (id: number) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <GraduationCap className="h-10 w-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-800">
              Student Management System
            </h1>
          </div>
          <p className="text-gray-600 ml-13">
            Manage your students with ease
          </p>
        </div>

        <StudentForm
          onSubmit={editingStudent ? handleUpdateStudent : handleAddStudent}
          onCancel={handleCancelEdit}
          editingStudent={editingStudent}
        />

        <div className="mb-6">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        </div>

        <StudentTable
          students={students}
          filteredStudents={filteredStudents}
          onEdit={handleEditStudent}
          onDelete={handleDeleteStudent}
        />
      </div>
    </div>
  );
}

export default App;
