import React, { useState } from "react";
import useVoiceRecognition from "../hooks/useVoiceRecognition";

function SearchBar({ searchTerm, onSearchChange, placeholder = "Buscar..." }) {
    const [touchStart, setTouchStart] = useState(null);

    const { isSupported, isListening, startListening } = useVoiceRecognition((text) => {
        onSearchChange(text);
    });

    const handleTouchStart = (e) => {
        setTouchStart(e.targetTouches[0].clientX);
    };

    const handleTouchMove = (e) => {
        if (!touchStart) return;
        const touchEnd = e.targetTouches[0].clientX;
        const distance = touchEnd - touchStart;

        if (distance > 70) {
            startListening();
            setTouchStart(null);
        }
    };

    return (
        <div className="mb-8 w-full max-w-lg mx-auto">
            <div className="text-center mb-2">
                <span>
                    {isListening ? "Escuchando..." : "Desliza a la derecha para buscar por voz"}
                </span>
            </div>

            <div 
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
            >
                <label htmlFor="search-input" className="sr-only">{placeholder}</label>

                <input
                    id="search-input"
                    type="text"
                    placeholder={isListening ? "Escuchando..." : placeholder}
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full p-3 border-2 border-gray-300 rounded-lg shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out"
                    aria-label={placeholder}
                />
            </div>
            
            {!isSupported && (
                <div className="text-center mt-2">
                    <span>Reconocimiento de voz no soportado</span>
                </div>
            )}
        </div>
    );
}

export default SearchBar;