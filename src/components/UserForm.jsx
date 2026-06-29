import React, { useState, useEffect } from 'react'
import { validateUser } from '../utils/validators'

export default function UserForm({ initial, onClose, onSave }){
  const [form, setForm] = useState({ firstName:'', lastName:'', email:'', department:'IT' })
  const [errors, setErrors] = useState({})

  useEffect(()=>{
    if(initial) setForm(initial)
  },[initial])

  const submit = ()=>{
    const err = validateUser(form)
    setErrors(err)
    if(Object.keys(err).length===0){
      onSave(form)
      onClose()
    }
  }

  return (
    <div className="modal" onClick={onClose}>
      <div className="panel" onClick={e=>e.stopPropagation()}>
        <h3>{initial? 'Edit User':'Add User'}</h3>
        <div className="form-row">
          <input placeholder="First name" value={form.firstName} onChange={e=>setForm({...form, firstName:e.target.value})} />
          <input placeholder="Last name" value={form.lastName} onChange={e=>setForm({...form, lastName:e.target.value})} />
        </div>
        {errors.firstName && <div className="error">{errors.firstName}</div>}
        <div className="form-row">
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
          <input placeholder="Department" value={form.department} onChange={e=>setForm({...form, department:e.target.value})} />
        </div>
        {errors.email && <div className="error">{errors.email}</div>}
        <div style={{display:'flex',justifyContent:'flex-end',gap:8}}>
          <button className="btn secondary" onClick={onClose}>Cancel</button>
          <button className="btn" onClick={submit}>Save</button>
        </div>
      </div>
    </div>
  )
}
