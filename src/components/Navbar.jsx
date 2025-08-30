import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate();
  const onSearch = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const q = form.get('q');
    const location = form.get('location');
    navigate(`/search?q=${encodeURIComponent(q||'')}&location=${encodeURIComponent(location||'')}`);
  }

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto flex items-center justify-between p-4 gap-4">
        <Link to="/" className="font-bold text-xl">RentBari</Link>
        <form onSubmit={onSearch} className="flex gap-2 flex-1 max-w-2xl">
          <input name="q" placeholder="কি খুঁজছেন?" className="flex-1 border rounded-xl px-3 py-2" />
          <input name="location" placeholder="লোকেশন" className="w-40 border rounded-xl px-3 py-2" />
          <button className="px-4 py-2 rounded-xl bg-black text-white">খুঁজুন</button>
        </form>
        <div className="flex gap-3">
          <Link to="/login" className="text-sm">Login</Link>
          <Link to="/post" className="text-sm px-3 py-2 rounded-xl bg-black text-white">Post House</Link>
        </div>
      </nav>
    </header>
  )
}
