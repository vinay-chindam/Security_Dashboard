
import React from 'react';

export default function WidgetCard({ widget, onRemove }){
  return (
    <div className="widget">
      <button style={{position:'absolute',right:8,top:8,border:'none',background:'transparent',fontSize:16,cursor:'pointer'}} onClick={()=>onRemove(widget.id)}>×</button>
      <h4>{widget.name}</h4>
      <p>{widget.text}</p>
    </div>
  );
}
