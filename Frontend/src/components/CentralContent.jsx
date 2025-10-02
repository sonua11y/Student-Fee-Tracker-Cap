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
    { college: 'Alliance University, Bengaluru', count: 5 },
    { college: 'AMET University, Chennai', count: 4 },
    { college: 'Chitkara University, Baddi', count: 4 },
    { college: 'JECRC University, Jaipur', count: 4 },
    { college: 'KARE, Srivilliputhur', count: 4 },
    { college: 'LPU, Jalandhar', count: 4 },
    { college: 'MIT-ADT, Pune', count: 4 },
    { college: 'NICHE, Kanyakumari', count: 4 },
    { college: 'RV University, Bengaluru', count: 4 },
    { college: 'Yenepoya University, Mangaluru', count: 3 }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [barData, setBarData] = useState([]);
  const [totalCollected, setTotalCollected] = useState(21000000);
  const [totalPending, setTotalPending] = useState(52500000);
  const [totalStudents, setTotalStudents] = useState(150);
  const [waterfallData, setWaterfallData] = useState([
    { name: 'Alliance University, Bengaluru', value: -2, color: '#f44336' },
    { name: 'AMET University, Chennai', value: -1, color: '#f44336' },
    { name: 'Chitkara University, Baddi', value: -1, color: '#f44336' },
    { name: 'JECRC University, Jaipur', value: -1, color: '#f44336' },
    { name: 'KARE, Srivilliputhur', value: -1, color: '#f44336' },
    { name: 'LPU, Jalandhar', value: -1, color: '#f44336' },
    { name: 'MIT-ADT, Pune', value: -1, color: '#f44336' },
    { name: 'NICHE, Kanyakumari', value: -1, color: '#f44336' },
    { name: 'RV University, Bengaluru', value: -1, color: '#f44336' },
    { name: 'Yenepoya University, Mangaluru', value: -1, color: '#f44336' }
  ]);
  const [fillingData, setFillingData] = useState([
    {
      type: "Fast Filling",
      count: 6,
      colleges: [
        "Alliance University, Bengaluru",
        "AMET University, Chennai",
        "Chitkara University, Baddi",
        "JECRC University, Jaipur",
        "Kalasalingam Academy of Research and Education (KARE), Srivilliputhur",
        "Lovely Professional University, Jalandhar"
      ]
    },
    {
      type: "Slow Filling",
      count: 4,
      colleges: [
        "MIT-ADT, Pune",
        "NICHE, Kanyakumari",
        "RV University, Bengaluru",
        "Yenepoya University, Mangaluru"
      ]
    }
  ]);
  const [previousYearsData, setPreviousYearsData] = useState([
    { university: 'Alliance University, Bengaluru', '2023': 12, '2024': 15, '2025': 18 },
    { university: 'AMET University, Chennai', '2023': 11, '2024': 14, '2025': 17 },
    { university: 'Chitkara University, Baddi', '2023': 10, '2024': 13, '2025': 16 },
    { university: 'JECRC University, Jaipur', '2023': 9, '2024': 12, '2025': 15 },
    { university: 'KARE, Srivilliputhur', '2023': 9, '2024': 12, '2025': 15 },
    { university: 'LPU, Jalandhar', '2023': 9, '2024': 12, '2025': 15 },
    { university: 'MIT-ADT, Pune', '2023': 8, '2024': 11, '2025': 14 },
    { university: 'NICHE, Kanyakumari', '2023': 8, '2024': 11, '2025': 14 },
    { university: 'RV University, Bengaluru', '2023': 7, '2024': 10, '2025': 13 },
    { university: 'Yenepoya University, Mangaluru', '2023': 7, '2024': 10, '2025': 13 }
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
                  <BarChart data={(function() {
                    let cumulative = 0;
                    return waterfallData.map(item => {
                      const dataPoint = { ...item, baseline: cumulative };
                      cumulative += item.value;
                      return dataPoint;
                    });
                  })()} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
                    {/* Transparent baseline to create waterfall offsets */}
                    <Bar dataKey="baseline" stackId="a" fill="transparent" />
                    <Bar dataKey="value" stackId="a" fill="#8884d8">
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
                        domain={[0, 6]} 
                        tickCount={7}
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