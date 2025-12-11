import React, { createContext, useContext, useState } from 'react';

const FunnelContext = createContext();

export const useFunnel = () => {
    const context = useContext(FunnelContext);
    if (!context) {
        throw new Error('useFunnel must be used within a FunnelProvider');
    }
    return context;
};

export const FunnelProvider = ({ children }) => {
    const [currentStep, setCurrentStep] = useState(() => {
        const params = new URLSearchParams(window.location.search);
        const stepParam = params.get('step');
        return stepParam ? parseInt(stepParam, 10) : 1;
    });
    const [answers, setAnswers] = useState({});
    const [direction, setDirection] = useState(1); // 1 for forward, -1 for backward

    // Scroll to top whenever step changes
    React.useEffect(() => {
        window.scrollTo(0, 0);
    }, [currentStep]);

    const totalSteps = 20; // 1 to 20 (VSL is 18, Offer is 19, ThankYou is 20)

    const nextStep = () => {
        if (currentStep < totalSteps) {
            setDirection(1);
            setCurrentStep(prev => prev + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setDirection(-1);
            setCurrentStep(prev => prev - 1);
        }
    };

    const updateAnswer = (key, value) => {
        setAnswers(prev => ({ ...prev, [key]: value }));
    };

    const goToStep = (step) => {
        setDirection(step > currentStep ? 1 : -1);
        setCurrentStep(step);
    };

    return (
        <FunnelContext.Provider value={{
            currentStep,
            totalSteps,
            answers,
            direction,
            nextStep,
            prevStep,
            updateAnswer,
            goToStep
        }}>
            {children}
        </FunnelContext.Provider>
    );
};
