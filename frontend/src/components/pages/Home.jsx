import React, { useEffect, useState } from 'react'
import api from '../../api/axios'
import BookCard from './BookCard'


export default function Home(){
const [books, setBooks] = useState([])
const [q, setQ] = useState('')


const fetchBooks = async (query='') => {
const res = await api.get('/books', { params: { q: query, available: 'true' } })
setBooks(res.data)
}


useEffect(()=>{ fetchBooks() }, [])


const onSearch = (e) => { e.preventDefault(); fetchBooks(q) }


return (
<div>
<h1>Browse Books</h1>
<form onSubmit={onSearch} className="search">
<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by title or author" />
<button>Search</button>
</form>


<div className="grid">
{books.length ? books.map(b => <BookCard key={b._id} book={b} />) : <p>No books found.</p>}
</div>
</div>
)
}