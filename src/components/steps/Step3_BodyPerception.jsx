import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';

const options = [
    { label: "Regular", value: "regular", emoji: "😐" },
    { label: "Flácido", value: "flacidos", emoji: "🫠" },
    { label: "Sobrepeso", value: "sobrepeso", emoji: "😞" }
];

const Step3_BodyPerception = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [selected, setSelected] = useState(null);

    const handleSelect = (value) => {
        setSelected(value);
        updateAnswer('bodyPerception', value);
        setTimeout(() => nextStep(), 500);
    };

    return (
        <div className="flex flex-col h-screen bg-gradient-to-b from-white to-gray-50 px-6 py-3 max-w-md mx-auto w-full">
            <ProgressBar progress={15} />

            <div className="flex-1 flex flex-col justify-start pt-4">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-[10px] font-black mb-3 text-center animate-pulse shadow-lg w-fit mx-auto">
                    💭 SÉ HONESTA
                </div>

                <h2 className="text-2xl font-black text-gray-900 mb-5 leading-tight text-center">
                    ¿Cómo está tu <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">cuerpo HOY?</span> 💭
                </h2>

                <div className="flex flex-col gap-2.5">
                    {options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleSelect(option.value)}
                            className={`w-full p-3.5 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group relative overflow-hidden
                                ${selected === option.value
                                    ? 'bg-gradient-to-r from-neon-green to-green-400 border-neon-green text-black scale-105 shadow-[0_0_20px_rgba(57,255,20,0.6)]'
                                    : 'bg-white border-gray-300 text-gray-900 hover:border-neon-green hover:shadow-[0_0_15px_rgba(57,255,20,0.3)] active:scale-95 hover:scale-[1.02]'
                                }
                            `}
                        >
                            {selected !== option.value && (
                                <div className="absolute inset-0 bg-gradient-to-r from-neon-green/0 via-neon-green/10 to-neon-green/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                            )}
                            <span className="text-lg font-black flex items-center gap-3 relative z-10">
                                <span className="text-2xl">{option.emoji}</span>
                                {option.label}
                            </span>
                            <div className={`w-5 h-5 rounded-full border-2 transition-all relative z-10
                                ${selected === option.value
                                    ? 'border-black bg-black'
                                    : 'border-gray-400 group-hover:border-neon-green group-hover:bg-neon-green'
                                }
                            `} />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Step3_BodyPerception;
