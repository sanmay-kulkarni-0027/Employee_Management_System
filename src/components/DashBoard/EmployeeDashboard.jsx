import React from 'react'
import Header from '../others/Header'
import TaskListNumber from '../others/TaskListNumber'
import TaskList from '../TaskList/TaskList'
import Name from '../others/Name'

const EmployeeDashboard = ({data,user}) => {
  return (
    <div className='p-10 bg-[#1C1C1C] h-screen'>
        
         {user=='employee'?<Header data={data}/>:<Name data={data}/>}
        <TaskListNumber data={data}/>
        <TaskList data={data}/>
    </div>
  )
}

export default EmployeeDashboard