import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './components/pages/Home'
import Register from './components/pages/Register'
import Login from './components/pages/Login'
import BookDetails from './components/pages/BookDetails'
import MyBooks from './components/pages/MyBooks'
import MyRequests from './components/pages/MyRequests'
import Navbar from './components/pages/Navbar'
import ProtectedRoute from './components/ProtectedRoute'


export default function App(){
return (
<div className="app-root">
<Navbar />
<main className="container">
<Routes>
<Route path="/" element={<Home/>} />
<Route path="/register" element={<Register/>} />
<Route path="/login" element={<Login/>} />
<Route path="/books/:id" element={<BookDetails/>} />
<Route path="/my-books" element={<ProtectedRoute><MyBooks/></ProtectedRoute>} />
<Route path="/requests" element={<ProtectedRoute><MyRequests/></ProtectedRoute>} />
</Routes>
</main>
</div>
)
}