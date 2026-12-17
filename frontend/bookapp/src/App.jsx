import React from 'react'
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import Book_Form from './components/AddBook'
import Book_UpDateForm from './components/BookUpdate'
import FncDisplayBooks from './components/DsplyBk_fncCompt'
import DeleteBook from './components/Delete_Book'

export default function App() {
  return <Router>
    <main className="container">
      <header><span>CN5006 &nbsp; / &nbsp; WEEK 10</span><span>Abhiman Chand · 3238354</span></header>
      <h1>On-Line Book Library using React</h1>
      <nav aria-label="Library">
        <NavLink to="/">Add a Book</NavLink>
        <NavLink to="/DisplayBooksF1">Display All Books</NavLink>
      </nav>
      <section>
        <Routes>
          <Route path="/" element={<Book_Form />} />
          <Route path="/DisplayBooksF1" element={<FncDisplayBooks />} />
          <Route path="/edit/:id" element={<Book_UpDateForm />} />
          <Route path="/Delete/:id" element={<DeleteBook />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </section>
    </main>
  </Router>
}
