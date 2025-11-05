import React from 'react'
import { Link } from 'react-router-dom'

export default function BookCard({ book }) {
  return (
    <div className="book-card">
      <img
        src={book.image || 'https://via.placeholder.com/120x180?text=No+Cover'}
        alt={book.title}
        className="book-thumb"
      />
      <div className="book-info">
        <h3>{book.title}</h3>
        <p className="muted">{book.author}</p>
        <p className="cond">Condition: {book.condition}</p>
        <p className="muted">Owner: {book.owner?.name || '—'}</p>
        <Link to={`/books/${book._id}`} className="btn-sm">
          View Details
        </Link>
      </div>
    </div>
  )
}
