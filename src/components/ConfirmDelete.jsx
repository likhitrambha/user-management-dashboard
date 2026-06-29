import React from 'react'

export default function ConfirmDelete({ onConfirm, onCancel, user }){
  return (
    <div className="modal" onClick={onCancel}>
      <div className="panel" onClick={e=>e.stopPropagation()}>
        <h3>Confirm Delete</h3>
        <p>Are you sure you want to delete {user.firstName} {user.lastName}?</p>
        <div style={{display:'flex',justifyContent:'flex-end',gap:8}}>
          <button className="btn secondary" onClick={onCancel}>Cancel</button>
          <button className="btn" onClick={()=>onConfirm(user.id)}>Delete</button>
        </div>
      </div>
    </div>
  )
}
