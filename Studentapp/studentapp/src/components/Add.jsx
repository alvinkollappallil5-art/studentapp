import React, { useState } from 'react'
import axios from 'axios'

const Add = () => {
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

  const readValues = () => {
  axios.post("http://localhost:3000/add", input)
    .then((res) => {
      alert(res.data)
    })
    .catch((err) => {
      console.log(err)
    })
}

  return (
    <div className="container mx-auto p-5">
      <h2 className="text-2xl font-bold text-center mb-4">
        Add Student
      </h2>

      <div className="max-w-md mx-auto space-y-4">

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={input.name}
          onChange={inputHandler}
          className="w-full border p-2 rounded"
        />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={input.age}
          onChange={inputHandler}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          name="dept"
          placeholder="Enter Department"
          value={input.dept}
          onChange={inputHandler}
          className="w-full border p-2 rounded"
        />

        <input
          type="number"
          name="mark"
          placeholder="Enter Mark"
          value={input.mark}
          onChange={inputHandler}
          className="w-full border p-2 rounded"
        />

        <button
          onClick={readValues}
          className="w-full bg-green-600 text-white p-2 rounded"
        >
          Add 
        </button>

      </div>
    </div>
  )
}

export default Add