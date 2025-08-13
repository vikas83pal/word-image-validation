import React from 'react'
import { Link } from 'react-router-dom'

export default function ForgotPassword() {
  const handleForgot = (e) => {
    e.preventDefault()
    alert('Password reset link sent!')
  }
  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleForgot} className="bg-white p-6 rounded shadow-md w-80">
        <h2 className="text-2xl font-bold mb-4">Forgot Password</h2>
        <input type="email" placeholder="Email" className="w-full border p-2 mb-4" required />
        <button type="submit" className="bg-yellow-500 text-white px-4 py-2 rounded w-full">Send Reset Link</button>
        <div className="mt-4 text-sm">
          <Link to="/" className="text-blue-500">Back to Login</Link>
        </div>
      </form>
    </div>
  )
}
