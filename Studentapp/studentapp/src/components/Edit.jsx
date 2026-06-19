import axios from 'axios'
import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const Edit = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [input, setInput] = useState({
    name: '',
    age: '',
    dept: '',
    mark: ''
  })

  const inputHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value
    })
  }

  const updateData = () => {
    axios.put("http://localhost:3000/edit/" + id, input)
      .then((res) => {
        alert(res.data)
        navigate("/")
      })
      .catch((err) => {
        console.log(err)
      })
  }

  return (
    <div className="p-4">
      <h2 className="text-xl mb-4">Edit Student</h2>

      <input
        type="text"
        name="name"
        placeholder="Name"
        onChange={inputHandler}
        className="border p-2 m-2"
      />

      <input
        type="number"
        name="age"
        placeholder="Age"
        onChange={inputHandler}
        className="border p-2 m-2"
      />

      <input
        type="text"
        name="dept"
        placeholder="Department"
        onChange={inputHandler}
        className="border p-2 m-2"
      />

      <input
        type="number"
        name="mark"
        placeholder="Mark"
        onChange={inputHandler}
        className="border p-2 m-2"
      />

      <br />

      <button
        onClick={updateData}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Save Changes
      </button>
    </div>
  )
}

export default Edit