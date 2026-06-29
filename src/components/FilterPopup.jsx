import React, { useState } from 'react'

export default function FilterPopup({ onApply, onClose, initial }){
  const [filter, setFilter] = useState(initial || { firstName:'', lastName:'', email:'', department:'' })
  return (
    <div className="modal" onClick={onClose}>
      <div className="panel" onClick={e=>e.stopPropagation()}>
        <h3>Filter Users</h3>
        <div className="form-row">
          <input placeholder="First name" value={filter.firstName} onChange={e=>setFilter({...filter, firstName:e.target.value})} />
          <input placeholder="Last name" value={filter.lastName} onChange={e=>setFilter({...filter, lastName:e.target.value})} />
        </div>
        <div className="form-row">
          <input placeholder="Email" value={filter.email} onChange={e=>setFilter({...filter, email:e.target.value})} />
          <input placeholder="Department" value={filter.department} onChange={e=>setFilter({...filter, department:e.target.value})} />
        </div>
        <div style={{display:'flex',justifyContent:'flex-end',gap:8}}>
          <button className="btn secondary" onClick={onClose}>Cancel</button>
          <button className="btn" onClick={()=>{onApply(filter); onClose()}}>Apply</button>
        </div>
      </div>
    </div>
  )
}
