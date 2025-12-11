import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';

const options = [
    { label: "Región de las Caderas/Chaparreras", value: "culotes", emoji: "👖" },
    { label: "Región de los Muslos", value: "coxas", emoji: "🦵" },
    { label: "Región del Abdomen (barriga)", value: "abdomen", emoji: "🤰" },
    { label: "Región de los Glúteos", value: "gluteos", emoji: "🍑" },
    { label: "Región de los Brazos", value: "bracos", emoji: "💪" }
];

const Step4_ProblemArea = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [selected, setSelected] = useState(null);

    const handleSelect = (value) => {
        setSelected(value);
        updateAnswer('problemArea', value);
        setTimeout(() => nextStep(), 500);
    };

    return (
        <div className="flex flex-col h-screen bg-gradient-to-b from-white to-orange-50 px-6 py-3 max-w-md mx-auto w-full">
            <ProgressBar progress={20} />

            <div className="flex-1 flex flex-col justify-start pt-4">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-[10px] font-black mb-3 text-center animate-pulse shadow-lg w-fit mx-auto">
                    🎯 FOCO TOTAL
                </div>

                <h2 className="text-xl font-black text-gray-900 mb-3 leading-tight text-center">
                    ¿Dónde quieres <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 animate-pulse">QUEMAR GRASA</span> primero? 🎯
                </h2>

                <div className="flex flex-col gap-2">
                    {options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleSelect(option.value)}
                            className={`w-full p-2.5 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group relative overflow-hidden
                                ${selected === option.value
                                    ? 'bg-gradient-to-r from-neon-green to-green-400 border-neon-green text-black scale-105 shadow-[0_0_20px_rgba(57,255,20,0.6)]'
                                    : 'bg-white border-gray-300 text-gray-900 hover:border-orange-400 hover:shadow-[0_0_15px_rgba(249,115,22,0.3)] active:scale-95 hover:scale-[1.02]'
                                }
                            `}
                        >
                            {selected !== option.value && (
                                <div className="absolute inset-0 bg-gradient-to-r from-orange-400/0 via-orange-400/10 to-orange-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                            )}
                            <span className="text-sm font-black flex items-center gap-2 relative z-10">
                                <span className="text-xl">{option.emoji}</span>
                                {option.label}
                            </span>
                            <div className={`w-4 h-4 rounded-full border-2 transition-all relative z-10
                                ${selected === option.value
                                    ? 'border-black bg-black'
                                    : 'border-gray-600 group-hover:border-orange-500 group-hover:bg-orange-500'
                                }
                            `} />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Step4_ProblemArea;

