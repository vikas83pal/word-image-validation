import React from 'react'
import { Link } from 'react-router-dom'

export default function Register() {
  const handleRegister = (e) => {
    e.preventDefault()
    alert('Registered successfully!')
  }
  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleRegister} className="bg-white p-6 rounded shadow-md w-80">
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        <input type="text" placeholder="Name" className="w-full border p-2 mb-2" required />
        <input type="email" placeholder="Email" className="w-full border p-2 mb-2" required />
        <input type="password" placeholder="Password" className="w-full border p-2 mb-4" required />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded w-full">Register</button>
        <div className="mt-4 text-sm">
          <Link to="/" className="text-blue-500">Back to Login</Link>
        </div>
      </form>
    </div>
  )
}
