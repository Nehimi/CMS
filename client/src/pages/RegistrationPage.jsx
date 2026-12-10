import React, { useState } from 'react'
import { User, Phone, MapPin, Calendar, ShieldCheck, ArrowLeft, CheckCircle2, Users, Briefcase } from 'lucide-react'
import { Link } from 'react-router-dom'

const InputGroup = ({ label, icon: Icon, type = "text", placeholder, name, value, onChange, required = false }) => (
  <div className="space-y-1.5">
    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      <Icon className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full pl-10 pr-3.5 py-2.5 bg-gray-50 dark:bg-zinc-950 border border-gray-300 dark:border-zinc-700 rounded-lg focus:border-indigo-500 outline-none text-sm text-gray-900 dark:text-white"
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
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white pb-16 transition-colors">
      <header className="h-16 px-4 sm:px-6 border-b border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 sticky top-0 z-50">
        <div className="max-w-3xl mx-auto h-full flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
            <ArrowLeft className="w-4 h-4" /> ተመለስ
          </Link>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-gray-900 dark:text-white">የአባልነት ምዝገባ</span>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 pt-10">
        <div className="mb-8 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            የቤተክርስቲያናችን አባል ይሁኑ
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            "በመካከላችሁ ያለው ፍቅር የእኔ ደቀ መዛሙርት መሆናችሁን ያረጋግጣል" — ዮሐንስ 13፡35
          </p>
        </div>

        {!isSuccess ? (
          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-zinc-900 rounded-xl p-6 sm:p-8 shadow-sm border border-gray-200 dark:border-zinc-800 space-y-6"
          >
            <div className="border-b border-gray-100 dark:border-zinc-800 pb-2">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white">ዋና መረጃ</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300">
                  ጾታ <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['ወንድ', 'ሴት'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setFormData({ ...formData, gender: opt })}
                      className={`py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                        formData.gender === opt
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'bg-gray-50 dark:bg-zinc-950 border-gray-300 dark:border-zinc-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800'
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
            </div>

            <div className="border-b border-gray-100 dark:border-zinc-800 pt-2 pb-2">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white">የአደጋ ጊዜ ተጠሪ</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-lg transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {isSubmitting ? 'በመመዝገብ ላይ...' : (
                  <>
                    ምዝገባውን ያጠናቅቁ <CheckCircle2 className="w-4 h-4" />
                  </>
                )}
              </button>
              <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-3">
                መረጃዎ በጥንቃቄ ተጠብቆ ይቆያል።
              </p>
            </div>
          </form>
        ) : (
          <div className="bg-white dark:bg-zinc-900 rounded-xl p-10 text-center border border-gray-200 dark:border-zinc-800 shadow-sm space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">ምዝገባው ተሳክቷል!</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              ዝርዝር መረጃዎን ተቀብለናል። በቅርቡ በስልክ እንገናኝዎታለን።
            </p>
            <div className="pt-2">
              <Link
                to="/"
                className="inline-block px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                ወደ መነሻ ገጽ ተመለስ
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default RegistrationPage
