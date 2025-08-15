import React, { useState } from 'react'

const CreateTask = () => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [category, setCategory] = useState('')

  const submitHandler = (e) => {
  e.preventDefault()

  // Create new task object directly here
  const newTask = {
    title,
    description,
    date,
    category,
    active: false,
    newTask: true,
    failed: false,
    completed: false
  }

  // Get employees from local storage
  const employees = JSON.parse(localStorage.getItem('employees')) || []

  // Find employee and push new task + update task count
  employees.forEach((emp) => {
    if (emp.firstName.toLowerCase() === assignTo.toLowerCase()) {
      // Ensure tasks array exists
      if (!Array.isArray(emp.tasks)) {
        emp.tasks = []
      }
      emp.tasks.push(newTask)

      // Ensure taskNumbers object exists
      if (!emp.taskNumbers) {
        emp.taskNumbers = { active: 0, newTask: 0, completed: 0, failed: 0 }
      }

      // Increment the new task count
      emp.taskNumbers.newTask += 1
    }
  })

  // Save back to local storage
  localStorage.setItem('employees', JSON.stringify(employees))

  // Clear form fields
  setTitle('')
  setDescription('')
  setDate('')
  setAssignTo('')
  setCategory('')
}


  return (
    <div>
      <div className="bg-[#111] mt-8 p-8 rounded-lg">
        <form onSubmit={submitHandler} className="flex gap-10 items-start">
          {/* Left Side - Form Inputs */}
          <div className="flex flex-col gap-4 w-1/2">
            <div>
              <h3 className="mb-1 text-sm">Task Title</h3>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                type="text"
                placeholder="Make a UI design"
                className="w-full p-2 rounded bg-transparent border border-gray-600 outline-none"
              />
            </div>
            <div>
              <h3 className="mb-1 text-sm">Date</h3>
              <input
                value={date}
                onChange={(e) => setDate(e.target.value)}
                type="date"
                className="w-full p-2 rounded bg-transparent border border-gray-600 outline-none"
              />
            </div>
            <div>
              <h3 className="mb-1 text-sm">Assign to</h3>
              <input
                value={assignTo}
                onChange={(e) => setAssignTo(e.target.value)}
                type="text"
                placeholder="employee name"
                className="w-full p-2 rounded bg-transparent border border-gray-600 outline-none"
              />
            </div>
            <div>
              <h3 className="mb-1 text-sm">Category</h3>
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                type="text"
                placeholder="design, dev, etc"
                className="w-full p-2 rounded bg-transparent border border-gray-600 outline-none"
              />
            </div>
          </div>

          {/* Right Side - Description and Button */}
          <div className="flex flex-col gap-4 w-1/2">
            <div>
              <h3 className="mb-1 text-sm">Description</h3>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the task"
                rows={8}
                className="w-full p-2 rounded bg-transparent border border-gray-600 outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-green-500 hover:bg-green-600 text-black font-semibold py-2 rounded"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateTask
