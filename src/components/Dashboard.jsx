import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import SearchBar from './SearchBar';
import CategoryColumn from './CategoryColumn';
import ChartCard from './ChartCard';
import { cspmData, cwppData, registryData } from '../data/chartData';

export default function Dashboard() {
  const { data, allWidgets } = useDashboard();
  const [search, setSearch] = useState('');

  const catById = (id) => data.categories.find(c => c.id === id) || { widgets: [] };

  const totalCloudAccounts = cspmData.cloudAccounts.reduce((sum, d) => sum + d.value, 0);
  const totalRisk = cspmData.riskAssessment.reduce((sum, d) => sum + d.value, 0);

  const totalNamespaceAlerts = cwppData.namespaceAlerts.reduce((sum, d) => sum + d.alerts, 0);
  const totalWorkloadAlerts = cwppData.workloadAlerts.reduce((sum, d) => sum + d.alerts, 0);

  const totalImageRisk = registryData.imageRisk.reduce((sum, d) => sum + d.value, 0);

  const severityData = [
    {
      name: "Vulnerabilities",
      Critical: 9,
      High: 150,
      Medium: 100,
      Low: 60
    }
  ];
  const totalSeverity = Object.values(severityData[0]).reduce(
    (sum, val) => (typeof val === "number" ? sum + val : sum),
    0
  );

  return (
    <div>
      <div className="header">
        <div className="title">Security Dashboard</div>
        <div className="controls">
          <div className="search-input">
            <SearchBar value={search} onChange={setSearch} />
          </div>
        </div>
      </div>

      <div className="grid" style={{ marginBottom: 18 }}>
        <div className="section" style={{ padding: 16 }}>
          <h2>CSPM Executive Dashboard</h2>
          <div className="section-row" style={{ marginTop: 12 }}>
            <div>
              <ChartCard
                title={`Cloud Accounts (Total: ${totalCloudAccounts})`}
                type="pie"
                data={cspmData.cloudAccounts}
                dataKey="value"
              />
            </div>
            <div>
              <ChartCard
                title={`Cloud Account Risk Assessment (Total: ${totalRisk})`}
                type="pie"
                data={cspmData.riskAssessment}
                dataKey="value"
              />
            </div>
            <div className="widget-column">
              <CategoryColumn category={catById('cspm')} search={search} />
            </div>
          </div>
        </div>

        <div className="section" style={{ padding: 16 }}>
          <h2>CWPP Dashboard</h2>
          <div className="section-row" style={{ marginTop: 12 }}>
            <ChartCard
              title={`Top 5 Namespace Alerts (Total: ${totalNamespaceAlerts})`}
              type="bar"
              data={cwppData.namespaceAlerts}
              dataKey="alerts"
            />
            <ChartCard
              title={`Workload Alerts (Total: ${totalWorkloadAlerts})`}
              type="bar"
              data={cwppData.workloadAlerts}
              dataKey="alerts"
            />
            <div className="widget-column">
              <CategoryColumn category={catById('cwpp')} search={search} />
            </div>
          </div>
        </div>
      </div>

      <div className="section" style={{ marginBottom: 18 }}>
        <h2>Registry Scan</h2>
        <div className="section-row" style={{ marginTop: 12 }}>
          <ChartCard
            title={`Image Risk Assessment (Total: ${totalImageRisk})`}
            type="pie"
            data={registryData.imageRisk}
            dataKey="value"
          />
          <ChartCard
            title={`Image Security Issues (Total: ${totalSeverity})`}
            type="stackedBar"
            data={severityData}
          />
          <div className="widget-column">
            <CategoryColumn category={catById('registry')} search={search} />
          </div>
        </div>
      </div>

      <div className="flat-list">
        <strong>All widgets (flat view)</strong>
        <div style={{ marginTop: 8 }}>
          {allWidgets
            .filter(w =>
              (w.name + ' ' + w.text + ' ' + w.categoryName)
                .toLowerCase()
                .includes(search.toLowerCase())
            )
            .map(w => (
              <div
                key={w.id}
                style={{ padding: '6px 0', borderBottom: '1px dashed #f0f4ff' }}
              >
                <strong>{w.name}</strong>{' '}
                <span style={{ color: '#556' }}>— {w.categoryName}</span>
                <div style={{ fontSize: 13, color: '#666' }}>{w.text}</div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
