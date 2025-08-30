import { useState } from 'react'
import axios from 'axios'

export default function PostHouse() {
  const [form, setForm] = useState({ title:'', description:'', rent:'', location:'', bedrooms:1, bathrooms:1, images:[''] })
  const [msg, setMsg] = useState('')

  const onChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/houses`, form, { headers: { Authorization: `Bearer ${token}` } })
      setMsg('পোস্ট করা হয়েছে!')
    } catch (e) {
      setMsg('পোস্ট করতে সমস্যা হয়েছে (লগইন লাগবে)।')
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-lg mx-auto bg-white rounded-2xl shadow p-6">
      <h1 className="text-xl font-semibold mb-4">নতুন বাসা পোস্ট</h1>
      <input name="title" className="w-full border rounded-xl px-3 py-2 mb-3" placeholder="শিরোনাম" onChange={onChange} />
      <textarea name="description" className="w-full border rounded-xl px-3 py-2 mb-3" placeholder="বিবরণ" onChange={onChange} />
      <div className="grid grid-cols-2 gap-3">
        <input name="rent" className="border rounded-xl px-3 py-2" placeholder="ভাড়া (৳)" onChange={onChange} />
        <input name="location" className="border rounded-xl px-3 py-2" placeholder="লোকেশন" onChange={onChange} />
        <input name="bedrooms" className="border rounded-xl px-3 py-2" placeholder="বেডরুম" onChange={onChange} />
        <input name="bathrooms" className="border rounded-xl px-3 py-2" placeholder="বাথরুম" onChange={onChange} />
        <input name="images" className="col-span-2 border rounded-xl px-3 py-2" placeholder="ইমেজ URL (comma separated)" onChange={(e)=>{
          const urls = e.target.value.split(',').map(s=>s.trim())
          setForm(prev => ({ ...prev, images: urls }))
        }} />
      </div>
      <button className="mt-4 w-full px-4 py-2 rounded-xl bg-black text-white">পোস্ট করুন</button>
      {msg && <p className="text-sm mt-2">{msg}</p>}
    </form>
  )
}
