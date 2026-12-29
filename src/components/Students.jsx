import { useEffect, useState } from "react";
import { fetchStudents,deleteStudent, logout } from "../services/studentService";
import { Delete, Edit2, Eye, Trash } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
function Students() {
     const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
const navigate = useNavigate()
const handleLogout = ()=>{
  logout()
  alert("Logging out")
  navigate('/login')
}
  useEffect(() => {
    fetchStudents()
      .then(setStudents)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);
  const handleDeleteStudent = async (id) => {
  try {
    await deleteStudent(id);

    alert("Student deleted successfully");

  } catch (error) {
    console.error(error.message);
  }
};

  if (loading) return <h2>Loading...</h2>;

  return (
    <div>
        <div className="d-flex justify-content-between"> 
          <h1>Student Management</h1>
        <Link to={'/add'} className="btn btn-success">Add</Link>
        <button className="btn" onClick={handleLogout}>Logout</button>
        </div>

      <table className="table table-striped mt-5">
        <thead>
          <tr className="table-dark">
            <th>Name</th>
            <th>Email</th>
            <th>...</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
        <tr key={student.id}>
          <td>{student.name}</td>
          <td>{student.email}</td>
          <td>
            <div className="d-flex gap-2">
              <Link to={`/${student.id}`}><Eye /></Link>
              <Link to={`/${student.id}/edit`}><Edit2 /></Link>
              <Trash onClick={()=>handleDeleteStudent(student.id)}/>
            </div>
          </td>
        </tr>
      ))}
        </tbody>
      </table>
    </div>
  )
}

export default Students