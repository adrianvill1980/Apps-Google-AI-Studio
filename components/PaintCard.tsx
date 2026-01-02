
import React from 'react';
import { CardData } from '../types';

interface PaintCardProps {
  data: CardData;
  scale?: number;
}

const PaintCard: React.FC<PaintCardProps> = ({ data, scale = 1 }) => {
  const lineClass = "border-b border-dotted border-gray-400 flex-grow ml-2 min-h-[1.2rem]";
  
  return (
    <div 
      className="bg-white shadow-lg border border-gray-200 flex flex-col overflow-hidden"
      style={{ 
        width: `${70 * scale}mm`, 
        height: `${200 * scale}mm`,
        fontSize: `${11 * scale}px`
      }}
    >
      {/* Header */}
      <div className="bg-[#2c2c2c] text-white p-4 text-center font-bold tracking-wider uppercase" style={{ padding: `${12 * scale}px` }}>
        EXTENDIDO DE PINTURA
      </div>

      {/* Main Fields */}
      <div className="flex-grow p-6 flex flex-col space-y-3" style={{ padding: `${20 * scale}px`, gap: `${10 * scale}px` }}>
        <div className="flex items-end">
          <span className="font-semibold uppercase w-16" style={{ width: `${60 * scale}px` }}>FECHA</span>
          <div className={lineClass}>{data.fecha}</div>
        </div>
        <div className="flex items-end">
          <span className="font-semibold uppercase w-16" style={{ width: `${60 * scale}px` }}>Cliente</span>
          <div className={lineClass}>{data.cliente}</div>
        </div>
        <div className="flex items-end">
          <span className="font-semibold uppercase w-16" style={{ width: `${60 * scale}px` }}>Telefono</span>
          <div className={lineClass}>{data.telefono}</div>
        </div>
        <div className="flex items-end">
          <span className="font-semibold uppercase w-16" style={{ width: `${60 * scale}px` }}>Producto</span>
          <div className={lineClass}>{data.producto}</div>
        </div>
        <div className="flex items-end">
          <span className="font-semibold uppercase w-16" style={{ width: `${60 * scale}px` }}>Codigo</span>
          <div className={lineClass}>{data.codigo}</div>
        </div>
        <div className="flex items-end">
          <span className="font-semibold uppercase w-16" style={{ width: `${60 * scale}px` }}>Color</span>
          <div className={lineClass}>{data.color}</div>
        </div>

        {/* Capacity Section */}
        <div className="mt-4" style={{ marginTop: `${16 * scale}px` }}>
          <span className="font-semibold uppercase block mb-2">Capacidad</span>
          <div className="flex justify-between items-center text-[0.8em]">
            {(['1', '4', '10', '20'] as const).map((cap) => (
              <div key={cap} className="flex items-center space-x-1">
                <div 
                  className={`border border-black flex items-center justify-center`}
                  style={{ width: `${14 * scale}px`, height: `${14 * scale}px` }}
                >
                  {data.capacidad === cap && <span style={{ fontSize: `${12 * scale}px` }}>✓</span>}
                </div>
                <span>{cap} LT.</span>
              </div>
            ))}
          </div>
        </div>

        {/* Formula Section */}
        <div className="mt-4 flex-grow flex flex-col" style={{ marginTop: `${16 * scale}px` }}>
          <span className="font-semibold uppercase block mb-1">Formula</span>
          {data.formula.map((line, idx) => (
            <div key={idx} className="border-b border-dotted border-gray-400 min-h-[1.5rem] py-1" style={{ minHeight: `${22 * scale}px` }}>
              {line}
            </div>
          ))}
        </div>

        {/* Footer Fields */}
        <div className="mt-auto space-y-3 pt-4 border-t border-gray-100" style={{ gap: `${10 * scale}px`, paddingTop: `${16 * scale}px` }}>
          <div className="flex items-end">
            <span className="font-semibold uppercase w-16" style={{ width: `${60 * scale}px` }}>Partida</span>
            <div className={lineClass}>{data.partida}</div>
          </div>
          <div className="flex items-end">
            <span className="font-semibold uppercase w-16" style={{ width: `${60 * scale}px` }}>Vendedor</span>
            <div className={lineClass}>{data.vendedor}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaintCard;
