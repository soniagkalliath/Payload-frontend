import React from 'react'
import { updateStudent } from '../services/studentService'
import { useNavigate } from 'react-router-dom';

function Edit() {
    const naviagte = useNavigate()
    const handleUpdateStudent = async () => {
  try {
    const updatedStudent = await updateStudent(
      "6b2fdf89444c0669cc3be14a",
      {
        name: "Anu",
        email: "anu@gmail.com",
        marks: 90,
        course: "React",
      }
    );

    console.log(updatedStudent);
    alert("Student updated successfully");
    naviagte('/')
  } catch (error) {
    console.log(error.message);
  }
};
  return (
    <div>Edit
        <button onClick={handleUpdateStudent} className="btn btn-primary">Edit Data</button>
    </div>
  )
}

export default Edit