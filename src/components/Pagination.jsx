import React from 'react'

export default function Pagination({ pageSize, onPageSizeChange, currentPage, totalPages, onPrev, onNext }){
  return (
    <div className="footer">
      <div className="pagination">
        <label>Page size: </label>
        <select value={pageSize} onChange={e=>onPageSizeChange(Number(e.target.value))}>
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
      </div>
      <div>
        <button className="btn secondary" onClick={onPrev} disabled={currentPage<=1}>Prev</button>
        <span style={{margin:'0 8px'}}>Page {currentPage} / {totalPages}</span>
        <button className="btn" onClick={onNext} disabled={currentPage>=totalPages}>Next</button>
      </div>
    </div>
  )
}
