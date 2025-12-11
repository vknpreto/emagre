import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';

const options = [
    { label: "Paso el día sentada", emoji: "🪑", value: "sedentario" },
    { label: "Camino un poco", emoji: "🚶‍♀️", value: "leve" },
    { label: "Hago ejercicios 1-2x", emoji: "🧘‍♀️", value: "moderado" },
    { label: "Entreno pesado", emoji: "🏋️‍♀️", value: "intenso" }
];

const Step15_Routine = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [selected, setSelected] = useState(null);

    const handleSelect = (value) => {
        setSelected(value);
        updateAnswer('routine', value);
        setTimeout(() => nextStep(), 500);
    };

    return (
        <div className="flex flex-col h-screen bg-gradient-to-b from-white to-green-50 px-6 py-3 max-w-md mx-auto w-full">
            <ProgressBar progress={70} />

            <div className="flex-1 flex flex-col justify-start pt-4">
                <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-[10px] font-black mb-3 text-center animate-pulse shadow-lg w-fit mx-auto">
                    📅 CASI LISTO
                </div>

                <h2 className="text-2xl font-black text-gray-900 mb-5 leading-tight text-center">
                    ¿Cómo es tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">día a día?</span> 📅
                </h2>

                <div className="flex flex-col gap-2.5">
                    {options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleSelect(option.value)}
                            className={`w-full p-3 rounded-xl border-2 transition-all duration-300 flex items-center gap-3 text-left group
                                ${selected === option.value
                                    ? 'bg-neon-green border-neon-green text-black scale-105 shadow-[0_0_15px_rgba(57,255,20,0.4)]'
                                    : 'bg-white border-gray-200 text-gray-900 hover:border-neon-green hover:shadow-[0_0_10px_rgba(57,255,20,0.1)] active:scale-95'
                                }
                            `}
                        >
                            <span className="text-2xl">{option.emoji}</span>
                            <span className="font-medium text-base">{option.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Step15_Routine;

