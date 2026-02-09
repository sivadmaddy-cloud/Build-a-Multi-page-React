import { Link } from "react-router-dom";


export default function About() {
return (
<div className="p-12 max-w-3xl mx-auto">
<h1 className="text-3xl font-bold mb-4">About This Project</h1>
<p className="text-gray-700 mb-6">
This app shows employee and user data using React. You can view the employee list, click any name to see full details, and navigate between pages using React Router. The application is created to learn routing and basic data handling in React
</p>
<Link to="/" className="text-white bg-indigo-600 hover:not-focus:bg-indigo-700 mb-6 rounded-full p-2 ">← Back to Home</Link>
</div>
);
}