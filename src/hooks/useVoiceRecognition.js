import { useState, useEffect, useRef } from "react";

const useVoiceRecognition = (onResult) => {
  // Configuro el acceso a la API de reconocimiento de voz del navegador
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  const isSupported = !!SpeechRecognition; 

  useEffect(() => {
    if (!isSupported) return;

    // Inicializo el motor de reconocimiento en español
    const recognition = new SpeechRecognition();
    recognition.lang = "es-ES";
    recognition.continuous = false;
    recognition.interimResults = false;

    // Cuando detecta la voz, paso el texto al buscador y detengo la escucha
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      onResult(text);
      setIsListening(false);
    };

    // Si hay un error o se deja de hablar, reseteo el estado de escucha
    recognition.onerror = (event) => {
      console.error("Error en reconocimiento:", event.error);
      setIsListening(false);
    };

    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
  }, [SpeechRecognition, onResult, isSupported]);

  const startListening = () => {
    if (!isSupported || !recognitionRef.current) return;
    try {
      setIsListening(true);
      recognitionRef.current.start();
    } catch {
      console.warn("Ya está escuchando...");
    }
  };

  return {
    isSupported,
    isListening,
    startListening: isSupported ? startListening : () => {}
  };
};

export default useVoiceRecognition;