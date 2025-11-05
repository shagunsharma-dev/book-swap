import React from 'react'
import { Link, useNavigate } from 'react-router-dom'


export default function Navbar(){
const navigate = useNavigate()
const token = localStorage.getItem('token')
const logout = () => { localStorage.removeItem('token'); navigate('/login') }


return (
<nav className="nav">
<div className="nav-left">
<Link to="/" className="brand">BookSwap</Link>
</div>
<div className="nav-right">
<Link to="/">Browse</Link>
{token ? (
<>
<Link to="/my-books">My Books</Link>
<Link to="/requests">Requests</Link>
<button className="linkish" onClick={logout}>Logout</button>
</>
) : (
<>
<Link to="/login">Login</Link>
<Link to="/register">Register</Link>
</>
)}
</div>
</nav>
)
}