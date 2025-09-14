
import React from 'react';
import { DashboardProvider } from './context/DashboardContext';
import Dashboard from './components/Dashboard';

export default function App(){
  return (
    <div className="app-wrap">
      <DashboardProvider>
        <Dashboard />
      </DashboardProvider>
    </div>
  );
}
