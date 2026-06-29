import React, { useEffect, useState, useMemo } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import FilterPopup from './components/FilterPopup'
import UserTable from './components/UserTable'
import Pagination from './components/Pagination'
import UserForm from './components/UserForm'
import ConfirmDelete from './components/ConfirmDelete'
import * as userService from './api/userService'

const mapUser = (user)=>{
  const names = (user.name||'').split(' ')
  return {
    id: user.id,
    firstName: names[0]||'',
    lastName: names.slice(1).join(' ')||'',
    email: user.email||'',
    department: user.department || 'IT'
  }
}

export default function App(){
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [filter, setFilter] = useState(null)
  const [sortField, setSortField] = useState('id')
  const [sortOrder, setSortOrder] = useState('asc')

  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)

  useEffect(()=>{ fetchUsers() }, [])

  const fetchUsers = async ()=>{
    setLoading(true); setError('')
    try{
      const res = await userService.getUsers()
      const mapped = res.data.map(u=>({...mapUser(u), department: ['IT','Engineering','Sales','HR'][u.id%4]}))
      setUsers(mapped)
    }catch(e){
      setError('Failed to load users')
    }finally{ setLoading(false) }
  }

  const filtered = useMemo(()=>{
    let list = users
    if(search){
      const q = search.toLowerCase()
      list = list.filter(u=> u.firstName.toLowerCase().includes(q) || u.lastName.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
    }
    if(filter){
      if(filter.firstName) list = list.filter(u=>u.firstName.toLowerCase().includes(filter.firstName.toLowerCase()))
      if(filter.lastName) list = list.filter(u=>u.lastName.toLowerCase().includes(filter.lastName.toLowerCase()))
      if(filter.email) list = list.filter(u=>u.email.toLowerCase().includes(filter.email.toLowerCase()))
      if(filter.department) list = list.filter(u=>u.department.toLowerCase().includes(filter.department.toLowerCase()))
    }
    return list
  },[users, search, filter])

  const sorted = useMemo(()=>{
    const s = [...filtered].sort((a,b)=>{
      const A = (a[sortField]||'').toString().toLowerCase()
      const B = (b[sortField]||'').toString().toLowerCase()
      return sortOrder==='asc'? A.localeCompare(B): B.localeCompare(A)
    })
    return s
  },[filtered, sortField, sortOrder])

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const visible = sorted.slice((currentPage-1)*pageSize, (currentPage-1)*pageSize + pageSize)

  useEffect(()=>{ if(currentPage>totalPages) setCurrentPage(1) },[totalPages])

  const handleSort = (field)=>{
    if(sortField===field) setSortOrder(o=>o==='asc'?'desc':'asc')
    else { setSortField(field); setSortOrder('asc') }
  }

  const handleSave = async (data)=>{
    try{
      if(editing){
        await userService.updateUser(editing.id, data)
        setUsers(prev=> prev.map(u=> u.id===editing.id? {...u, ...data}:u))
      } else {
        const res = await userService.createUser(data)
        const created = { id: res.data.id || (Math.max(0,...users.map(u=>u.id))+1), ...data }
        setUsers(prev=> [created, ...prev])
      }
    }catch(e){ setError('API operation failed') }
  }

  const handleDelete = async (user)=>{
    setConfirmDelete(user)
  }

  const confirmDeleteNow = async (id)=>{
    try{
      await userService.deleteUser(id)
      setUsers(prev=> prev.filter(u=>u.id!==id))
      setConfirmDelete(null)
    }catch(e){ setError('Delete failed') }
  }

  return (
    <div className="app">
      <Header onAdd={()=>{setEditing(null); setShowForm(true)}} />
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:8,marginBottom:8}}>
        <SearchBar value={search} onChange={v=>{setSearch(v); setCurrentPage(1)}} />
        <div className="controls">
          <button className="btn secondary" onClick={()=>setFilterOpen(true)}>Filter</button>
          <button className="btn secondary" onClick={fetchUsers}>Refresh</button>
        </div>
      </div>
      {error && <div className="error">{error}</div>}
      {loading? <div>Loading...</div> : (
        <>
          <UserTable users={visible} onEdit={(u)=>{setEditing(u); setShowForm(true)}} onDelete={handleDelete} onSort={handleSort} sortField={sortField} sortOrder={sortOrder} />
          <Pagination pageSize={pageSize} onPageSizeChange={s=>{setPageSize(s); setCurrentPage(1)}} currentPage={currentPage} totalPages={totalPages} onPrev={()=>setCurrentPage(p=>Math.max(1,p-1))} onNext={()=>setCurrentPage(p=>Math.min(totalPages,p+1))} />
        </>
      )}

      {filterOpen && <FilterPopup initial={filter} onApply={(f)=>{setFilter(f); setCurrentPage(1)}} onClose={()=>setFilterOpen(false)} />}
      {showForm && <UserForm initial={editing} onClose={()=>setShowForm(false)} onSave={handleSave} />}
      {confirmDelete && <ConfirmDelete user={confirmDelete} onConfirm={confirmDeleteNow} onCancel={()=>setConfirmDelete(null)} />}
    </div>
  )
}
