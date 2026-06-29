import React from 'react'
import UserRow from './UserRow'

export default function UserTable({ users, onEdit, onDelete, onSort, sortField, sortOrder }){
  const th = (label, field)=> (
    <th onClick={()=>onSort(field)}>{label}{sortField===field? (sortOrder==='asc'? ' ▲':' ▼'):''}</th>
  )
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            {th('ID','id')}
            {th('First Name','firstName')}
            {th('Last Name','lastName')}
            {th('Email','email')}
            {th('Department','department')}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u=> <UserRow key={u.id} user={u} onEdit={onEdit} onDelete={onDelete} />)}
        </tbody>
      </table>
    </div>
  )
}
