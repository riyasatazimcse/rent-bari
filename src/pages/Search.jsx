import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import HouseCard from '../components/HouseCard.jsx'

export default function Search() {
  const [params] = useSearchParams()
  const [houses, setHouses] = useState([])

  useEffect(() => {
    const q = params.get('q') || ''
    const location = params.get('location') || ''
    axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/houses`, { params: { q, location } })
      .then(res => setHouses(res.data))
      .catch(() => setHouses([]))
  }, [params])

  return (
    <div>
      <h1 className="text-xl font-semibold mb-3">ফলাফল</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {houses.map(h => <HouseCard key={h._id} house={h} />)}
      </div>
    </div>
  )
}
