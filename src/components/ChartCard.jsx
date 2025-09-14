import React from 'react';
import {
  PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer
} from 'recharts';

const SEVERITY_COLORS = {
  Critical: "#d32f2f",
  High: "#f57c00",
  Medium: "#fbc02d",
  Low: "#9e9e9e"
};

const PIE_COLORS = [
  '#6c5ce7','#00b894','#fdcb6e','#ff7675',
  '#00a8ff','#9b59b6','#e84393','#f39c12'
];

export default function ChartCard({ title, type, data, dataKey }) {
  return (
    <div className="chart-card">
      <h4 style={{ marginBottom: 8 }}>{title}</h4>
      <div style={{ width: '100%', height: 260 }}>

        {type === 'pie' && (
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                dataKey={dataKey}
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                label
              >
                {data.map((entry, idx) => (
                  <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}

        {type === 'bar' && (
          <ResponsiveContainer>
            <BarChart data={data} margin={{ left: 0, right: 0, top: 10, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey={dataKey} fill="#6c5ce7" />
            </BarChart>
          </ResponsiveContainer>
        )}

        {type === 'stackedBar' && (
          <ResponsiveContainer>
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 10, right: 30, left: 20, bottom: 10 }}
            >
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" hide />
              <Tooltip />
              <Legend />
              {Object.keys(SEVERITY_COLORS).map((key) => (
                <Bar key={key} dataKey={key} stackId="a" fill={SEVERITY_COLORS[key]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        )}

      </div>
    </div>
  );
}
