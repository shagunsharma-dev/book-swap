import React, { useEffect, useState } from 'react'
import api from '../../api/axios'

export default function MyBooks() {
  const [books, setBooks] = useState([])
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [condition, setCondition] = useState('good')
  const [image, setImage] = useState(null)

  const fetchMyBooks = async () => {
    try {
      const res = await api.get('/books')
      setBooks(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchMyBooks()
  }, [])

  const createBook = async (e) => {
    e.preventDefault()
    try {
      const formData = new FormData()
      formData.append('title', title)
      formData.append('author', author)
      formData.append('condition', condition)
      if (image) formData.append('image', image)

      const res = await api.post('/books', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      setBooks((prev) => [res.data, ...prev])
      setTitle('')
      setAuthor('')
      setCondition('good')
      setImage(null)
    } catch (err) {
      console.error(err)
    }
  }

  const remove = async (id) => {
    if (!confirm('Delete this book?')) return
    await api.delete(`/books/${id}`)
    setBooks((prev) => prev.filter((b) => b._id !== id))
  }

  return (
    <div>
      <h2>My Books</h2>

      <form onSubmit={createBook} className="book-form" encType="multipart/form-data">
        <label>Title</label>
        <input
          type="text"
          placeholder="Book title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Author</label>
        <input
          type="text"
          placeholder="Author name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />

        <label>Condition</label>
        <select value={condition} onChange={(e) => setCondition(e.target.value)}>
          <option value="new">New</option>
          <option value="good">Good</option>
          <option value="fair">Fair</option>
          <option value="poor">Poor</option>
        </select>

        <label>Upload Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button type="submit">Add Book</button>
      </form>

      <div className="book-list">
        {books.map((b) => (
          <div key={b._id} className="book-card">
            {b.image ? (
              <img src={b.image} alt={b.title} />
            ) : (
              <div className="no-image">No Image</div>
            )}
            <h3>{b.title}</h3>
            <p>{b.author}</p>
            <p className="muted">Condition: {b.condition}</p>
            <button onClick={() => remove(b._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}
