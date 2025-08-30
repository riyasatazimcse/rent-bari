import { useEffect, useState } from 'react'
import axios from 'axios'
import HouseCard from '../components/HouseCard.jsx'

export default function Home() {
  const [houses, setHouses] = useState([])
  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/houses`)
      .then(res => setHouses(res.data))
      .catch(() => setHouses([]))
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">সাম্প্রতিক পোস্ট</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {houses.map(h => <HouseCard key={h._id} house={h} />)}
      </div>
    </div>
  )
}
