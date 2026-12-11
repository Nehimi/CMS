import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Mail, ArrowRight } from 'lucide-react'
import AuthForm from '../components/AuthForm'

const VerifyEmailPage = () => {
    return (
        <div className="min-h-screen bg-white dark:bg-[#050505] flex items-center justify-center p-6 transition-colors duration-1000">
            {/* Background decoration */}
            <div className="fixed inset-0 -z-10 overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[80%] h-[80%] bg-indigo-600/5 blur-[250px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-purple-600/5 blur-[200px] rounded-full" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-3xl shadow-2xl mb-6">
                        <ShieldCheck className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-4xl font-black tracking-tighter text-gray-900 dark:text-white uppercase italic">
                        ማረጋገጫ <span className="text-indigo-600">ያስፈልጋል።</span>
                    </h1>
                </div>

                {/* No email verification step is required anymore. */}
                <div className="glass-pro dark:glass-pro-dark rounded-[40px] p-6 border border-white/10 shadow-4xl">
                    <p className="mb-6 text-center text-xs font-medium text-gray-500 dark:text-gray-400">
                        የኢሜል ማረጋገጫ ደረጃ አያስፈልግም። በቀጥታ በኢሜል እና በይፈለጋል የመግቢያ ቃልዎ ይመዝገቡ።
                    </p>
                    <AuthForm mode="signup" />
                </div>
            </motion.div>
        </div>
    )
}

export default VerifyEmailPage
