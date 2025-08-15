import React from 'react'

const Name = ({ data }) => {
  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-4 rounded-lg shadow-md w-fit">
      <span className="font-semibold text-lg">Employee Name:</span>{' '}
      <span className="ml-2 font-bold text-xl">{data.firstName}</span>
    </div>
  )
}

export default Name
