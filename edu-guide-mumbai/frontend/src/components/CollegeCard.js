import React from 'react';
import { Link } from 'react-router-dom';
import {
    MapPinIcon,
    StarIcon,
    BookmarkIcon,
    CheckCircleIcon
} from '@heroicons/react/24/outline';
import { BookmarkIcon as BookmarkSolidIcon } from '@heroicons/react/24/solid';
import { useAuthStore, useComparisonStore } from '../context/store';
import { userAPI } from '../services/api';
import toast from 'react-hot-toast';

const CollegeCard = ({ college, saved = false, onSaveToggle }) => {
    const { isAuthenticated } = useAuthStore();
    const { addCollege, removeCollege, selectedColleges } = useComparisonStore();
    const [isSaved, setIsSaved] = React.useState(saved);
    const [isLoading, setIsLoading] = React.useState(false);

    const isInComparison = selectedColleges.some(c => c.college_id === college.college_id);

    const handleSave = async (e) => {
        e.preventDefault();
        
        if (!isAuthenticated) {
            toast.error('Please login to save colleges');
            return;
        }

        setIsLoading(true);
        try {
            if (isSaved) {
                await userAPI.removeSavedCollege(college.college_id);
                setIsSaved(false);
                toast.success('College removed from saved list');
                if (onSaveToggle) onSaveToggle();
            } else {
                await userAPI.saveCollege(college.college_id);
                setIsSaved(true);
                toast.success('College saved successfully');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to save college');
        } finally {
            setIsLoading(false);
        }
    };

    const handleComparisonToggle = (e) => {
        e.preventDefault();
        
        if (isInComparison) {
            removeCollege(college.college_id);
            toast.success('Removed from comparison');
        } else {
            if (selectedColleges.length >= 4) {
                toast.error('You can compare maximum 4 colleges');
                return;
            }
            addCollege(college);
            toast.success('Added to comparison');
        }
    };

    const streams = college.streams?.split(',') || [];
    const rating = parseFloat(college.average_rating) || 0;

    return (
        <div className="card group">
            <Link to={`/colleges/${college.college_id}`}>
                {/* College Type Badge */}
                <div className="flex items-center justify-between mb-3">
                    <span className="tag">{college.college_type}</span>
                    <div className="flex gap-2">
                        <button
                            onClick={handleSave}
                            disabled={isLoading}
                            className="p-2 hover:bg-primary-100 rounded-lg transition-colors"
                            title={isSaved ? 'Remove from saved' : 'Save college'}
                        >
                            {isSaved ? (
                                <BookmarkSolidIcon className="w-5 h-5 text-primary-500" />
                            ) : (
                                <BookmarkIcon className="w-5 h-5 text-neutral-400" />
                            )}
                        </button>
                        <button
                            onClick={handleComparisonToggle}
                            className={`p-2 rounded-lg transition-colors ${
                                isInComparison 
                                    ? 'bg-primary-500 text-white' 
                                    : 'hover:bg-primary-100 text-neutral-400'
                            }`}
                            title={isInComparison ? 'Remove from comparison' : 'Add to comparison'}
                        >
                            <CheckCircleIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* College Name */}
                <h3 className="text-h3 mb-2 group-hover:text-primary-500 transition-colors">
                    {college.college_name}
                </h3>

                {/* Location */}
                <div className="flex items-center gap-2 text-neutral-400 mb-3">
                    <MapPinIcon className="w-4 h-4" />
                    <span className="text-small">{college.city}</span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, index) => (
                            <StarIcon
                                key={index}
                                className={`w-4 h-4 ${
                                    index < Math.floor(rating)
                                        ? 'fill-warning text-warning'
                                        : 'text-neutral-400'
                                }`}
                            />
                        ))}
                    </div>
                    <span className="font-semibold text-neutral-700">{rating.toFixed(1)}</span>
                    <span className="text-small text-neutral-400">
                        ({college.total_reviews} reviews)
                    </span>
                </div>

                {/* Streams */}
                {streams.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-4">
                        {streams.slice(0, 3).map((stream, index) => (
                            <span key={index} className="tag text-xs">
                                {stream.trim()}
                            </span>
                        ))}
                        {streams.length > 3 && (
                            <span className="tag text-xs">+{streams.length - 3} more</span>
                        )}
                    </div>
                )}

                {/* Description */}
                {college.description && (
                    <p className="text-small text-neutral-400 line-clamp-2">
                        {college.description}
                    </p>
                )}

                {/* View Details Button */}
                <div className="mt-4 pt-4 border-t border-neutral-400">
                    <span className="text-primary-500 font-semibold group-hover:underline">
                        View Details →
                    </span>
                </div>
            </Link>
        </div>
    );
};

export default CollegeCard;
