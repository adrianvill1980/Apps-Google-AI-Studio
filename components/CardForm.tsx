
import React from 'react';
import { CardData, Capacity } from '../types';

interface CardFormProps {
  data: CardData;
  onChange: (newData: CardData) => void;
}

const CardForm: React.FC<CardFormProps> = ({ data, onChange }) => {
  const handleChange = (field: keyof CardData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const handleFormulaChange = (index: number, value: string) => {
    const newFormula = [...data.formula];
    newFormula[index] = value;
    handleChange('formula', newFormula);
  };

  const inputClass = "w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all";
  const labelClass = "block text-xs font-semibold text-gray-600 uppercase mb-1";

  return (
    <div className="space-y-4 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Fecha</label>
          <input 
            type="text" 
            value={data.fecha} 
            onChange={(e) => handleChange('fecha', e.target.value)} 
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Cliente</label>
          <input 
            type="text" 
            value={data.cliente} 
            onChange={(e) => handleChange('cliente', e.target.value)} 
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Telefono</label>
          <input 
            type="text" 
            value={data.telefono} 
            onChange={(e) => handleChange('telefono', e.target.value)} 
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Producto</label>
          <input 
            type="text" 
            value={data.producto} 
            onChange={(e) => handleChange('producto', e.target.value)} 
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Codigo</label>
          <input 
            type="text" 
            value={data.codigo} 
            onChange={(e) => handleChange('codigo', e.target.value)} 
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Color</label>
          <input 
            type="text" 
            value={data.color} 
            onChange={(e) => handleChange('color', e.target.value)} 
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Capacidad</label>
        <div className="flex flex-wrap gap-4 mt-2">
          {(['1', '4', '10', '20'] as const).map((cap) => (
            <label key={cap} className="flex items-center space-x-2 cursor-pointer group">
              <input 
                type="radio" 
                name={`capacidad-${data.id}`}
                checked={data.capacidad === cap}
                onChange={() => handleChange('capacidad', cap)}
                className="w-4 h-4 text-blue-600 cursor-pointer"
              />
              <span className="text-sm text-gray-700 group-hover:text-blue-600 transition-colors">{cap} LT.</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className={labelClass}>Formula (4 líneas)</label>
        <div className="space-y-2">
          {data.formula.map((line, idx) => (
            <input 
              key={idx}
              type="text" 
              value={line} 
              placeholder={`Línea ${idx + 1}`}
              onChange={(e) => handleFormulaChange(idx, e.target.value)} 
              className={inputClass}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Partida</label>
          <input 
            type="text" 
            value={data.partida} 
            onChange={(e) => handleChange('partida', e.target.value)} 
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Vendedor</label>
          <input 
            type="text" 
            value={data.vendedor} 
            onChange={(e) => handleChange('vendedor', e.target.value)} 
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
};

export default CardForm;
