import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Mail, ArrowRight } from 'lucide-react'
import { SignUp } from '@clerk/clerk-react'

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
                    <p className="mt-4 text-gray-500 dark:text-gray-400 font-medium italic">
                        እባክዎ ወደ ኢሜልዎ የተላከውን ኮድ ያስገቡ።
                    </p>
                </div>

                {/* 
          Using Clerk's SignUp with path set to handle the verification step.
          Clerk automatically handles the "verification" view if the user is in that flow.
        */}
                <div className="glass-pro dark:glass-pro-dark rounded-[40px] p-2 border border-white/10 shadow-4xl">
                    <SignUp
                        appearance={{
                            elements: {
                                rootBox: "w-full",
                                card: "bg-transparent shadow-none border-none p-4",
                                headerTitle: "hidden",
                                headerSubtitle: "text-gray-500 dark:text-gray-400 font-bold",
                                formButtonPrimary: "bg-indigo-600 hover:bg-indigo-700 text-sm font-black uppercase tracking-widest py-4 rounded-2xl transition-all shadow-xl",
                                formFieldInput: "bg-gray-50 dark:bg-white/5 border-gray-100 dark:border-white/10 rounded-xl p-4 font-bold text-gray-900 dark:text-white focus:border-indigo-500 transition-all",
                                formFieldLabel: "text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2",
                                footerAction: "hidden",
                                identityPreviewText: "text-gray-900 dark:text-white font-bold",
                                identityPreviewEditButton: "text-indigo-600 font-black"
                            }
                        }}
                    />
                </div>

                <p className="mt-8 text-center text-xs font-black text-gray-400 uppercase tracking-widest italic">
                    ኢሜል አልደረሰዎትም? <button className="text-indigo-600 hover:underline">እንደገና ላክ</button>
                </p>
            </motion.div>
        </div>
    )
}

export default VerifyEmailPage
