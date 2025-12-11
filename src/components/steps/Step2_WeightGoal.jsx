import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';

const options = [
    { label: "Perder 1-5 kg", emoji: "🏃‍♂️" },
    { label: "Perder 6-10 kg", emoji: "🔥" },
    { label: "Perder 11-20 kg", emoji: "💪" },
    { label: "Perder más de 20 kg", emoji: "🚀" }
];

const Step2_WeightGoal = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [selected, setSelected] = useState(null);

    const handleSelect = (option) => {
        setSelected(option.label);
        updateAnswer('weightGoal', option.label);

        // Delay for animation
        setTimeout(() => {
            nextStep();
        }, 500);
    };

    return (
        <div className="flex flex-col h-screen bg-gradient-to-b from-white to-gray-50 px-6 py-3 max-w-md mx-auto w-full">
            <ProgressBar progress={10} />

            <div className="flex-1 flex flex-col justify-start pt-4">
                <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-3 py-1 rounded-full text-[10px] font-black mb-3 text-center animate-pulse shadow-lg w-fit mx-auto">
                    ⚡ RESPONDE RÁPIDO
                </div>

                <h2 className="text-2xl font-black text-gray-900 mb-1 leading-tight text-center">
                    ¿Cuántos kilos vas a <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-600 animate-pulse">ELIMINAR?</span> 🔥
                </h2>

                <p className="text-gray-700 text-xs mb-4 font-bold text-center">
                    La receta secreta acelera la quema de grasa
                </p>

                <div className="flex flex-col gap-2.5">
                    {options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleSelect(option)}
                            className={`w-full p-3 rounded-xl border-2 transition-all duration-200 flex items-center gap-3 text-left group relative overflow-hidden
                ${selected === option.label
                                    ? 'bg-gradient-to-r from-neon-green to-green-400 border-neon-green text-black scale-105 shadow-[0_0_20px_rgba(57,255,20,0.6)]'
                                    : 'bg-white border-gray-300 text-gray-900 hover:border-neon-green hover:shadow-[0_0_15px_rgba(57,255,20,0.3)] active:scale-95 hover:scale-[1.02]'
                                }
              `}
                        >
                            {selected !== option.label && (
                                <div className="absolute inset-0 bg-gradient-to-r from-neon-green/0 via-neon-green/10 to-neon-green/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                            )}
                            <span className="text-2xl relative z-10">{option.emoji}</span>
                            <span className="font-black text-base relative z-10">{option.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Step2_WeightGoal;

