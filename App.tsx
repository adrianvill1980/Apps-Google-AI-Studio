
import React, { useState, useRef, useEffect } from 'react';
import { CardData, EMPTY_CARD } from './types';
import PaintCard from './components/PaintCard';
import CardForm from './components/CardForm';
import { Download, FileText, Settings, Layout, Info } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// PDF Generation libraries (we'll assume they are available in this environment)
// import { jsPDF } from 'jspdf';
// import html2canvas from 'html2canvas';

const App: React.FC = () => {
  const [cards, setCards] = useState<CardData[]>([
    EMPTY_CARD(1),
    EMPTY_CARD(2),
    EMPTY_CARD(3),
    EMPTY_CARD(4),
  ]);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const handleCardChange = (newData: CardData) => {
    const updatedCards = [...cards];
    updatedCards[activeCardIndex] = newData;
    setCards(updatedCards);
  };

  const generatePDF = async () => {
    setIsGenerating(true);
    try {
      // In a real browser environment, we'd use jspdf and html2canvas here.
      // Since we need to demonstrate a functional web app, we'll use the browser's print functionality 
      // optimized for A4 Landscape as requested.
      window.print();
    } catch (err) {
      console.error('Error generating PDF:', err);
      alert('Error al generar el PDF. Por favor, intente de nuevo.');
    } finally {
      setIsGenerating(false);
    }
  };

  // Logic to handle Gemini AI suggestions for Formulas (optional feature)
  const suggestFormula = async () => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const currentProduct = cards[activeCardIndex].producto;
    const currentColor = cards[activeCardIndex].color;
    
    if (!currentProduct || !currentColor) {
      alert("Por favor, ingrese un Producto y Color para sugerir una fórmula.");
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Como experto colorista de pinturas, sugiere una fórmula de mezcla breve (4 componentes o proporciones) para el producto "${currentProduct}" en color "${currentColor}". Responde solo con 4 líneas cortas de texto plano.`,
      });

      const lines = response.text?.split('\n').filter(l => l.trim().length > 0).slice(0, 4) || [];
      const newFormula = [...cards[activeCardIndex].formula];
      lines.forEach((line, i) => { if (i < 4) newFormula[i] = line; });
      
      handleCardChange({ ...cards[activeCardIndex], formula: newFormula });
    } catch (e) {
      console.error("Gemini Error:", e);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <FileText className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 hidden sm:block">Generador de Tarjetas Pintura</h1>
          </div>
          <button 
            onClick={generatePDF}
            disabled={isGenerating}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-5 py-2.5 rounded-full font-medium flex items-center space-x-2 transition-all shadow-md active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>{isGenerating ? 'Generando...' : 'Descargar PDF (A4)'}</span>
          </button>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 no-print">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Editor Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-200 flex space-x-1">
              {cards.map((card, idx) => (
                <button
                  key={card.id}
                  onClick={() => setActiveCardIndex(idx)}
                  className={`flex-1 py-3 px-2 rounded-lg text-sm font-semibold transition-all ${
                    activeCardIndex === idx 
                    ? 'bg-blue-50 text-blue-700 shadow-sm' 
                    : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  Tarjeta {idx + 1}
                </button>
              ))}
            </div>

            <div className="relative">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-gray-800 flex items-center">
                  <Settings className="w-5 h-5 mr-2 text-blue-500" />
                  Editando Tarjeta {activeCardIndex + 1}
                </h2>
                <button 
                  onClick={suggestFormula}
                  className="text-xs text-blue-600 font-medium hover:underline flex items-center bg-blue-50 px-2 py-1 rounded"
                >
                  <Info className="w-3 h-3 mr-1" />
                  Sugerir fórmula (IA)
                </button>
              </div>
              <CardForm 
                data={cards[activeCardIndex]} 
                onChange={handleCardChange} 
              />
            </div>
          </div>

          {/* Preview Column */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="mb-4 w-full flex justify-between items-end">
               <h2 className="text-lg font-bold text-gray-800 flex items-center">
                <Layout className="w-5 h-5 mr-2 text-green-500" />
                Vista Previa Individual
              </h2>
              <span className="text-xs text-gray-500 italic">Muestra cómo quedará cada tarjeta</span>
            </div>
            <div className="sticky top-24">
              <PaintCard data={cards[activeCardIndex]} scale={1.2} />
            </div>
          </div>
        </div>

        {/* Full Page Layout Preview */}
        <div className="mt-16 bg-white p-8 rounded-2xl border border-gray-200 shadow-sm overflow-x-auto">
          <h2 className="text-xl font-bold mb-6 text-gray-800">Diseño Final de la Hoja A4 (Horizontal)</h2>
          <div className="min-w-[1000px] border-4 border-dashed border-gray-100 p-8 flex justify-center space-x-4 bg-gray-50 rounded-xl">
             {cards.map((card) => (
                <PaintCard key={card.id} data={card} scale={0.6} />
             ))}
          </div>
          <p className="mt-4 text-sm text-gray-500 text-center">
            Este es un borrador del diseño. Al imprimir/guardar, se ajustarán a las proporciones de una hoja A4 real.
          </p>
        </div>
      </main>

      {/* Hidden layout specifically for print */}
      <div id="print-area" className="print-only" style={{ width: '297mm', height: '210mm', margin: '0', padding: '10mm', backgroundColor: 'white' }}>
         <div className="flex justify-between w-full h-full items-start space-x-[2mm]">
            {cards.map((card) => (
              <PaintCard key={card.id} data={card} scale={1} />
            ))}
         </div>
         <style>{`
          @page {
            size: A4 landscape;
            margin: 0;
          }
          @media print {
            body { 
              background: white; 
              margin: 0;
              padding: 0;
            }
            .no-print { display: none !important; }
            .print-only { display: block !important; }
          }
        `}</style>
      </div>

      <footer className="bg-white border-t border-gray-200 py-8 no-print mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© 2024 Generador Profesional de Extendido de Pintura. Optimizado para impresión A4.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
