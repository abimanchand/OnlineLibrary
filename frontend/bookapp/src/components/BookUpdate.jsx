import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Book_Form from './AddBook'
import api, {errorText} from '../api'

export default function Book_UpDateForm() {
  const {id} = useParams()
  const [book,setBook] = useState(null)
  const [error,setError] = useState('')
  useEffect(() => {
    let active = true
    setError('')
    api.get('/getbook/' + id).then(res => { if(active) setBook(res.data) })
      .catch(err => { if(active) setError(errorText(err)) })
    return () => { active = false }
  },[id])
  if (error) return <p role="alert">{error}</p>
  if (book?._id !== id) return <p>Loading book…</p>
  return <Book_Form key={id} initial={book} id={id}/>
}
