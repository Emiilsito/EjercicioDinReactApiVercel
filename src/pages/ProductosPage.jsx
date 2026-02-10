import Layout from "../components/Layout";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";
import { useState } from "react";
import useVoiceRecognition from "../hooks/useVoiceRecognition";
import { Mic } from "lucide-react";

export default function ProductosPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [touchStart, setTouchStart] = useState(null);

  const voice = useVoiceRecognition((text) => setSearchTerm(text));

  const isMobile = /Mobi|Android/i.test(navigator.userAgent);

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!touchStart) return;
    const touchEnd = e.targetTouches[0].clientX;
    const distance = touchEnd - touchStart;

    if (distance > 70) {
      voice.startListening();
      setTouchStart(null);
    }
  };

  return (
    <Layout>
      <div className="w-full max-w-6xl mx-auto">
        <header className="w-full mb-12">
          <h1 className="heading_h1">Nuestros Productos</h1>

          <div 
            className="relative w-full max-w-lg mx-auto mb-6"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
          >
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              placeholder={voice.isListening ? "Escuchando..." : "Buscar productos..."}
              className={!isMobile ? "pr-12" : ""}
            />

            {!isMobile && voice.isSupported && (
              <button
                onClick={voice.startListening}
                className={`absolute right-3 top-1/2 -translate-y-1/2 transition
                  ${voice.isListening
                    ? "text-red-500 animate-pulse"
                    : "text-gray-400 hover:text-blue-600"
                  }`}
                title="Buscar por voz"
              >
                <Mic size={20} />
              </button>
            )}

            {isMobile && (
              <p className={`text-center text-xs mt-2 ${voice.isListening ? "text-red-500 animate-pulse" : "text-gray-400"}`}>
                {voice.isListening ? "Escuchando voz..." : "Desliza → para buscar por voz"}
              </p>
            )}
          </div>

          <p className="heading_h4 mx-auto mt-6">
            Nuestro compromiso es claro: <strong>Ofrecer calidad al mejor precio</strong>
          </p>
        </header>

        <div className="w-full">
          <ProductList 
            searchTerm={searchTerm} 
            onSelect={(p) => console.log('Producto seleccionado:', p.id)} 
          />
        </div>
      </div>
    </Layout>
  );
}