
import React, { createContext, useContext, useEffect, useState } from 'react';
import initialData from '../data/dashboard.json';

const DashboardContext = createContext();
export const useDashboard = () => useContext(DashboardContext);

function makeId(){
  return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,9);
}

export const DashboardProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    try {
      const raw = localStorage.getItem('security-dashboard-data');
      return raw ? JSON.parse(raw) : initialData;
    } catch (e){
      return initialData;
    }
  });

  useEffect(() => {
    localStorage.setItem('security-dashboard-data', JSON.stringify(data));
  }, [data]);

  const addWidget = (categoryId, widgetName, widgetText) => {
    const newWidget = { id: makeId(), name: widgetName, text: widgetText };
    setData(prev => ({
      ...prev,
      categories: prev.categories.map(cat => cat.id === categoryId ? { ...cat, widgets: [...cat.widgets, newWidget] } : cat)
    }));
  };

  const removeWidget = (categoryId, widgetId) => {
    setData(prev => ({
      ...prev,
      categories: prev.categories.map(cat => cat.id === categoryId ? { ...cat, widgets: cat.widgets.filter(w => w.id !== widgetId) } : cat)
    }));
  };

  const allWidgets = data.categories.flatMap(cat => cat.widgets.map(w => ({ ...w, categoryId: cat.id, categoryName: cat.name })));

  return (
    <DashboardContext.Provider value={{ data, addWidget, removeWidget, allWidgets }}>
      {children}
    </DashboardContext.Provider>
  );
};
