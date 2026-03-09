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
    <label className="text-sm font-black text-gray-700 uppercase tracking-widest flex items-center gap-2">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative group">
      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors">
        <Icon className="w-5 h-5" />
      </div>
      <input 
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full pl-14 pr-6 py-5 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-indigo-600 outline-none transition-all font-medium text-gray-900 group-hover:bg-gray-100/50 focus:shadow-xl focus:shadow-indigo-100"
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
    <div className="min-h-screen bg-white selection:bg-indigo-100 selection:text-indigo-900 relative overflow-x-hidden pb-20">
      {/* Decorative Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-100/30 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-100/30 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />
        <div className="absolute top-0 left-0 w-full h-[800px] bg-gradient-to-b from-indigo-50/40 to-transparent" />
      </div>

      {/* Header */}
      <header className="pt-10 pb-10 px-6 border-b border-gray-100 bg-white/70 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link to="/" className="p-4 bg-white rounded-2xl shadow-sm border border-gray-100 hover:border-indigo-600 transition-all group active:scale-95 flex items-center gap-3">
            <ArrowLeft className="w-5 h-5 text-gray-900 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-black text-gray-900 uppercase tracking-widest hidden sm:block">ተመለስ</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <ShieldCheck className="w-7 h-7 text-white" />
            </div>
            <div className="text-right hidden sm:block">
              <p className="text-xl font-black text-gray-900 leading-none">የአባልነት ምዝገባ</p>
              <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mt-1">ቤተክርስቲያን</p>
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
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-[10px] font-black uppercase tracking-[0.2em] mb-8 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-indigo-600 animate-ping" />
              ወደ ቤተሰባችን እንኳን ደህና መጡ
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter mb-6">
              የቤተክርስቲያናችን <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400">አባል</span> ይሁኑ
            </h1>
            <p className="text-lg text-gray-500 font-medium max-w-xl mx-auto leading-relaxed">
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
              className="bg-white rounded-[48px] p-8 md:p-16 shadow-2xl shadow-indigo-100/50 border border-gray-100 relative overflow-hidden"
            >
              {/* Top gradient line */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-600 via-purple-500 to-indigo-400" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                {/* Profile Photo Upload */}
                <div className="md:col-span-2 flex flex-col items-center mb-4">
                  <div className="relative group cursor-pointer">
                    <div className="w-32 h-32 rounded-[40px] bg-indigo-50 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden group-hover:bg-indigo-100 transition-all">
                      <Camera className="w-10 h-10 text-indigo-300 group-hover:text-indigo-600 transition-colors" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg border-4 border-white">
                      <Plus className="w-5 h-5" />
                    </div>
                  </div>
                  <p className="mt-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">ፎቶ ይጨምሩ (ኦፕሽናል)</p>
                </div>

                {/* Divider label */}
                <div className="md:col-span-2">
                  <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-2">ዋና መረጃ</p>
                  <div className="h-px bg-gray-100 w-full" />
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
                  <label className="text-sm font-black text-gray-700 uppercase tracking-widest flex items-center gap-2">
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
                            ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-200' 
                            : 'bg-gray-50 border-transparent text-gray-400 hover:bg-gray-100'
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
                  <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-2">የአደጋ ጊዜ ተጠሪ</p>
                  <div className="h-px bg-gray-100 w-full" />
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
                    className="w-full py-8 bg-indigo-600 text-white font-black text-xl rounded-[32px] hover:bg-indigo-700 shadow-2xl shadow-indigo-200 transition-all active:scale-95 disabled:opacity-60 flex items-center justify-center gap-4 group"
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
                  <p className="text-center text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mt-6 flex items-center justify-center gap-2">
                    <Heart className="w-3 h-3 text-red-400" /> 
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
              className="bg-white rounded-[48px] p-16 text-center shadow-2xl shadow-green-100 border border-gray-50 flex flex-col items-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15, delay: 0.2 }}
                className="w-32 h-32 bg-green-500 rounded-[40px] flex items-center justify-center shadow-2xl shadow-green-100 mb-10"
              >
                <CheckCircle2 className="w-16 h-16 text-white" />
              </motion.div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter mb-6">ምዝገባው ተሳክቷል!</h2>
              <p className="text-xl text-gray-500 font-medium leading-relaxed max-w-lg mb-12">
                ተባርከዋል! 🙏 ዝርዝር መረጃዎን ተቀብለናል። በቅርቡ በስልክ እንገናኝዎታለን።
              </p>
              <Link 
                to="/" 
                className="px-12 py-6 bg-gray-900 text-white font-black rounded-3xl hover:bg-indigo-600 transition-all shadow-xl active:scale-95 uppercase tracking-widest text-sm"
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
