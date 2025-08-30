import React, { useState, useEffect } from 'react';
import MetricCard from './MetricCard';
import { Zap, Lightbulb, AlertCircle, Bike } from 'lucide-react';
import api from '../utils/api';

const MetricsData = () => {
    // Hardcoded data to replace backend API calls
    const [metrics, setMetrics] = useState({
        fastFillingColleges: 8,
        totalGirls: 285,
        semFeePaid: 332,
        withdrawn: 45
    });

    useEffect(() => {
        // Simulate data loading without API calls - no actual API calls needed
        setMetrics({
            fastFillingColleges: 8,
            totalGirls: 285,
            semFeePaid: 332,
            withdrawn: 45
        });
    }, []);

    if (!metrics) return <div>Loading metrics...</div>;

    return (
        <div className="metrics-container">
            <div className="metrics-grid">
                <MetricCard
                    title="Fast Filling Colleges"
                    value={metrics.fastFillingColleges}
                    bgColor="bg-yellow"
                    icon={<Zap size={25} color="#000" />}
                />
                <MetricCard
                    title="Number of Girls"
                    value={metrics.totalGirls}
                    bgColor="bg-blue"
                    icon={<Lightbulb size={25} color="#000" />}
                />
                <MetricCard
                    title="No. of Semester Fee Paid Students"
                    value={metrics.semFeePaid}
                    bgColor="bg-orange"
                    icon={<AlertCircle size={25} color="#000" />}
                />
                <MetricCard
                    title="Withdrawn seats"
                    value={metrics.withdrawn}
                    bgColor="bg-pink"
                    icon={<Bike size={25} color="#000" />}
                />
            </div>
        </div>
    );
};

export default MetricsData; 