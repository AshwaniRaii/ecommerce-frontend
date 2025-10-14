import { useState } from "react";
import {useNavigate} from "react-router-dom";
import Header from "./Header/Header";

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const signUp = async () => {
        let data = { name, email, password };
        try {
            const response = await fetch('http://127.0.0.1:8000/api/register', {
                method: "POST",
                headers: {
                    'Content-Type': "application/json",
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                alert('Please check all the fields');
            }

            const result = await response.json();
            localStorage.setItem('user-info', JSON.stringify(result.data))
            navigate('/add-product');

            
            setName('');
            setEmail('');
            setPassword('');
            alert('User Registered Successfully');

        } catch (error) {
            console.log(error);
        }
    }
    return (
        <>
        <Header/>
            <div className="flex flex-col justify-center sm:h-screen p-4">
                <div className="max-w-md w-full mx-auto border border-gray-300 rounded-2xl p-8">
                    <form>
                        <div className="space-y-6">
                            <div>
                                <label className="text-slate-900 text-sm font-medium mb-2 block">Name</label>
                                <input name="name" value={name} onChange={(e) => setName(e.target.value)} type="name" className="text-slate-900 bg-white border border-gray-300 w-full text-sm px-4 py-3 rounded-md outline-blue-500" placeholder="Enter Name" />
                            </div>
                            <div>
                                <label className="text-slate-900 text-sm font-medium mb-2 block">Email Id</label>
                                <input name="email" value={email} onChange={(e) => setEmail(e.target.value)} type="text" className="text-slate-900 bg-white border border-gray-300 w-full text-sm px-4 py-3 rounded-md outline-blue-500" placeholder="Enter email" />
                            </div>
                            <div>
                                <label className="text-slate-900 text-sm font-medium mb-2 block">Password</label>
                                <input name="password" value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="text-slate-900 bg-white border border-gray-300 w-full text-sm px-4 py-3 rounded-md outline-blue-500" placeholder="Enter password" />
                            </div>
                        </div>

                        <div className="mt-12">
                            <button type="button" onClick={signUp} className="w-full py-3 px-4 text-sm tracking-wider font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none cursor-pointer">
                                Create an account
                            </button>
                        </div>
                        <p className="text-slate-600 text-sm mt-6 text-center">Already have an account? <a href="javascript:void(0);" className="text-blue-600 font-medium hover:underline ml-1">Login here</a></p>
                    </form>
                </div>
            </div>
        </>
    )
}