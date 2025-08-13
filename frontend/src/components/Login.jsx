import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const handleLogin = (e) => {
    e.preventDefault()
    navigate('/dashboard')
  }
  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow-md w-80">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <input type="email" placeholder="Email" className="w-full border p-2 mb-2" required />
        <input type="password" placeholder="Password" className="w-full border p-2 mb-4" required />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded w-full">Login</button>
        <div className="mt-4 text-sm">
          <Link to="/register" className="text-blue-500">Register</Link> | <Link to="/forgot" className="text-blue-500">Forgot Password?</Link>
        </div>
      </form>
    </div>
  )
}
