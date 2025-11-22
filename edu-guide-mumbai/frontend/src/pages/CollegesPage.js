import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { collegeAPI } from '../services/api';
import CollegeCard from '../components/CollegeCard';
import { useFilterStore } from '../context/store';
import toast from 'react-hot-toast';

const CollegesPage = () => {
    const [searchParams] = useSearchParams();
    const [colleges, setColleges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({});
    const { filters, setFilter } = useFilterStore();

    useEffect(() => {
        // Set initial filters from URL params
        const search = searchParams.get('search');
        const stream = searchParams.get('stream');
        if (search) setFilter('search', search);
        if (stream) setFilter('stream', stream);
    }, [searchParams, setFilter]);

    useEffect(() => {
        fetchColleges();
    }, [filters]);

    const fetchColleges = async (page = 1) => {
        setLoading(true);
        try {
            const response = await collegeAPI.getColleges({ ...filters, page });
            setColleges(response.data.data);
            setPagination(response.data.pagination);
        } catch (error) {
            toast.error('Failed to load colleges');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-main py-8">
            <h1 className="mb-8">Find Colleges in Mumbai</h1>
            
            {/* TODO: Add filter sidebar */}
            {/* TODO: Add sort options */}
            {/* TODO: Add search bar */}
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {loading ? (
                    <div>Loading...</div>
                ) : (
                    colleges.map(college => (
                        <CollegeCard key={college.college_id} college={college} />
                    ))
                )}
            </div>
            
            {/* TODO: Add pagination component */}
        </div>
    );
};

export default CollegesPage;
