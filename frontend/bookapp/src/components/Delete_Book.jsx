import React, { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import api, {errorText} from '../api'

export default function DeleteBook() {
  const {id} = useParams()
  const navigate = useNavigate()
  const [book,setBook] = useState(null)
  const [busy,setBusy] = useState(false)
  const [error,setError] = useState('')
  useEffect(() => {
    let active = true
    setError('')
    api.get('/getbook/'+id).then(res => {if(active) setBook(res.data)})
      .catch(err => {if(active) setError(errorText(err))})
    return () => {active=false}
  },[id])
  async function remove() {
    setBusy(true)
    try {
      const res = await api.post('/deleteBook/'+id)
      navigate('/DisplayBooksF1',{replace:true,state:{notice:book.booktitle+' · '+res.data.message}})
    } catch(err) { setError(errorText(err)); setBusy(false) }
  }
  return <>
    <h2>Delete Book</h2>
    {error && <p role="alert">{error}</p>}
    {book?._id===id && <>
      <p>Permanently remove <strong>{book.booktitle}</strong> by {book.author} ({book.PubYear})?</p>
      <button className="btn btn-danger" disabled={busy} onClick={remove}>Delete Book</button>
    </>}
    <Link className="ms-4" to="/DisplayBooksF1">Cancel</Link>
  </>
}
