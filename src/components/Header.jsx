import React from 'react'

export default function Header({ onAdd }){
  return (
    <div className="header">
      <h1>User Management Dashboard</h1>
      <div className="controls">
        <button className="btn" onClick={onAdd}>Add User</button>
      </div>
    </div>
  )
}
