import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { X } from 'lucide-react';
import SemFeeTable from './SemFeeTable';
import '../styles/FeeCollectionStatus.css';
import api from '../utils/api';

const FeeCollectionStatus = ({ onMonthSelect, selectedMonth }) => {
  // Hardcoded data to replace backend API calls
  const [barData, setBarData] = useState([
    { college: "Anna University", fees: 45 },
    { college: "VIT University", fees: 38 },
    { college: "SRM University", fees: 42 },
    { college: "Amrita University", fees: 35 },
    { college: "SSN College of Engineering", fees: 28 },
    { college: "PSG College of Technology", fees: 32 },
    { college: "Thiagarajar College of Engineering", fees: 25 },
    { college: "MIT Campus", fees: 22 },
    { college: "CEG Campus", fees: 18 },
    { college: "Coimbatore Institute of Technology", fees: 20 },
    { college: "Madras Institute of Technology", fees: 15 },
    { college: "Kumaraguru College of Technology", fees: 12 }
  ]);
  const [pieData, setPieData] = useState([]);
  const [selectedCollege, setSelectedCollege] = useState(null);
  const [totalCollected, setTotalCollected] = useState(93450000); // 332 * 350000 (sum of fees)
  const [totalPending, setTotalPending] = useState(271250000); // 775 * 350000 (total students)
  const [totalStudents, setTotalStudents] = useState(775);
  const [lastUpdate, setLastUpdate] = useState('15/12/2024');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulate data loading without API calls
    setLoading(false);
    setError(null);
    setLastUpdate('15/12/2024');
    // Calculate total collected from hardcoded bar data
    const totalFees = barData.reduce((sum, item) => sum + (item.fees * 350000), 0);
    setTotalCollected(totalFees);
  }, []);

  useEffect(() => {
    setPieData([
      { name: 'Collected Fees', value: totalCollected, color: '#1de9b6' },
      { name: 'Pending Fees', value: totalPending - totalCollected, color: '#ff5252' },
    ]);
  }, [totalCollected, totalPending]);

  const handleBarClick = (data) => {
    if (selectedCollege === data.college) {
      setSelectedCollege(null);
    } else {
      setSelectedCollege(data.college);
    }
  };

  const clearFilter = () => {
    setSelectedCollege(null);
  };

  return (
    <div className="fee-collection-container">
      <div className="charts-container">
        <div className="fee-chart-section">
          <div className="fee-chart-header">
            <h3 className="fee-title">University Fee Status</h3>
            <p className="fee-subtitle">
              Last updated: {lastUpdate}
              {selectedCollege && (
                <span className="filter-badge">
                  Filtering by: <strong>{selectedCollege}</strong>
                  <button 
                    onClick={clearFilter} 
                    className="clear-filter-btn"
                    style={{ 
                      background: 'none', 
                      border: 'none',
                      cursor: 'pointer',
                      marginLeft: '5px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '2px'
                    }}
                  >
                    <X size={16} />
                  </button>
                </span>
              )}
            </p>
          </div>
          <div>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={barData} margin={{ top: 20, right: 10, left: 50, bottom: 5 }}>
                <XAxis 
                  dataKey="college" 
                  interval={0}
                  angle={-45}
                  textAnchor="end"
                  height={120}
                  onClick={(e) => {
                    const college = e.value;
                    handleBarClick({ college });
                  }}
                  style={{ cursor: 'pointer' }}
                  tick={{ fontSize: 12 }}
                />
                <YAxis width={50} />
                <Tooltip />
                <Bar 
                  dataKey="fees" 
                  fill="#8884d8" 
                  fillOpacity={0.8} 
                  onClick={(data) => handleBarClick(data)} 
                  cursor="pointer"
                >
                  {barData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.college === selectedCollege ? '#5151C6' : '#8884d8'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="fee-chart-section">
          <div className="fee-chart-header">
            <h3 className="fee-title">Fee Summary</h3>
            <p className="fee-subtitle">Last updated: {lastUpdate}</p>
          </div>
          <div className="fee-chart-content">
            <div className="pie-chart-container">
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={100}
                    outerRadius={130}
                    paddingAngle={0}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => `₹${value.toLocaleString()}`}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      padding: '8px 12px',
                      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
      <SemFeeTable selectedCollege={selectedCollege} />
    </div>
  );
};

export default FeeCollectionStatus;
