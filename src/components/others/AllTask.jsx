import React, { useContext, useState, useRef, useEffect } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import EmployeeDashboard from '../DashBoard/EmployeeDashboard'

const AllTask = () => {
  const authData = useContext(AuthContext)
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const dashboardRef = useRef(null) // reference to dashboard container

  // When selectedEmployee changes, scroll to dashboard
  useEffect(() => {
    if (selectedEmployee && dashboardRef.current) {
      dashboardRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [selectedEmployee])

  return (
    <div className="bg-[#1E1E1E] rounded-xl p-5 mt-5 shadow-lg border border-gray-700">
      {/* Header */}
      <div className="flex justify-between items-center bg-gradient-to-r from-red-500 to-pink-500 py-3 px-4 rounded-lg shadow-md mb-4">
        <h2 className="font-semibold text-white w-1/5">Employee</h2>
        <h3 className="text-white font-semibold w-1/5">New Task</h3>
        <h5 className="text-white font-semibold w-1/5">Active</h5>
        <h5 className="text-white font-semibold w-1/5">Completed</h5>
        <h5 className="text-white font-semibold w-1/5">Failed</h5>
      </div>

      {/* Scrollable Content */}
      <div className="overflow-y-auto h-[80%] pr-1">
        {authData.employees.map((ele, index) => (
          <div
            key={index}
            onClick={() => setSelectedEmployee(ele)}
            className="flex justify-between items-center bg-[#2A2A2A] py-3 px-4 mb-3 rounded-lg border border-gray-700 hover:scale-[1.01] hover:shadow-md hover:border-red-400 transition-all duration-300 ease-in-out cursor-pointer"
          >
            <h2 className="font-medium text-gray-200 w-1/5">{ele.firstName}</h2>
            <h3 className="text-gray-300 w-1/5">{ele.taskNumbers.newTask}</h3>
            <h5 className="text-yellow-400 font-medium w-1/5">{ele.taskNumbers.active}</h5>
            <h5 className="text-green-400 font-medium w-1/5">{ele.taskNumbers.completed}</h5>
            <h5 className="text-red-400 font-medium w-1/5">{ele.taskNumbers.failed}</h5>
          </div>
        ))}
      </div>

      {/* Conditional Rendering */}
      {selectedEmployee && (
        <div ref={dashboardRef} className="mt-5">
          <EmployeeDashboard data={selectedEmployee} />
        </div>
      )}
    </div>
  )
}

export default AllTask
