import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { collegeAPI } from '../services/api';
import CollegeCard from '../components/CollegeCard';
import toast from 'react-hot-toast';

const streams = [
    'Commerce',
    'Arts',
    'Science',
    'Management',
    'Engineering',
    'Information Technology'
];

const HomePage = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [featuredColleges, setFeaturedColleges] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFeaturedColleges();
    }, []);

    const fetchFeaturedColleges = async () => {
        try {
            const response = await collegeAPI.getFeatured();
            setFeaturedColleges(response.data.data);
        } catch (error) {
            toast.error('Failed to load featured colleges');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/colleges?search=${encodeURIComponent(searchQuery)}`);
        }
    };

    const handleStreamClick = (stream) => {
        navigate(`/colleges?stream=${encodeURIComponent(stream)}`);
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="bg-neutral-50 py-jumbo">
                <div className="container-main text-center">
                    <h1 className="mb-6">
                        Find Your Future College in Mumbai
                    </h1>
                    <p className="text-xl text-neutral-400 mb-12 max-w-2xl mx-auto">
                        Discover the best colleges, compare programs, read reviews, and make informed decisions about your education
                    </p>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} className="max-w-3xl mx-auto mb-8">
                        <div className="relative">
                            <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-neutral-400" />
                            <input
                                type="text"
                                placeholder="Search for colleges, courses, or streams..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="search-bar w-full pl-14 pr-4"
                            />
                        </div>
                    </form>

                    {/* Category Pills */}
                    <div className="flex flex-wrap justify-center gap-3">
                        {streams.map((stream) => (
                            <button
                                key={stream}
                                onClick={() => handleStreamClick(stream)}
                                className="category-pill"
                            >
                                {stream}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Statistics Section */}
            <section className="py-16 bg-white">
                <div className="container-main">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div>
                            <h2 className="text-primary-500 mb-2">200+</h2>
                            <p className="text-neutral-400">Colleges Listed</p>
                        </div>
                        <div>
                            <h2 className="text-primary-500 mb-2">10,000+</h2>
                            <p className="text-neutral-400">Student Reviews</p>
                        </div>
                        <div>
                            <h2 className="text-primary-500 mb-2">6</h2>
                            <p className="text-neutral-400">Major Streams</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Colleges Section */}
            <section className="py-16 bg-neutral-50">
                <div className="container-main">
                    <div className="text-center mb-12">
                        <h2 className="mb-4">Top Rated Colleges</h2>
                        <p className="text-neutral-400 text-lg">
                            Explore the highest-rated educational institutions in Mumbai
                        </p>
                    </div>

                    {loading ? (
                        <div className="text-center py-12">
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent"></div>
                            <p className="mt-4 text-neutral-400">Loading colleges...</p>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {featuredColleges.map((college) => (
                                    <CollegeCard key={college.college_id} college={college} />
                                ))}
                            </div>

                            <div className="text-center mt-12">
                                <Link to="/colleges" className="btn-primary">
                                    View All Colleges
                                </Link>
                            </div>
                        </>
                    )}
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 bg-white">
                <div className="container-main">
                    <div className="text-center mb-12">
                        <h2 className="mb-4">Why Choose EduGuide Mumbai?</h2>
                        <p className="text-neutral-400 text-lg">
                            Everything you need to make the right college choice
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <MagnifyingGlassIcon className="w-8 h-8 text-primary-500" />
                            </div>
                            <h3 className="mb-3">Easy Search & Filter</h3>
                            <p className="text-neutral-400">
                                Find colleges based on streams, fees, ratings, and location with our advanced filters
                            </p>
                        </div>

                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <h3 className="mb-3">Detailed Information</h3>
                            <p className="text-neutral-400">
                                Get comprehensive details about courses, fees, facilities, and placements
                            </p>
                        </div>

                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                                </svg>
                            </div>
                            <h3 className="mb-3">Compare Colleges</h3>
                            <p className="text-neutral-400">
                                Side-by-side comparison of colleges to make the best decision
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-primary-500 text-white">
                <div className="container-main text-center">
                    <h2 className="mb-4 text-white">Ready to Find Your Perfect College?</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Join thousands of students who trust EduGuide Mumbai for their college search
                    </p>
                    <Link to="/colleges" className="btn-secondary bg-white text-primary-500 hover:bg-primary-100">
                        Start Exploring
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
