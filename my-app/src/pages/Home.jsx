
import { Link } from "react-router-dom";


export default function Home() {
return (
<div className="flex flex-col items-center justify-center text-center p-16">
<h1 className="text-4xl font-bold mb-4">Welcome to My Professional App</h1>
<p className="text-gray-600 max-w-xl mb-8">
This React application demonstrates routing, dynamic pages, reusable components,
and a clean professional UI design suitable for real-world projects.
</p>
<Link
to="/About"
className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
>
About Us
</Link>
</div>
);
}