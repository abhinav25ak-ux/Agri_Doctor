import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { translations } from '../translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en'); // Default to English
    const [voices, setVoices] = useState([]);
    const [voiceError, setVoiceError] = useState(null);

    // Initialize TTS voices
    useEffect(() => {
        const updateVoices = () => {
            const availableVoices = window.speechSynthesis.getVoices();
            console.log("Loaded voices:", availableVoices.length);
            setVoices(availableVoices);
        };

        // Standard event listener
        window.speechSynthesis.onvoiceschanged = updateVoices;

        // Initial check (Android sometimes doesn't fire event if already loaded)
        updateVoices();

        return () => {
            window.speechSynthesis.onvoiceschanged = null;
        };
    }, []);

    // Verify translation availability
    const t = useCallback((key) => {
        if (!translations[language]) return key;
        return translations[language][key] || key;
    }, [language]);

    // Translate nested objects (like options) safely
    const tOpt = useCallback((category, key) => {
        if (translations[language] &&
            translations[language][category] &&
            translations[language][category][key]) {
            return translations[language][category][key];
        }
        return key;
    }, [language]);

    const speak = useCallback((text) => {
        if (!text) return;

        // Cancel active speech
        window.speechSynthesis.cancel();

        // Clear previous error
        setVoiceError(null);

        const utterance = new SpeechSynthesisUtterance(text);

        // CRITICAL: Set absolute default lang first
        const targetLang = language === 'ta' ? 'ta-IN' : 'en-US';
        utterance.lang = targetLang;
        utterance.rate = 0.9;

        // Try to find a specific voice
        const availableVoices = window.speechSynthesis.getVoices();
        let selectedVoice = null;

        if (availableVoices.length > 0) {
            if (language === 'ta') {
                // Try exact match first, then loose match
                selectedVoice = availableVoices.find(v => v.lang === 'ta-IN' || v.lang === 'ta_IN') ||
                    availableVoices.find(v => v.lang.includes('ta'));
            } else {
                selectedVoice = availableVoices.find(v => v.lang.startsWith('en'));
            }
        }

        if (selectedVoice) {
            console.log(`Using voice: ${selectedVoice.name} (${selectedVoice.lang})`);
            utterance.voice = selectedVoice;
        } else {
            console.warn(`No specific voice found for ${targetLang}, relying on browser default.`);
            if (language === 'ta') {
                setVoiceError("Tamil voice not detected. Please install Google TTS Tamil pack.");
            }
        }

        window.speechSynthesis.speak(utterance);
    }, [language]); // Depend only on language, get voices dynamically

    // Explicitly set language
    const changeLanguage = (langCode) => {
        if (langCode === 'en' || langCode === 'ta') {
            setLanguage(langCode);
            // Optional: Persist to localStorage here
        } else {
            // Toggle fallback
            setLanguage(prev => prev === 'en' ? 'ta' : 'en');
        }
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage: changeLanguage, t, tOpt, speak, voiceError }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
