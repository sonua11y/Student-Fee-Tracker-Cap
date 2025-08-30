import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import api from '../utils/api';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const FillingStatus = () => {
    // Hardcoded data to replace backend API calls
    const [data, setData] = useState([
        { name: 'Fast Filling', value: 8 },
        { name: 'Slow Filling', value: 4 }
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

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (!data.length) {
        return <div>No data available</div>;
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="mb-4">
                <h2 className="text-2xl font-bold text-gray-800">
                    Filling Status
                </h2>
                <p className="text-gray-600 mt-1">
                    Last updated: {lastUpdate || new Date().toLocaleDateString()}
                </p>
                <p className="text-gray-500 mt-2">
                    Distribution of fast and slow filling colleges
                </p>
            </div>
            <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={150}
                        fill="#8884d8"
                        dataKey="value"
                        nameKey="name"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default FillingStatus; 