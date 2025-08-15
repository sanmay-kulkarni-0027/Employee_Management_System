import { useContext, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/DashBoard/EmployeeDashboard'
import AdminDashboard from './components/DashBoard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/LocalStorage'
import AuthProvider, { AuthContext } from './context/AuthProvider'

function App() {
  // useEffect(() => {
  //    setLocalStorage()
  //   // getLocalStorage()
  // }, [])
  const [user, setUser] = useState(null)
  const [loggedInUserData, setloggeedInUserData] = useState(null)
  const authData = useContext(AuthContext)

  useEffect(()=>{
       const loggedInUser=localStorage.getItem('loggedInUser')
       if(loggedInUser){
        const userData=JSON.parse(loggedInUser)
         setUser(userData.role)
         setloggeedInUserData(userData.data)
       }
  },[])



  const handleLogin = (email, password) => {
    if (authData && authData.admin.find((e) => email == e.email && password == e.password)) {
      const admin = authData.admin.find((e) => email == e.email && password == e.password)
      if (admin) {
        setUser('admin')
        setloggeedInUserData(admin)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin',data: admin }))
      }


    } else if (authData) {
      const employee = authData.employees.find((e) => email == e.email && password == e.password);
      if (employee) {
        setUser('employee')
        setloggeedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee', data: employee }))
      }


    } else {
      alert("Invalid credentials")
    }
  }

  return (
    <>
      {!user
        ? <Login handleLogin={handleLogin} />
        : (user === 'admin' ? <AdminDashboard data={loggedInUserData} /> : (user == "employee" ? <EmployeeDashboard data={loggedInUserData} user={user}/> : null))
      }
      {/* <EmployeeDashboard/> */}
      {/* <AdminDashboard/> */}
    </>
  )
}

export default App
