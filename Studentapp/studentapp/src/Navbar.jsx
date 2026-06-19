import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <nav className="bg-blue-600 text-white p-2 flex items-center">
        <h5 className="text-xl flex-grow">StudentApp</h5>

        <Link to="/add">
          <button className="bg-white text-blue-600 px-2 py-1 rounded">
            Add
          </button>
        </Link>

        <span className="mx-2"></span>

        <Link to="/v">
          <button className="bg-white text-blue-600 px-2 py-1 rounded">
            View
          </button>
        </Link>
      </nav>
    </div>
  )
}

export default Navbar