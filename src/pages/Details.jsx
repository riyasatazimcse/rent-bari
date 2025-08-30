import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export default function Details() {
  const { id } = useParams()
  const [house, setHouse] = useState(null)

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/houses/${id}`)
      .then(res => setHouse(res.data))
      .catch(() => setHouse(null))
  }, [id])

  if (!house) return <div>লোড হচ্ছে...</div>

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <div className="aspect-video bg-gray-200 rounded-2xl overflow-hidden">
          {house.images?.[0] ? <img src={house.images[0]} alt={house.title} className="w-full h-full object-cover" /> : null}
        </div>
        <h1 className="text-2xl font-bold mt-4">{house.title}</h1>
        <p className="mt-2">{house.description}</p>
      </div>
      <aside className="bg-white rounded-2xl shadow p-4">
        <div className="text-xl font-bold mb-2">৳ {house.rent}</div>
        <div className="text-sm text-gray-600 mb-2">{house.location}</div>
        <div className="text-sm">বেডরুম: {house.bedrooms} • বাথরুম: {house.bathrooms}</div>
      </aside>
    </div>
  )
}
