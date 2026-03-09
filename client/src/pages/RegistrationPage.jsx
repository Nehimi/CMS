import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  User, 
  Phone, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  ArrowLeft, 
  CheckCircle2, 
  Camera,
  Heart,
  Users,
  Briefcase,
  Plus
} from 'lucide-react'
import { Link } from 'react-router-dom'

const InputGroup = ({ label, icon: Icon, type = "text", placeholder, name, value, onChange, required = false }) => (
  <div className="space-y-3">
    <label className="text-sm font-black text-gray-700 dark:text-gray-300 uppercase tracking-widest flex items-center gap-2 transition-colors">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative group">
      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors">
        <Icon className="w-5 h-5" />
      </div>
      <input 
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full pl-14 pr-6 py-5 bg-gray-50 dark:bg-white/5 border-2 border-transparent rounded-2xl focus:bg-white dark:focus:bg-white/10 focus:border-indigo-600 dark:focus:border-indigo-500 outline-none transition-all font-medium text-gray-900 dark:text-white group-hover:bg-gray-100/50 dark:group-hover:bg-white/10 focus:shadow-xl focus:shadow-indigo-100 dark:focus:shadow-none"
      />
    </div>
  </div>
)

const RegistrationPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    gender: '',
    dob: '',
    address: '',
    occupation: '',
    emergencyContact: '',
    emergencyPhone: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSuccess(true)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] selection:bg-indigo-100 dark:selection:bg-indigo-900 selection:text-indigo-900 dark:selection:text-indigo-100 relative overflow-x-hidden pb-20 transition-colors duration-300">
      {/* Decorative Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none transition-colors">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/30 dark:bg-indigo-900/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 transition-colors" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-100/30 dark:bg-purple-900/10 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2 transition-colors" />
        <div className="absolute top-0 left-0 w-full h-[800px] bg-gradient-to-b from-indigo-50/40 dark:from-indigo-900/10 to-transparent transition-colors" />
      </div>

      {/* Header */}
      <header className="pt-10 pb-10 px-6 border-b border-gray-100 dark:border-white/5 bg-white/70 dark:bg-black/70 backdrop-blur-xl sticky top-0 z-50 transition-colors">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link to="/" className="p-4 bg-white dark:bg-white/5 rounded-2xl shadow-sm dark:shadow-none border border-gray-100 dark:border-white/10 hover:border-indigo-600 dark:hover:border-indigo-400 transition-all group active:scale-95 flex items-center gap-3">
            <ArrowLeft className="w-5 h-5 text-gray-900 dark:text-white group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-black text-gray-900 dark:text-white uppercase tracking-widest hidden sm:block transition-colors">ተመለስ</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none">
              <ShieldCheck className="w-7 h-7 text-white" />
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-xl font-black text-gray-900 dark:text-white leading-none transition-colors">የአባልነት ምዝገባ</p>
              <p className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mt-1 transition-colors">ቤተክርስቲያን</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pt-16">
        {/* Page Title */}
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/30 text-indigo-700 dark:text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8 shadow-sm transition-colors">
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-ping" />
              ወደ ቤተሰባችን እንኳን ደህና መጡ
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white tracking-tighter mb-6 transition-colors">
              የቤተክርስቲያናችን <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400">አባል</span> ይሁኑ
            </h1>
            <p className="text-lg text-gray-500 dark:text-gray-400 font-medium max-w-xl mx-auto leading-relaxed transition-colors">
              "በመካከላችሁ ያለው ፍቅር የእኔ ደቀ መዛሙርት መሆናችሁን ያረጋግጣል" — ዮሐንስ 13፡35
            </p>
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.form 
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-white/5 rounded-[48px] p-8 md:p-16 shadow-2xl shadow-indigo-100/50 dark:shadow-none border border-gray-100 dark:border-white/10 relative overflow-hidden transition-colors"
            >
              {/* Top gradient line */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-600 via-purple-500 to-indigo-400" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                {/* Profile Photo Upload */}
                <div className="md:col-span-2 flex flex-col items-center mb-4">
                  <div className="relative group cursor-pointer">
                    <div className="w-32 h-32 rounded-[40px] bg-indigo-50 dark:bg-white/5 border-4 border-white dark:border-white/10 shadow-xl dark:shadow-none flex items-center justify-center overflow-hidden group-hover:bg-indigo-100 dark:group-hover:bg-white/10 transition-all">
                      <Camera className="w-10 h-10 text-indigo-300 dark:text-indigo-700 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg border-4 border-white dark:border-gray-900">
                      <Plus className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="mt-5 text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest transition-colors">ፎቶ ይጨምሩ (ኦፕሽናል)</p>
                </div>

                {/* Divider label */}
                <div className="md:col-span-2">
                  <p className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.4em] mb-2 transition-colors">ዋና መረጃ</p>
                  <div className="h-px bg-gray-100 dark:bg-white/5 w-full transition-colors" />
                </div>

                <InputGroup 
                  label="ሙሉ ስም" 
                  icon={User} 
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="ለምሳሌ፡ ዳዊት አማኑኤል" 
                  required 
                />
                
                <InputGroup 
                  label="ስልክ ቁጥር" 
                  icon={Phone} 
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+251 9..." 
                  required 
                />

                {/* Gender */}
                <div className="space-y-3">
                  <label className="text-sm font-black text-gray-700 dark:text-gray-300 uppercase tracking-widest flex items-center gap-2 transition-colors">
                    ጾታ <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    {['ወንድ', 'ሴት'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setFormData({...formData, gender: opt})}
                        className={`py-5 rounded-2xl font-black text-sm uppercase tracking-widest border-2 transition-all ${
                          formData.gender === opt 
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-200 dark:shadow-none' 
                            : 'bg-gray-50 dark:bg-white/5 border-transparent text-gray-400 dark:text-gray-600 hover:bg-gray-100 dark:hover:bg-white/10'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <InputGroup 
                  label="የትውልድ ቀን" 
                  icon={Calendar} 
                  name="dob"
                  type="date"
                  value={formData.dob}
                  onChange={handleChange}
                  required 
                />

                <InputGroup 
                  label="አድራሻ" 
                  icon={MapPin} 
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="ለምሳሌ፡ አዲስ አበባ፣ ፒያሳ" 
                  required 
                />

                <InputGroup 
                  label="የስራ መስክ / ትምህርት" 
                  icon={Briefcase} 
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  placeholder="የስራ ሁኔታዎን ይግለጹ" 
                />

                {/* Emergency section */}
                <div className="md:col-span-2 mt-4">
                  <p className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-[0.4em] mb-2 transition-colors">የአደጋ ጊዜ ተጠሪ</p>
                  <div className="h-px bg-gray-100 dark:bg-white/5 w-full transition-colors" />
                </div>

                <InputGroup 
                  label="ተጠሪ ስም" 
                  icon={Users} 
                  name="emergencyContact"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                  placeholder="የቅርብ ዘመድ ስም" 
                  required 
                />

                <InputGroup 
                  label="የተጠሪ ስልክ" 
                  icon={Phone} 
                  name="emergencyPhone"
                  type="tel"
                  value={formData.emergencyPhone}
                  onChange={handleChange}
                  placeholder="+251 9..." 
                  required 
                />

                {/* Submit Button */}
                <div className="md:col-span-2 mt-8">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-8 bg-indigo-600 text-white font-black text-xl rounded-[32px] hover:bg-indigo-700 shadow-2xl shadow-indigo-200 dark:shadow-none transition-all active:scale-95 disabled:opacity-60 flex items-center justify-center gap-4 group"
                  >
                    {isSubmitting ? (
                      <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        ምዝገባውን ያጠናቅቁ 
                        <CheckCircle2 className="w-7 h-7 group-hover:scale-110 transition-transform" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[10px] font-black text-gray-400 dark:text-gray-600 uppercase tracking-[0.2em] mt-6 flex items-center justify-center gap-2 transition-colors">
                    <Heart className="w-3 h-3 text-red-400 transition-colors" /> 
                    መረጃዎ በጥንቃቄ ተጠብቆ ይቆያል።
                  </p>
                </div>
              </div>
            </motion.form>
          ) : (
            <motion.div 
              key="success"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-white/5 rounded-[48px] p-16 text-center shadow-2xl shadow-green-100 dark:shadow-none border border-gray-50 dark:border-white/10 flex flex-col items-center transition-colors"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15, delay: 0.2 }}
                className="w-32 h-32 bg-green-500 rounded-[40px] flex items-center justify-center shadow-2xl shadow-green-100 dark:shadow-none mb-10"
              >
                <CheckCircle2 className="w-16 h-16 text-white" />
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tighter mb-6 transition-colors">ምዝገባው ተሳክቷል!</h2>
              <p className="text-xl text-gray-500 dark:text-gray-400 font-medium leading-relaxed max-w-lg mb-12 transition-colors">
                ተባርከዋል! 🙏 ዝርዝር መረጃዎን ተቀብለናል። በቅርቡ በስልክ እንገናኝዎታለን።
              </p>
              <Link 
                to="/" 
                className="px-12 py-6 bg-gray-900 dark:bg-white text-white dark:text-black font-black rounded-3xl hover:bg-indigo-600 dark:hover:bg-indigo-400 transition-all shadow-xl active:scale-95 uppercase tracking-widest text-sm"
              >
                ወደ መነሻ ገጽ ተመለስ
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}

export default RegistrationPage
