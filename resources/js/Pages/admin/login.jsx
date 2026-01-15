import TextField from "@/Components/input/textfield";
import { useState } from "react";
import background from '@/images/admin-login-background.png'
import { APICall } from "@/helpers/api-caller";
import LoaderBtn from "@/Components/button/loader-btn";
import axios from "axios";

const Login = () => {

    const [err, setError] = useState(''),
          [load, setLoad] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()

        const f = new FormData(e.target)
        const data = {
            username: f.get('username'),
            password: f.get('password')
        }
        setLoad(true)
        setError(null)
        axios.post('/log-in', data)
        .then((s) => {
            setLoad(false)
            window.location.reload()
        })
        .catch((err) => {
            console.log(err.response.data)
            setError(err.response.data)
            setLoad(false)
        })
    }

    return (
        <main className="text-white min-h-screen w-full justify-center grid grid-cols-1 md:grid-cols-2 bg-gradient-to-br from-[#1B4332] via-[#2D6A4F] to-[#40916C] overflow-hidden shadow-xl">
            <div className="hidden md:relative md:flex h-full">
                <img
                    src={background}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                />
            </div>
            <div className="p-10 flex flex-col justify-center h-full">
                <h2 className="text-2xl font-semibold mb-2 flex gap-2 items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-user"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" /><path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" /></svg>
                    <b>Admin Login</b>
                </h2>
                <p className="text-gray-200 mb-8">
                    Enter your credentials to continue
                </p>
                <form onSubmit={handleSubmit} className="space-y-10">
                    <div className="space-y-5">
                        <TextField
                            label='Username'
                            plc='admin123'
                            name='username'
                            variant="dark"
                        />
                        <TextField
                            label='Password'
                            type="password"
                            plc='••••••••'
                            name='password'
                            variant="dark"
                            err={err}
                        />
                    </div>
                    <div className="grid gap-2">
                        <LoaderBtn label={'Sign In'} load={load} />
                        {/* Remember + Forgot */}
                        <div className="text-center text-sm w-full">
                            <a className="text-gray-300 hover:text-white">
                                Forgot password?
                            </a>
                        </div>
                    </div>
                </form>
            </div>
        </main>
    );
};

export default Login;
