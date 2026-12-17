import React from 'react'
import { Link } from 'react-router-dom'

function Showbooks({books}) {
  return books.map(book => <tr key={book._id}>
    <td>{book.booktitle}</td><td>{book.PubYear}</td><td>{book.author}</td>
    <td>{book.Topic}</td><td>{book.formate}</td>
    <td><Link to={'/edit/'+book._id}>Edit</Link></td>
    <td><Link className="text-danger" to={'/Delete/'+book._id}>Delete</Link></td>
  </tr>)
}
export default function DisplayData({books}) {
  return <div className="table-responsive"><table className="table align-middle">
    <thead><tr><th>Book Title</th><th>Pub Year</th><th>Author</th><th>Subject</th>
      <th>Format</th><th colSpan="2">Actions</th></tr></thead>
    <tbody><Showbooks books={books}/></tbody>
  </table></div>
}
