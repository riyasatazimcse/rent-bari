import { useState } from 'react'
import axios from 'axios'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/auth/login`, { email, password })
      localStorage.setItem('token', data.token)
      setMsg('লগইন সফল!')
    } catch (e) {
      setMsg('ভুল ইমেইল বা পাসওয়ার্ড')
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-sm mx-auto bg-white rounded-2xl shadow p-6">
      <h1 className="text-xl font-semibold mb-4">লগইন</h1>
      <input className="w-full border rounded-xl px-3 py-2 mb-3" placeholder="ইমেইল" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" className="w-full border rounded-xl px-3 py-2 mb-3" placeholder="পাসওয়ার্ড" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="w-full px-4 py-2 rounded-xl bg-black text-white">লগইন</button>
      {msg && <p className="text-sm mt-2">{msg}</p>}
    </form>
  )
}
