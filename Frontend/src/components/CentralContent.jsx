import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, LineChart, Line } from 'recharts';
import '../styles/CentralContent.css';
import api from '../utils/api';

const CentralContent = ({ activeSubTab }) => {
  // Hardcoded data to replace all backend API calls
  const [pieData, setPieData] = useState([
    { name: 'Collected Fees', value: 116200000, color: '#1de9b6' },
    { name: 'Pending Fees', value: 155050000, color: '#ff5252' },
  ]);
  const [collectedPercentage, setCollectedPercentage] = useState(42.8);
  const [selectedCollege, setSelectedCollege] = useState(null);
  const [femaleData, setFemaleData] = useState([
    { college: 'Anna University', count: 8 },
    { college: 'VIT University', count: 7 },
    { college: 'SRM University', count: 6 },
    { college: 'Amrita University', count: 5 },
    { college: 'SSN College of Engineering', count: 4 },
    { college: 'PSG College of Technology', count: 4 },
    { college: 'Thiagarajar College of Engineering', count: 3 },
    { college: 'MIT Campus', count: 3 },
    { college: 'CEG Campus', count: 2 },
    { college: 'Coimbatore Institute of Technology', count: 2 },
    { college: 'Madras Institute of Technology', count: 1 },
    { college: 'Kumaraguru College of Technology', count: 1 }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [barData, setBarData] = useState([]);
  const [totalCollected, setTotalCollected] = useState(116200000);
  const [totalPending, setTotalPending] = useState(271250000);
  const [totalStudents, setTotalStudents] = useState(775);
  const [waterfallData, setWaterfallData] = useState([
    { name: 'Anna University', value: -8, color: '#f44336' },
    { name: 'VIT University', value: -6, color: '#f44336' },
    { name: 'SRM University', value: -5, color: '#f44336' },
    { name: 'Amrita University', value: -4, color: '#f44336' },
    { name: 'SSN College of Engineering', value: -3, color: '#f44336' },
    { name: 'PSG College of Technology', value: -3, color: '#f44336' },
    { name: 'Thiagarajar College of Engineering', value: -2, color: '#f44336' },
    { name: 'MIT Campus', value: -2, color: '#f44336' },
    { name: 'CEG Campus', value: -1, color: '#f44336' },
    { name: 'Others', value: -11, color: '#f44336' }
  ]);
  const [fillingData, setFillingData] = useState([
    {
      type: "Fast Filling",
      count: 8,
      colleges: ["Anna University", "VIT University", "SRM University", "Amrita University", "SSN College of Engineering", "PSG College of Technology", "Thiagarajar College of Engineering", "MIT Campus"]
    },
    {
      type: "Slow Filling",
      count: 4,
      colleges: ["CEG Campus", "Coimbatore Institute of Technology", "Madras Institute of Technology", "Kumaraguru College of Technology"]
    }
  ]);
  const [previousYearsData, setPreviousYearsData] = useState([
    { university: 'Anna University', '2023': 95, '2024': 110, '2025': 120 },
    { university: 'VIT University', '2023': 82, '2024': 90, '2025': 98 },
    { university: 'SRM University', '2023': 75, '2024': 80, '2025': 85 },
    { university: 'Amrita University', '2023': 68, '2024': 72, '2025': 76 },
    { university: 'SSN College of Engineering', '2023': 55, '2024': 58, '2025': 62 },
    { university: 'PSG College of Technology', '2023': 50, '2024': 54, '2025': 58 },
    { university: 'Thiagarajar College of Engineering', '2023': 38, '2024': 42, '2025': 45 },
    { university: 'MIT Campus', '2023': 35, '2024': 38, '2025': 42 },
    { university: 'CEG Campus', '2023': 32, '2024': 35, '2025': 38 },
    { university: 'Coimbatore Institute of Technology', '2023': 28, '2024': 32, '2025': 35 }
  ]);
  const [lastUpdate, setLastUpdate] = useState('15/12/2024');

  // Simulate last update time without API calls
  useEffect(() => {
    setLastUpdate('15/12/2024');
  }, []);

  // Update pie chart when values change
  useEffect(() => {
    setPieData([
      { name: 'Collected Fees', value: totalCollected, color: '#1de9b6' },
      { name: 'Pending Fees', value: totalPending - totalCollected, color: '#ff5252' },
    ]);
  }, [totalCollected, totalPending]);

  useEffect(() => {
    // Simulate data loading without API calls
    if (activeSubTab === 'year2025') {
      setLoading(false);
      setError(null);
      // Data is already set in state initialization
    }
  }, [activeSubTab]);

  useEffect(() => {
    // Simulate withdrawal data loading without API calls
    if (activeSubTab === 'year2025') {
      // Data is already set in state initialization
    }
  }, [activeSubTab]);

  useEffect(() => {
    // Simulate filling data loading without API calls
    if (activeSubTab === 'year2025') {
      // Data is already set in state initialization
    }
  }, [activeSubTab]);

  useEffect(() => {
    // Simulate previous years data loading without API calls
    if (activeSubTab === 'previous') {
      // Data is already set in state initialization
    }
  }, [activeSubTab]);

  // No longer needed - data is hardcoded in state

  const handleBarClick = (college) => {
    setSelectedCollege(college);
  };

  return (
    <div className="central-content">
      {activeSubTab === 'year2025' && (
        <div className="central-content-container-2">
          {/* First row of charts */}
          <div className="chart-row">
            <div className="chart-section">
              <div className="chart-header">
                <h3 className="chart-title">University Fee Status</h3>
                <p className="chart-subtitle">Last updated: {lastUpdate}</p>
              </div>
              <div className="chart-content">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={110}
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
                <div className="fee-legend">
                  <div className="fee-legend-item">
                    <div className="fee-legend-text">
                      <div className="fee-legend-title">
                        <div className="fee-legend-color-square collected"></div>
                        <p>Collected Fees</p>
                      </div>
                      <div className="fee-legend-value">₹{totalCollected.toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="fee-legend-item">
                    <div className="fee-legend-text">
                      <div className="fee-legend-title">
                        <div className="fee-legend-color-square pending"></div>
                        <p>Pending Fees</p>
                      </div>
                      <div className="fee-legend-value">₹{(totalPending - totalCollected).toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="chart-section">
              <div className="chart-header">
                <h3 className="chart-title">Seats withdrawn</h3>
                <p className="chart-subtitle">Last updated: {lastUpdate}</p>
              </div>
              <div className="chart-content">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={waterfallData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="name" 
                      angle={-45}
                      textAnchor="end"
                      height={100}
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis />
                    <Tooltip cursor={false} />
                    <Bar dataKey="value" fill="#8884d8">
                      {waterfallData.map((entry, index) => (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={entry.color} 
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Second row of charts */}
          <div className="chart-row">
            <div className="chart-section">
              <div className="chart-header">
                <h3 className="chart-title">Girls Count</h3>
                <p className="chart-subtitle">Last updated: {lastUpdate}</p>
              </div>
              <div className="chart-content">
                {loading ? (
                  <div>Loading...</div>
                ) : error ? (
                  <div>Error: {error}</div>
                ) : !femaleData.length ? (
                  <div>No data available</div>
                ) : (
                  <ResponsiveContainer width="100%" height={350}>
                    <BarChart layout="vertical" data={femaleData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <XAxis 
                        type="number" 
                        domain={[0, 10]} 
                        tickCount={11}
                      />
                      <YAxis type="category" dataKey="college" width={150} tick={{ fontSize: 12 }} />
                      <Tooltip cursor={false} />
                      <Bar dataKey="count" fill="#8884d8">
                        {femaleData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill="#e3d1f4" />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            <div className="chart-section">
              <div className="chart-header">
                <h3 className="chart-title">Colleges-Fast Filling</h3>
                <p className="chart-subtitle">Last updated: {lastUpdate}</p>
              </div>
              <div className="chart-content">
                <div className="gauge-chart-container">
                  {fillingData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={fillingData}
                          cx="50%"
                          cy="50%"
                          startAngle={180}
                          endAngle={0}
                          outerRadius={140}
                          innerRadius={110}
                          paddingAngle={0}
                          dataKey="count"
                        >
                          {fillingData.map((entry, index) => (
                            <Cell 
                              key={`cell-${index}`} 
                              fill={entry.type === "Fast Filling" ? "#4CAF50" : "#FFC107"} 
                            />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value, name, props) => {
                            const entry = fillingData.find(d => d.count === value);
                            const collegeList = entry?.colleges?.map(college => `• ${college}`).join('\n') || '';
                            return [
                              `${value} colleges`,
                              `${entry?.type || ""}\n${collegeList}`
                            ];
                          }}
                          contentStyle={{
                            whiteSpace: 'pre-line',
                            backgroundColor: 'white',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            padding: '8px 12px',
                            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div>No data available</div>
                  )}
                  <div 
                    className="gauge-needle"
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: '3px',
                      height: '110px',
                      background: '#1e293b',
                      transformOrigin: 'top',
                      transform: `translate(-50%, 0) rotate(${
                        fillingData.length > 0 
                          ? 90 + (180 * (fillingData[0]?.count || 0) / (fillingData.reduce((sum, item) => sum + item.count, 0)))
                          : 90
                      }deg)`
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {activeSubTab === 'previous' && (
        <div className="previous-years-container">
          <div className="chart-section full-width">
            <div className="chart-header">
              <h3 className="chart-title">Kalvium through the years</h3>
              <p className="chart-subtitle">Last updated: {lastUpdate}</p>
            </div>
            <div className="previous-years-chart">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={previousYearsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="university" 
                    angle={-45}
                    textAnchor="end"
                    height={100}
                    interval={0}
                    tick={{ fontSize: 11 }}
                  />
                  <YAxis />
                  <Tooltip />
                  <Legend 
                    verticalAlign="bottom" 
                    height={60}
                    wrapperStyle={{
                      paddingTop: "20px"
                    }}
                  />
                  <Line type="monotone" dataKey="2023" stroke="#8884d8" name="2023" />
                  <Line type="monotone" dataKey="2024" stroke="#82ca9d" name="2024" />
                  <Line type="monotone" dataKey="2025" stroke="#ffc658" name="2025" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CentralContent; 