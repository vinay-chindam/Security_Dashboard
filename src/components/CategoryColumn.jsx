
import React, { useState } from 'react';
import WidgetCard from './WidgetCard';
import AddWidgetModal from './AddWidgetModal';
import { useDashboard } from '../context/DashboardContext';

export default function CategoryColumn({ category, search }){
  const [open, setOpen] = useState(false);
  const [showCheckboxes, setShowCheckboxes] = useState(false);
  const { removeWidget } = useDashboard();

  const widgets = category.widgets.filter(w=>(w.name + ' ' + w.text).toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="section">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <strong>{category.name}</strong>
        <div style={{display:'flex',gap:8}}>
          <button className="btn" onClick={()=>setOpen(true)}>+ Add Widget</button>
          <button className="btn btn-ghost" onClick={()=>setShowCheckboxes(s=>!s)}>{showCheckboxes ? 'Hide Uncheck':'Uncheck Widgets'}</button>
        </div>
      </div>

      <div style={{marginTop:12}}>
        {widgets.length === 0 ? <p style={{color:'#556'}}>No widgets found</p> : widgets.map(w=>(
          <WidgetCard key={w.id} widget={w} onRemove={(id)=>removeWidget(category.id,id)} />
        ))}
      </div>

      {showCheckboxes && (
        <div className="checkbox-panel">
          <div style={{fontWeight:600,marginBottom:8}}>Uncheck to remove</div>
          {category.widgets.map(w=>(
            <div key={w.id} style={{marginBottom:6}}>
              <label><input type="checkbox" defaultChecked onChange={(e)=>{ if(!e.target.checked){ removeWidget(category.id,w.id) } }} /> {' '}{w.name}</label>
            </div>
          ))}
        </div>
      )}

      {open && <AddWidgetModal categoryId={category.id} onClose={()=>setOpen(false)} />}
    </div>
  );
}
