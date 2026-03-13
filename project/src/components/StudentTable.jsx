import { CreditCard as Edit2, Trash2, Download } from 'lucide-react';
import { exportToExcel } from '../utils/excelExport';

const StudentTable = ({ students, onEdit, onDelete, filteredStudents }) => {
  const handleDelete = (student) => {
    if (window.confirm(`Are you sure you want to delete ${student.name}?`)) {
      onDelete(student.id);
    }
  };

  const handleDownloadAll = () => {
    const exportData = students.map(({ id, ...rest }) => rest);
    exportToExcel(exportData, 'all_students.xlsx');
  };

  const handleDownloadFiltered = () => {
    const exportData = filteredStudents.map(({ id, ...rest }) => rest);
    exportToExcel(exportData, 'filtered_students.xlsx');
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">Students List</h2>
        <div className="flex gap-2">
          <button
            onClick={handleDownloadAll}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm font-medium"
          >
            <Download className="h-4 w-4" />
            Download All
          </button>
          <button
            onClick={handleDownloadFiltered}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm font-medium"
          >
            <Download className="h-4 w-4" />
            Download Filtered
          </button>
        </div>
      </div>

      {filteredStudents.length === 0 ? (
        <div className="p-8 text-center text-gray-500">
          No students found
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Age
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {student.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {student.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {student.age}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                    <button
                      onClick={() => onEdit(student)}
                      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 mr-4 transition"
                    >
                      <Edit2 className="h-4 w-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(student)}
                      className="inline-flex items-center gap-1 text-red-600 hover:text-red-800 transition"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <p className="text-sm text-gray-600">
          Showing {filteredStudents.length} of {students.length} students
        </p>
      </div>
    </div>
  );
};

export default StudentTable;
