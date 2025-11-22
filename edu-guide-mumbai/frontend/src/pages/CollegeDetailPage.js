import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { collegeAPI, reviewAPI, userAPI } from '../services/api';
import { useAuthStore } from '../context/store';
import toast from 'react-hot-toast';
import { StarIcon, MapPinIcon, BookmarkIcon } from '@heroicons/react/24/outline';
import { BookmarkIcon as BookmarkSolidIcon } from '@heroicons/react/24/solid';

const CollegeDetailPage = () => {
    const { id } = useParams();
    const { isAuthenticated } = useAuthStore();
    const [college, setCollege] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        fetchCollegeDetails();
        if (isAuthenticated) {
            checkIfSaved();
        }
    }, [id, isAuthenticated]);

    const fetchCollegeDetails = async () => {
        try {
            const response = await collegeAPI.getCollegeById(id);
            setCollege(response.data.data);
        } catch (error) {
            toast.error('Failed to load college details');
        } finally {
            setLoading(false);
        }
    };

    const checkIfSaved = async () => {
        try {
            const response = await userAPI.checkSavedCollege(id);
            setIsSaved(response.data.is_saved);
        } catch (error) {
            // Ignore error
        }
    };

    if (loading) {
        return <div className="container-main py-8">Loading...</div>;
    }

    if (!college) {
        return <div className="container-main py-8">College not found</div>;
    }

    return (
        <div className="min-h-screen bg-neutral-50">
            {/* Header Section */}
            <div className="bg-white border-b border-neutral-400">
                <div className="container-main py-8">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="mb-2">{college.college_name}</h1>
                            <div className="flex items-center gap-4 text-neutral-400">
                                <div className="flex items-center gap-2">
                                    <MapPinIcon className="w-5 h-5" />
                                    <span>{college.address}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <StarIcon className="w-5 h-5 fill-warning text-warning" />
                                    <span className="font-semibold text-neutral-700">
                                        {parseFloat(college.average_rating).toFixed(1)}
                                    </span>
                                    <span>({college.total_reviews} reviews)</span>
                                </div>
                            </div>
                        </div>
                        
                        {/* Save Button */}
                        {isAuthenticated && (
                            <button className="btn-secondary">
                                {isSaved ? (
                                    <BookmarkSolidIcon className="w-5 h-5" />
                                ) : (
                                    <BookmarkIcon className="w-5 h-5" />
                                )}
                                {isSaved ? 'Saved' : 'Save College'}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Content Sections */}
            <div className="container-main py-8">
                {/* TODO: About Section */}
                {/* TODO: Courses Section */}
                {/* TODO: Facilities Section */}
                {/* TODO: Admission Info Section */}
                {/* TODO: Placements Section */}
                {/* TODO: Reviews Section */}
            </div>
        </div>
    );
};

export default CollegeDetailPage;
