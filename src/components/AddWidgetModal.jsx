
import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';

export default function AddWidgetModal({ categoryId, onClose }){
  const { addWidget } = useDashboard();
  const [name, setName] = useState('');
  const [text, setText] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if(!name.trim()) return;
    addWidget(categoryId, name.trim(), text.trim());
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <form className="modal" onSubmit={submit}>
        <h3>Add Widget</h3>
        <input placeholder="Widget name" value={name} onChange={e=>setName(e.target.value)} />
        <textarea placeholder="Widget text" value={text} onChange={e=>setText(e.target.value)} />
        <div style={{display:'flex',justifyContent:'flex-end',gap:8,marginTop:8}}>
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary">Add</button>
        </div>
      </form>
    </div>
  );
}
