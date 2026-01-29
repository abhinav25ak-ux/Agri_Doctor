import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import LeafScanner from '../components/LeafScanner';

const Wizard = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [formData, setFormData] = useState({
        image: null,
        cropType: '',
        growthStage: '',
        season: '',
        location: ''
    });

    const crops = ["Tomato", "Rice", "Cotton", "Potato", "Chili", "Banana", "Other"];
    const stages = ["Seedling", "Vegetative", "Flowering", "Fruiting"];
    const seasons = ["Summer", "Monsoon", "Winter"];

    const handleNext = () => {
        if (step < 4) setStep(step + 1);
        else {
            // Navigate to result with state
            navigate('/result', { state: formData });
        }
    };

    const handleBack = () => {
        if (step > 0) setStep(step - 1);
        else navigate('/');
    };

    const updateData = (key, value) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    // Helper for selection buttons
    const SelectionGrid = ({ options, selected, onSelect }) => (
        <div className="grid grid-cols-2 gap-3">
            {options.map((opt) => (
                <button
                    key={opt}
                    onClick={() => onSelect(opt)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${selected === opt
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : 'border-gray-100 bg-white text-gray-600 hover:border-gray-200'
                        }`}
                >
                    <div className="flex justify-between items-center">
                        <span className="font-medium">{opt}</span>
                        {selected === opt && <Check className="w-4 h-4 text-primary-600" />}
                    </div>
                </button>
            ))}
        </div>
    );

    const steps = [
        {
            title: "Image Input",
            component: <LeafScanner onImageSelect={(file) => updateData('image', file)} />
        },
        {
            title: "Crop Information",
            question: "Which crop is this?",
            component: <SelectionGrid options={crops} selected={formData.cropType} onSelect={(v) => updateData('cropType', v)} />
        },
        {
            title: "Growth Stage",
            question: "What is the growth stage?",
            component: <SelectionGrid options={stages} selected={formData.growthStage} onSelect={(v) => updateData('growthStage', v)} />
        },
        {
            title: "Season",
            question: "Current season?",
            component: <SelectionGrid options={seasons} selected={formData.season} onSelect={(v) => updateData('season', v)} />
        },
        {
            title: "Location",
            question: "Where is the farm located? (Optional)",
            component: (
                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Enter city or region"
                        value={formData.location}
                        onChange={(e) => updateData('location', e.target.value)}
                        className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    />
                    <button className="text-sm text-primary-600 font-medium">
                        📍 Auto-detect location
                    </button>
                </div>
            )
        }
    ];

    const isNextDisabled = () => {
        if (step === 0 && !formData.image) return true;
        if (step === 1 && !formData.cropType) return true;
        if (step === 2 && !formData.growthStage) return true;
        if (step === 3 && !formData.season) return true;
        return false;
    };

    return (
        <div className="h-full flex flex-col pt-12">
            {/* Header */}
            <div className="px-6 pb-4 flex items-center justify-between">
                <button onClick={handleBack} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
                    <ChevronLeft className="w-6 h-6 text-gray-600" />
                </button>
                <div className="flex gap-1">
                    {steps.map((_, i) => (
                        <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i <= step ? 'w-6 bg-primary-500' : 'w-2 bg-gray-200'}`} />
                    ))}
                </div>
                <div className="w-8" /> {/* Spacer */}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -20, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        {steps[step].question && (
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">{steps[step].question}</h2>
                        )}
                        {steps[step].component}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="p-6 bg-white border-t border-gray-100">
                <button
                    onClick={handleNext}
                    disabled={isNextDisabled()}
                    className={`w-full py-4 rounded-2xl font-semibold text-lg flex items-center justify-center transition-all ${isNextDisabled()
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-primary-600 text-white shadow-lg shadow-green-200 active:scale-95'
                        }`}
                >
                    {step === steps.length - 1 ? 'Analyze Crop Disease' : 'Next Step'}
                    {step < steps.length - 1 && <ChevronRight className="ml-2 w-5 h-5" />}
                </button>
            </div>
        </div>
    );
};

export default Wizard;
