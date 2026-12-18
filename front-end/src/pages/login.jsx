import React from "react";
import { useState } from "react";
const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        console.log("Email:", email);
        console.log("Password:", password);
    }

    return (
        <div className="flex justify-center items-center min-h-screen">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-96">
                <h1 className="text-2xl text-center font-bold mb-6">Login</h1>
                <div className="mb-4">
                    <label >Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="w-full-boarder p-2 rounded mt-1" required />
                </div>
                <div className="mb-6">
                    <label>Password </label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" className="w-full-boarder p-2 rounded mt-1" required />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white rounded hover:bg-blue-700">Login</button>
            </form >

        </div >
    );
};

export default Login