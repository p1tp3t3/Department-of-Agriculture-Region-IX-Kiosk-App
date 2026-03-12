import React, { useState } from "react"
import { motion } from "framer-motion"
import TextField from "@/Components/input/textfield"
import LoaderBtn from "@/Components/button/loader-btn"
import { APICall } from "@/helpers/api-caller"
import GuestLayout from "@/Layouts/guest-layout"

const PasswordRecovery = () => {
    return (
        <GuestLayout>
            <div className="min-h-screen flex items-center justify-center bg-green-700">
                <Form />
            </div>
        </GuestLayout>
    )
}

const Form = () => {
    const [submit, setSubmit] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        const form = new FormData(e.target)

        if(submit) return
        setSubmit(true)

        new APICall({
            link: '/password-recovery/recover',
            method: 'POST',
            data: form,
            onSuccess: () => {
                
            },
            onError: () => {

            },
        })
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border-yellow-500 border-[2px]"
        >
            <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                    Reset Password
                </h2>
                <TextField
                    label="New Password"
                    type="password"
                    name='new_password'
                />
                <TextField
                    label="Confirm Password"
                    type="password"
                    name='confirm_password'
                />
                <div className="w-full grid">
                    <LoaderBtn label='Submit' type="submit" variant="green" />
                </div>
            </form>
        </motion.div>
    )
}

export default PasswordRecovery