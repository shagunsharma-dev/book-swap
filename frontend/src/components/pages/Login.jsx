import React, { useState } from 'react'
import api from '../../api/axios'
import { useNavigate } from 'react-router-dom'


export default function Login(){
const [form, setForm] = useState({ email:'', password:'' })
const [err, setErr] = useState('')
const nav = useNavigate()


const submit = async (e) => {
e.preventDefault()
try{
const res = await api.post('/auth/login', form)
localStorage.setItem('token', res.data.token)
nav('/')
}catch(error){ setErr(error?.response?.data?.message || 'Login failed') }
}


return (
<div className="auth-box">
<h2>Login</h2>
{err && <div className="error">{err}</div>}
<form onSubmit={submit}>
<input type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
<input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
<button>Login</button>
</form>
</div>
)
}