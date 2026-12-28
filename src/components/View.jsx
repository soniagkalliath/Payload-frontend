import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getSingleStudent } from '../services/studentService'

function View() {
    const {id} = useParams()
    const [student,setStudent] = useState({})
    useEffect(()=>{
        handleGetStudent()
    },[id])

    const handleGetStudent = async () => {
  try {
    const response = await getSingleStudent(
      id
    );

    // console.log(student);
    setStudent(response)
  } catch (error) {
    console.error(error.message);
  }
};
  return (
    <div>
        <h1 className="text-center my-5">Student Details</h1>
        <h2>Name : {student.name}</h2>
    </div>
  )
}

export default View