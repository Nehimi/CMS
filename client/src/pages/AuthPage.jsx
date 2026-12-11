import React, { useState } from 'react'
import { ChevronLeft, UserPlus, LogIn, Lock, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import AuthForm from '../components/AuthForm'

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 flex flex-col justify-center py-10 px-4 sm:px-6 transition-colors">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          >
            <ChevronLeft className="w-4 h-4" /> ወደ ዜና ገጽ
          </Link>
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <Lock className="w-3.5 h-3.5 text-indigo-600" /> ደህንነቱ የተጠበቀ
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="text-center space-y-1.5">
            <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center mx-auto mb-2">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              {isLogin ? 'እንኳን ተመለሱ' : 'አዲስ አካውንት ይፍጠሩ'}
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {isLogin
                ? 'የቤተክርስቲያናችንን አገልግሎት ለመጠቀም ይግቡ'
                : 'የቤተክርስቲያናችንን አገልግሎት ለመከታተል ይመዝገቡ'}
            </p>
          </div>

          <div className="grid grid-cols-2 p-1 bg-gray-100 dark:bg-zinc-950 rounded-lg border border-gray-200 dark:border-zinc-800">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex items-center justify-center gap-2 py-2 rounded-md text-xs font-medium transition-colors ${
                isLogin
                  ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" /> መግቢያ
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex items-center justify-center gap-2 py-2 rounded-md text-xs font-medium transition-colors ${
                !isLogin
                  ? 'bg-white dark:bg-zinc-800 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" /> ይመዝገቡ
            </button>
          </div>

          <div>
            <AuthForm mode={isLogin ? 'signin' : 'signup'} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
