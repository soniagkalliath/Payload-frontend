import React from 'react'
    import { createStudent } from "../services/studentService";

function Add() {

const handleCreateStudent = async () => {
  try {
    const studentData = {
      name: "Arun",
      email: "arun@gmail.com",
      marks: 82,
      course: "MERN Stack",
    };

    const newStudent = await createStudent(studentData);

    console.log(newStudent);
    alert("Student created successfully");
  } catch (error) {
    console.error(error.message);
  }
};
  return (
    <div><button className='btn btn-primary' onClick={handleCreateStudent}>Add</button></div>
  )
}

export default Add