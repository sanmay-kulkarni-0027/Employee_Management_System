import React, { useState } from 'react'

const Login = ({handleLogin}) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        // console.log(email)
        // console.log(password)
        handleLogin(email,password)
        setEmail('')
        setPassword('')
    }
    return (
        <div className="flex h-screen w-screen items-center justify-center ">
            <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Login</h2>
                <form onSubmit={(e) => {
                    submitHandler(e);
                }}
                    className="flex flex-col gap-5">
                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="p-3 text-black rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        type="email"
                        placeholder="Enter your email"
                    />
                    <input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="p-3 text-black rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        type="password"
                        placeholder="Enter your password"
                    />
                    <button
                        className="p-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all duration-300"
                        type="submit"
                    >
                        Login
                    </button>
                </form>

                <p className="text-sm text-gray-500 text-center mt-5">
                    Don’t have an account? <a href="#" className="text-blue-600 hover:underline">Sign up</a>
                </p>
            </div>
        </div>
    )
}

export default Login
