import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';

const options = [
    { label: "Menos de 1 litro", emoji: "🌵", value: "menos_1" },
    { label: "1 a 2 litros", emoji: "💧", value: "1_2" },
    { label: "Más de 2 litros", emoji: "🌊", value: "mais_2" }
];

const Step17_Water = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [selected, setSelected] = useState(null);

    const handleSelect = (value) => {
        setSelected(value);
        updateAnswer('water', value);
        setTimeout(() => nextStep(), 500);
    };

    return (
        <div className="flex flex-col min-h-[100dvh] bg-white px-6 py-4 max-w-md mx-auto w-full">
            <ProgressBar progress={80} />

            <div className="flex-1 flex flex-col justify-start pt-4">
                <h2 className="text-2xl font-black text-gray-900 mb-6 leading-tight">
                    ¿Cuánta agua bebes <span className="text-neon-green">al día?</span> 💧
                </h2>

                <div className="flex flex-col gap-3">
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

export default Step17_Water;

