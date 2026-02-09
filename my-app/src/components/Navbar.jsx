import { Link } from "react-router-dom";


export default function Navbar() {
return (
<nav className="flex justify-between items-center px-8 py-4 bg-slate-900 text-white">
<h1 className="text-2xl font-bold gap-2"> Rock World</h1>
<div className="flex gap-6">
<Link to="/" className="hover:text-blue-400">Home</Link>
<Link to="/about" className="hover:text-blue-400">About</Link>
<Link to="/users" className="hover:text-blue-400">Users</Link>
</div>
</nav>
);
}