import { Link } from 'react-router-dom'

export default function HouseCard({ house }) {
  return (
    <Link to={`/house/${house._id}`} className="bg-white rounded-2xl shadow p-3 hover:shadow-md transition flex flex-col">
      <div className="aspect-video bg-gray-200 rounded-xl mb-3 overflow-hidden">
        {house.images?.[0] ? <img src={house.images[0]} alt={house.title} className="w-full h-full object-cover" /> : null}
      </div>
      <h3 className="font-semibold text-lg">{house.title}</h3>
      <p className="text-sm text-gray-600 line-clamp-2">{house.location}</p>
      <div className="mt-2 font-bold">৳ {house.rent}</div>
    </Link>
  )
}
