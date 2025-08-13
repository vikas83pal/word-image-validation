import React, { useState } from 'react'

export default function Dashboard() {
  const [wordImage, setWordImage] = useState('https://via.placeholder.com/150')
  const [wordText, setWordText] = useState('SampleWord')

  const handleResponse = (response) => {
    alert(`Marked as: ${response}`)
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Word Validation</h2>
      <div className="flex flex-col items-center">
        <img src={wordImage} alt="word" className="mb-4 border" />
        <p className="text-lg mb-4">Text: {wordText}</p>
        <div className="flex gap-4">
          <button onClick={() => handleResponse('Correct')} className="bg-green-500 text-white px-4 py-2 rounded">Correct</button>
          <button onClick={() => handleResponse('Wrong')} className="bg-red-500 text-white px-4 py-2 rounded">Wrong</button>
          <button onClick={() => handleResponse('Skip')} className="bg-gray-500 text-white px-4 py-2 rounded">Skip</button>
        </div>
      </div>
    </div>
  )
}
