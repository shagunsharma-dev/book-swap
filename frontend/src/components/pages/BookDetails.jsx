import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../../api/axios'

export default function BookDetails() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [message, setMessage] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/books/${id}`)
        setBook(res.data)
      } catch (err) {
        console.error(err)
      }
    })()
  }, [id])

  const sendRequest = async () => {
    try {
      await api.post('/requests', { bookId: id, message })
      setNotice('Request sent successfully!')
      setMessage('')
    } catch (err) {
      setNotice(err?.response?.data?.message || 'Failed to send request')
    }
  }

  if (!book) return <p>Loading...</p>

  return (
    <div className="book-details">
      <div className="book-details-card">
        <img
          src={book.image || 'https://via.placeholder.com/240x360?text=No+Cover'}
          alt={book.title}
          className="book-details-image"
        />
        <div className="book-meta">
          <h2>{book.title}</h2>
          <p className="muted">{book.author}</p>
          <p>{book.description || 'No description available.'}</p>
          <p><strong>Condition:</strong> {book.condition}</p>
          <p><strong>Owner:</strong> {book.owner?.name}</p>

          <div className="request-box">
            <textarea
              placeholder="Message (optional)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button onClick={sendRequest}>Request this Book</button>
            {notice && <p className="notice">{notice}</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
