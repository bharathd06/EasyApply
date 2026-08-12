import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { getAllStudents, updateStudent } from "../../api/admin";

export default function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [loading, setLoading] = useState(true);

  // Fetch students on mount
  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const data = await getAllStudents();
      setStudents(data);
    } catch (error) {
      console.error("Failed to load students", error);
    } finally {
      setLoading(false);
    }
  };

  // Handle Sorting
  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const sortedStudents = [...students].sort((a, b) => {
    if (!sortConfig.key) return 0;
    
    let aVal = a[sortConfig.key];
    let bVal = b[sortConfig.key];

    // Handle nulls
    if (aVal === null) aVal = "";
    if (bVal === null) bVal = "";

    // Specific logic for numbers if needed, but string comparison usually works for simple cases. 
    // For CGPA (numbers), string comparison might fail for "10.0" vs "9.0" if mixed strings, but here they should be numbers.
    
    if (aVal < bVal) {
      return sortConfig.direction === 'ascending' ? -1 : 1;
    }
    if (aVal > bVal) {
      return sortConfig.direction === 'ascending' ? 1 : -1;
    }
    return 0;
  });

  // Handle Status Change
  const togglePlaced = async (student) => {
    try {
      const newStatus = !student.placed;
      // Optimistic update
      setStudents(prev => prev.map(s => s.id === student.id ? { ...s, placed: newStatus } : s));
      
      await updateStudent(student.id, { placed: newStatus });
    } catch (error) {
      console.error("Failed to update status", error);
      // Revert on error
      loadStudents();
    }
  };

  if (loading) return <div className="p-5">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto p-6">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Manage Students</h2>
        
        <div className="overflow-x-auto bg-white shadow-md rounded-lg">
          <table className="min-w-full leading-normal">
            <thead>
              <tr className="bg-gray-100 text-left text-gray-600 uppercase text-sm font-semibold">
                <th className="px-5 py-3 border-b-2 border-gray-200">Name</th>
                <th className="px-5 py-3 border-b-2 border-gray-200">USN</th>
                <th 
                  className="px-5 py-3 border-b-2 border-gray-200 cursor-pointer hover:bg-gray-200 transition"
                  onClick={() => requestSort('branch')}
                >
                  Branch {sortConfig.key === 'branch' ? (sortConfig.direction === 'ascending' ? '▲' : '▼') : ''}
                </th>
                <th 
                  className="px-5 py-3 border-b-2 border-gray-200 cursor-pointer hover:bg-gray-200 transition"
                  onClick={() => requestSort('cgpa')}
                >
                  CGPA {sortConfig.key === 'cgpa' ? (sortConfig.direction === 'ascending' ? '▲' : '▼') : ''}
                </th>
                <th className="px-5 py-3 border-b-2 border-gray-200">Status</th>
                <th className="px-5 py-3 border-b-2 border-gray-200">Placed?</th>
              </tr>
            </thead>
            <tbody>
              {sortedStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50 transition">
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap font-medium">{student.name}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{student.usn}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{student.branch}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <p className="text-gray-900 whitespace-no-wrap">{student.cgpa}</p>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <span className={`relative inline-block px-3 py-1 font-semibold leading-tight ${student.placed ? 'text-green-900' : 'text-red-900'}`}>
                      <span aria-hidden className={`absolute inset-0 opacity-50 rounded-full ${student.placed ? 'bg-green-200' : 'bg-red-200'}`}></span>
                      <span className="relative">{student.placed ? "Placed" : "Not Placed"}</span>
                    </span>
                  </td>
                  <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                    <button
                      onClick={() => togglePlaced(student)}
                      className={`px-3 py-1 rounded text-white text-xs font-bold transition ${student.placed ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'}`}
                    >
                      {student.placed ? "Mark Unplaced" : "Mark Placed"}
                    </button>
                  </td>
                </tr>
              ))}
              {sortedStudents.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-5 py-5 border-b border-gray-200 bg-white text-sm text-center">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
