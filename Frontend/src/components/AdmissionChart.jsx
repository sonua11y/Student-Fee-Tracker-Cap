import React, { useState, useEffect, useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { X } from 'lucide-react';
import '../styles/AdmissionChart.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const AdmissionChart = ({ onCollegeSelect, selectedCollege }) => {
  // Hardcoded data to replace backend API calls
  const [data, setData] = useState([
    { College: "Anna University", count: 120 },
    { College: "VIT University", count: 98 },
    { College: "SRM University", count: 85 },
    { College: "Amrita University", count: 76 },
    { College: "SSN College of Engineering", count: 62 },
    { College: "PSG College of Technology", count: 58 },
    { College: "Thiagarajar College of Engineering", count: 45 },
    { College: "MIT Campus", count: 42 },
    { College: "CEG Campus", count: 38 },
    { College: "Coimbatore Institute of Technology", count: 35 },
    { College: "Madras Institute of Technology", count: 32 },
    { College: "Kumaraguru College of Technology", count: 28 }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState('15/12/2024');

  useEffect(() => {
    // Simulate data loading without API calls
    setLoading(false);
    setError(null);
    setLastUpdate('15/12/2024');
  }, []);

  const chartData = useMemo(() => {
    if (!data || !Array.isArray(data)) return null;

    // Data is already in the correct format from the backend
    const sortedColleges = data
      .filter(item => item.College && item.College !== "Unknown")
      .sort((a, b) => b.count - a.count);

    return {
      labels: sortedColleges.map(item => item.College),
      datasets: [
        {
          label: 'Number of Students',
          data: sortedColleges.map(item => item.count),
          backgroundColor: sortedColleges.map(item => 
            item.College === selectedCollege 
              ? 'rgba(75, 192, 192, 0.8)'  
              : 'rgba(75, 192, 192, 0.4)'
          ),
          borderColor: 'rgb(57, 169, 169)',
          borderWidth: 1,
          barThickness: 40,
          maxBarThickness: 50,
        },
      ],
    };
  }, [data, selectedCollege]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    layout: {
      padding: {
        left: 10,
        right: 30,
        top: 20,
        bottom: 20
      }
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        titleColor: '#333',
        bodyColor: '#666',
        borderColor: '#ddd',
        borderWidth: 1,
        padding: 10,
        cornerRadius: 4,
        displayColors: false,
        callbacks: {
          label: function(context) {
            return `Students: ${context.raw}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: false
        },
        ticks: {
          stepSize: 20,
          padding: 10,
          font: {
            size: 12
          }
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 12
          }
        }
      }
    },
    onClick: (event, elements) => {
      if (elements.length > 0) {
        const index = elements[0].index;
        const college = chartData.labels[index];
        onCollegeSelect(college === selectedCollege ? null : college);
      }
    },
    interaction: {
      intersect: true,
      mode: 'nearest'
    }
  };

  if (!chartData) return <div>No data available</div>;

  return (
    <div className="admission-chart-container">
      <div className="chart-header">
        <h3 className="chart-title">College-wise Status</h3>
        <p className="chart-subtitle">
          Last updated: {lastUpdate}
          {selectedCollege && (
            <span className="filter-badge" style={{ color: 'rgba(75, 192, 192, 0.9)' }}>
              Filtering by: <strong>{selectedCollege}</strong>
              <button 
                onClick={() => onCollegeSelect(null)} 
                className="clear-filter-btn"
                style={{ 
                  background: 'none', 
                  border: 'none',
                  cursor: 'pointer',
                  marginLeft: '5px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '2px',
                  color: 'rgba(75, 192, 192, 0.9)'
                }}
              >
                <X size={16} />
              </button>
            </span>
          )}
        </p>
      </div>
      <div className="chart-content">
        {loading ? (
          <div>Loading...</div>
        ) : error ? (
          <div>Error: {error}</div>
        ) : (
          <Bar data={chartData} options={options} />
        )}
      </div>
    </div>
  );
};

export default AdmissionChart;
