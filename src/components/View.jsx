import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getSingleStudent } from '../services/studentService'

function View() {
    const {id} = useParams()
    const [student,setStudent] = useState(null)
    
    
const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

    useEffect(()=>{
        handleGetStudent()
    },[id])

    const handleGetStudent = async () => {
  try {
        setLoading(true);

        const data = await getSingleStudent(id);
        setStudent(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
};
console.log(student);

if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!student) return <p>Student not found</p>;
  return (
    <div>
      <h2>Student Details</h2>

      <p>Name: {student.name}</p>
      <p>Email: {student.email}</p>

      <h3>Course Details</h3>

      <p>Course: {student.course?.title}</p>
      <p>Duration: {student.course?.duration}</p>

      <h3>Teacher Details</h3>

      <p>
        Teacher: {student.course?.teacher?.name}
      </p>

      <p>
        Subject: {student.course?.teacher?.subject}
      </p>
    </div>
  )
}

export default View