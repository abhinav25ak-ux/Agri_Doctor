import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Share2, Save, ScanLine, AlertTriangle } from 'lucide-react';

const Result = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [analysis, setAnalysis] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const analyzeParams = async () => {
            // Allow testing without image in dev, but generally should require it
            if (!state?.image) {
                // Fallback for dev viewing
                console.warn("No image in state, using mock for dev if needed or showing error");
                if (process.env.NODE_ENV === 'development') {
                    // Optional: keep mock for dev if no image provided manually
                }
            }

            try {
                const formData = new FormData();
                if (state?.image) formData.append('image', state.image);
                if (state?.cropType) formData.append('cropType', state.cropType);
                if (state?.growthStage) formData.append('growthStage', state.growthStage);
                if (state?.season) formData.append('season', state.season);
                if (state?.location) formData.append('location', state.location);

                console.log("Sending Analysis Request...");

                // Use relative path relying on Vite proxy in dev
                const response = await fetch('/api/analyze', {
                    method: 'POST',
                    body: formData,
                });

                if (!response.ok) {
                    throw new Error(`Server responded with ${response.status}`);
                }

                const data = await response.json();
                console.log("Analysis Result:", data);
                setAnalysis(data);
            } catch (err) {
                console.error("Analysis Error:", err);
                setError("Could not connect to analysis service. Ensure backend is running.");
            } finally {
                setLoading(false);
            }
        };

        analyzeParams();
    }, [state]);

    if (loading) {
        return (
            <div className="h-full flex flex-col items-center justify-center p-8 bg-white text-center">
                <div className="relative w-24 h-24 mb-6">
                    <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-primary-500 rounded-full border-t-transparent animate-spin"></div>
                    <ScanLine className="absolute inset-0 m-auto text-primary-600 animate-pulse" />
                </div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">Analyzing Leaf...</h2>
                <p className="text-gray-500">Checking for symptoms using AI models...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-gray-50">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                    <AlertTriangle className="w-8 h-8 text-red-500" />
                </div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">Analysis Failed</h2>
                <p className="text-gray-600 mb-6 max-w-xs mx-auto">{error}</p>
                <button
                    onClick={() => navigate('/diagnose')}
                    className="px-6 py-3 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 shadow-lg"
                >
                    Try Again
                </button>
            </div>
        );
    }

    // Use real data or fallback
    const diseaseName = analysis?.diseaseName || "Unknown Issue";
    const confidence = analysis?.confidence || 0;
    // Fallback structure if API response varies
    const treatment = analysis?.treatment || { chemical: [], organic: [], prevention: [] };

    const chemicalTreatment = Array.isArray(treatment.chemical) && treatment.chemical.length > 0
        ? treatment.chemical[0]
        : "Consult a local expert for chemical options.";

    const organicTreatment = Array.isArray(treatment.organic) && treatment.organic.length > 0
        ? treatment.organic[0]
        : "Neem Oil spray is generally safe.";

    return (
        <div className="h-full flex flex-col bg-gray-50 overflow-y-auto">
            {/* Header Image */}
            <div className="relative h-64 w-full bg-gray-200 flex-shrink-0">
                {state?.image ? (
                    <img src={URL.createObjectURL(state.image)} className="w-full h-full object-cover" alt="Analyzed Leaf" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-300">
                        <ScanLine className="w-12 h-12 text-gray-400" />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
                    <div className={`inline-block px-3 py-1 text-white text-xs font-bold rounded-full mb-2 w-fit ${diseaseName === 'Healthy' ? 'bg-green-500' : 'bg-red-500'}`}>
                        {diseaseName === 'Healthy' ? 'HEALTHY' : 'DETECTED'}
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-1 leading-tight">{diseaseName}</h1>
                    <p className="text-white/90 text-sm">Confidence: <span className="font-bold text-green-300">{confidence}%</span></p>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
                {/* Description */}
                {analysis?.description && (
                    <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                        <p className="text-sm text-gray-700 leading-relaxed">{analysis.description}</p>
                    </div>
                )}

                {/* Treatment Section */}
                {diseaseName !== 'Healthy' && (
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center">
                            <AlertTriangle className="w-5 h-5 text-amber-500 mr-2" />
                            Recommended Treatment
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Chemical</span>
                                <p className="font-medium text-gray-800 mt-1">{chemicalTreatment}</p>
                            </div>

                            <div className="border-t border-gray-100 pt-3">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Organic</span>
                                <p className="font-medium text-gray-800 mt-1">{organicTreatment}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3">
                    <button className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 active:bg-gray-100 transition-colors">
                        <Save className="w-6 h-6 text-gray-600 mb-2" />
                        <span className="text-sm font-medium text-gray-600">Save Report</span>
                    </button>
                    <button className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-gray-200 hover:bg-gray-50 active:bg-gray-100 transition-colors">
                        <Share2 className="w-6 h-6 text-gray-600 mb-2" />
                        <span className="text-sm font-medium text-gray-600">Share</span>
                    </button>
                </div>

                <button
                    onClick={() => navigate('/')}
                    className="w-full py-4 bg-white border border-gray-300 text-gray-700 rounded-2xl font-bold flex items-center justify-center hover:bg-gray-50 active:bg-gray-100 transition-colors pb-safe"
                >
                    <Home className="w-5 h-5 mr-2" />
                    Back to Home
                </button>

                {/* Safe area spacer for mobile */}
                <div className="h-8" />
            </div>
        </div>
    );
};

export default Result;
