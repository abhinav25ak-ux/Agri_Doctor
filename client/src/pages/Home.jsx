import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, ChevronRight, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="h-full flex flex-col items-center justify-between p-6 pt-20 pb-10">
            <div className="flex flex-col items-center text-center space-y-6">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-4"
                >
                    <Sprout className="w-12 h-12 text-primary-600" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Agri-Doctor AI</h1>
                    <p className="text-lg text-gray-500">Smart Crop Disease Detection & Treatment Assistant</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="p-4 bg-green-50 rounded-xl border border-green-100 mt-8 max-w-xs"
                >
                    <p className="text-sm text-green-800">
                        "Your 24/7 personal crop expert. Just take a photo and get instant treatment advice."
                    </p>
                </motion.div>
            </div>

            <motion.div
                className="w-full space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <button
                    onClick={() => navigate('/diagnose')}
                    className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-green-200 flex items-center justify-center group transition-all transform active:scale-95"
                >
                    Start Crop Diagnosis
                    <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button className="w-full py-3 bg-white text-gray-600 rounded-2xl font-medium border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                    <Activity className="ml-2 w-4 h-4 mr-2" />
                    How It Works
                </button>
            </motion.div>
        </div>
    );
};

export default Home;
