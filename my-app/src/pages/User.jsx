import { useParams, Link } from "react-router-dom";


const userDetails = {
1: { name: "John Doe", role: "Frontend Developer", bio: "Expert in React and UI development", email: "john@example.com",  phone: "+1 234 567 890."},
2: { name: "Jane Smith", role: "Backend Developer", bio: "Specializes in APIs and databases", email: "jane@example.com",phone: "+1 987 654 321." },
3: { name: "Alex Johnson", role: "UI/UX Designer", bio: "Passionate about user experience",   email: "alex@example.com", phone: "+1 555 111 222." },
4: { name: "Emily Brown",   role: "Product Manager", bio: "I am specializt in marketing to sell a product", email: "emily@example.com", phone: "+1 555 222 333",},
5: {name: "Michael Lee", role: "DevOps Engineer", bio: "High-quality Devops faster. ", email: "michael@example.com",  phone: "+1 555 333 444",},
6: { name: "Sophia Wilson", role: "QA Engineer", bio: "I am Good builder of QA Engineer", email: "sophia@example.com", phone: "+1 555 444 555",},   
    
    

};


export default function User() {
const { id } = useParams();
const user = userDetails[id];


if (!user) return <p className="p-12">User not found</p>;


return (
<div className="p-20 max-w-xl gap-5 mx-auto">
<h1 className="text-3xl font-bold mb-2">{user.name}</h1>
<p className="text-gray-600 mb-4">{user.role}</p>
<p className="mb-6">{user.bio}</p>
   <p className="text-sm text-gray-700">📧{user.email}</p>
 <p className="text-sm text-gray-700 mb-4">📞{user.phone}</p>

<Link to="/users" className="text-white bg-indigo-600 hover:not-focus:bg-indigo-700 mb-6 rounded-full p-2">Back to Users</Link>
</div>
);
}

