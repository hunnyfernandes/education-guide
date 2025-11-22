import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { collegeAPI } from '../services/api';
import { useComparisonStore } from '../context/store';
import toast from 'react-hot-toast';
import { XMarkIcon } from '@heroicons/react/24/outline';

const ComparePage = () => {
    const navigate = useNavigate();
    const { selectedColleges, removeCollege, clearComparison } = useComparisonStore();
    const [comparisonData, setComparisonData] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (selectedColleges.length === 0) {
            toast.error('Please select colleges to compare');
            navigate('/colleges');
        } else if (selectedColleges.length >= 2) {
            fetchComparisonData();
        }
    }, [selectedColleges]);

    const fetchComparisonData = async () => {
        setLoading(true);
        try {
            const collegeIds = selectedColleges.map(c => c.college_id);
            const response = await collegeAPI.compare(collegeIds);
            setComparisonData(response.data.data);
        } catch (error) {
            toast.error('Failed to load comparison data');
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = (collegeId) => {
        removeCollege(collegeId);
        if (selectedColleges.length <= 2) {
            navigate('/colleges');
        }
    };

    return (
        <div className="container-main py-8">
            <div className="flex justify-between items-center mb-8">
                <h1>Compare Colleges</h1>
                <button
                    onClick={clearComparison}
                    className="btn-secondary"
                >
                    Clear All
                </button>
            </div>

            {loading ? (
                <div className="text-center py-12">Loading comparison...</div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full bg-white rounded-lg shadow-md">
                        <thead>
                            <tr className="border-b border-neutral-400">
                                <th className="p-4 text-left">Attribute</th>
                                {comparisonData.map(college => (
                                    <th key={college.college_id} className="p-4">
                                        <div className="flex justify-between items-start">
                                            <span>{college.college_name}</span>
                                            <button
                                                onClick={() => handleRemove(college.college_id)}
                                                className="ml-2 p-1 hover:bg-red-100 rounded"
                                            >
                                                <XMarkIcon className="w-4 h-4 text-error" />
                                            </button>
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {/* TODO: Add comparison rows for:
                                - Rating
                                - College Type
                                - Established Year
                                - Streams
                                - Average Fees
                                - Facilities
                                - Placement Stats
                                - Location
                            */}
                            <tr className="border-b border-neutral-400">
                                <td className="p-4 font-semibold">Rating</td>
                                {comparisonData.map(college => (
                                    <td key={college.college_id} className="p-4 text-center">
                                        {parseFloat(college.average_rating).toFixed(1)} ⭐
                                    </td>
                                ))}
                            </tr>
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ComparePage;
