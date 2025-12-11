import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';

const options = [
    { label: "Sí, estoy feliz", emoji: "😊", value: "feliz" },
    { label: "Me gustaría cambiar algunas cosas", emoji: "😐", value: "mudar" },
    { label: "No, me siento muy mal", emoji: "😞", value: "mal" },
    { label: "Odio mi cuerpo", emoji: "😭", value: "odeio" }
];

const Step7_Happiness = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [selected, setSelected] = useState(null);

    const handleSelect = (value) => {
        setSelected(value);
        updateAnswer('happiness', value);
        setTimeout(() => nextStep(), 500);
    };

    return (
        <div className="flex flex-col h-screen bg-gradient-to-b from-white to-blue-50 px-6 py-3 max-w-md mx-auto w-full">
            <ProgressBar progress={35} />

            <div className="flex-1 flex flex-col justify-start pt-4">
                <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-3 py-1 rounded-full text-[10px] font-black mb-3 text-center animate-pulse shadow-lg w-fit mx-auto">
                    🪞 MOMENTO DA VERDADE
                </div>

                <h2 className="text-2xl font-black text-gray-900 mb-5 leading-tight text-center">
                    ¿Estás feliz con <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">tu apariencia?</span> 🪞
                </h2>

                <div className="flex flex-col gap-2.5">
                    {options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleSelect(option.value)}
                            className={`w-full p-3 rounded-xl border-2 transition-all duration-200 flex items-center gap-3 text-left group relative overflow-hidden
                                ${selected === option.value
                                    ? 'bg-gradient-to-r from-neon-green to-green-400 border-neon-green text-black scale-105 shadow-[0_0_20px_rgba(57,255,20,0.6)]'
                                    : 'bg-white border-gray-300 text-gray-900 hover:border-blue-400 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] active:scale-95 hover:scale-[1.02]'
                                }
                            `}
                        >
                            {selected !== option.value && (
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/0 via-blue-400/10 to-blue-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                            )}
                            <span className="text-2xl relative z-10">{option.emoji}</span>
                            <span className="font-bold text-base relative z-10">{option.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Step7_Happiness;

