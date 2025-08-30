import { useState } from 'react'
import axios from 'axios'

export default function Signup() {
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'owner', phone:'' })
  const [msg, setMsg] = useState('')

  const onChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/register`, form)
      setMsg('অ্যাকাউন্ট তৈরি হয়েছে! এখন লগইন করুন।')
    } catch (e) {
      setMsg('ইমেইল আগে থেকেই ব্যবহার করা হয়েছে')
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-md mx-auto bg-white rounded-2xl shadow p-6">
      <h1 className="text-xl font-semibold mb-4">সাইন আপ</h1>
      <div className="grid grid-cols-2 gap-3">
        <input name="name" className="border rounded-xl px-3 py-2" placeholder="নাম" onChange={onChange} />
        <input name="phone" className="border rounded-xl px-3 py-2" placeholder="ফোন" onChange={onChange} />
        <input name="email" className="col-span-2 border rounded-xl px-3 py-2" placeholder="ইমেইল" onChange={onChange} />
        <input name="password" type="password" className="col-span-2 border rounded-xl px-3 py-2" placeholder="পাসওয়ার্ড" onChange={onChange} />
        <select name="role" className="col-span-2 border rounded-xl px-3 py-2" onChange={onChange}>
          <option value="owner">Owner</option>
          <option value="seeker">Seeker</option>
        </select>
      </div>
      <button className="mt-4 w-full px-4 py-2 rounded-xl bg-black text-white">অ্যাকাউন্ট তৈরি</button>
      {msg && <p className="text-sm mt-2">{msg}</p>}
    </form>
  )
}
