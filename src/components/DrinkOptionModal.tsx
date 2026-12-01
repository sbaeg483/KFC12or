import React, { useState, useEffect } from 'react';
import { X, Check, CupSoda, ShoppingBag } from 'lucide-react';
import { MenuItem } from '../types';
import { DRINK_FLAVORS, DRINK_SIZES, DrinkSizeId } from '../data/menuData';

interface DrinkOptionModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onConfirm: (item: MenuItem, drinkName: string, size: DrinkSizeId) => void;
}

export const DrinkOptionModal: React.FC<DrinkOptionModalProps> = ({
  item,
  onClose,
  onConfirm,
}) => {
  const [selectedDrink, setSelectedDrink] = useState<string>(DRINK_FLAVORS[3].name); // 코카콜라 기본값
  const [selectedSize, setSelectedSize] = useState<DrinkSizeId>('M');

  useEffect(() => {
    if (item) {
      setSelectedDrink('코카콜라제로');
      setSelectedSize('M');
    }
  }, [item]);

  if (!item) return null;

  const sizeInfo = DRINK_SIZES.find((s) => s.id === selectedSize) || DRINK_SIZES[0];
  const finalPrice = item.price + sizeInfo.extraPrice;

  const handleConfirm = () => {
    onConfirm(item, selectedDrink, selectedSize);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl border border-neutral-200 relative overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-neutral-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#E4002B] flex items-center justify-center shrink-0">
              <CupSoda className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-extrabold text-[#E4002B] uppercase tracking-wider">
                음료 &amp; 사이즈 선택
              </span>
              <h3 className="text-base sm:text-lg font-black text-neutral-900 leading-tight">
                {item.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="p-1.5 text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1. 음료 종류 선택 */}
        <div className="mt-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-extrabold text-neutral-800">
              1. 음료 선택 <span className="text-[#E4002B]">*</span>
            </label>
            <span className="text-[11px] text-neutral-500">총 6종 중 1개 선택</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {DRINK_FLAVORS.map((drink) => {
              const isSelected = selectedDrink === drink.name;
              return (
                <button
                  key={drink.id}
                  type="button"
                  onClick={() => setSelectedDrink(drink.name)}
                  className={`px-3 py-2.5 rounded-xl border text-left transition-all flex items-center justify-between gap-1.5 cursor-pointer ${
                    isSelected
                      ? 'border-[#E4002B] bg-red-50/70 text-neutral-900 shadow-2xs ring-1 ring-[#E4002B]'
                      : 'border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-700'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: drink.dotColor }}
                    />
                    <span className="text-xs font-bold truncate">{drink.name}</span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {drink.isZero && (
                      <span className="text-[9px] font-black px-1 py-0.5 rounded bg-neutral-900 text-white leading-none">
                        ZERO
                      </span>
                    )}
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#E4002B]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. 사이즈 선택 */}
        <div className="mt-5 space-y-2.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-extrabold text-neutral-800">
              2. 사이즈 선택 <span className="text-[#E4002B]">*</span>
            </label>
            <span className="text-[11px] text-neutral-500">M / L 사이즈 고정</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {DRINK_SIZES.map((size) => {
              const isSelected = selectedSize === size.id;
              return (
                <button
                  key={size.id}
                  type="button"
                  onClick={() => setSelectedSize(size.id)}
                  className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'border-[#E4002B] bg-red-50/70 ring-1 ring-[#E4002B]'
                      : 'border-neutral-200 bg-white hover:bg-neutral-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-neutral-900">{size.label}</span>
                    {isSelected && (
                      <span className="w-4 h-4 rounded-full bg-[#E4002B] text-white flex items-center justify-center">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-1.5 text-[11px]">
                    <span className="text-neutral-500 font-medium">{size.volume}</span>
                    <span
                      className={`font-bold ${
                        size.extraPrice > 0 ? 'text-[#E4002B]' : 'text-neutral-600'
                      }`}
                    >
                      {size.extraPrice > 0 ? `+${size.extraPrice.toLocaleString()}원` : '기본 (+0원)'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Summary & Confirm Action */}
        <div className="mt-6 pt-4 border-t border-neutral-100 space-y-3">
          <div className="flex items-center justify-between text-xs bg-neutral-50 px-3.5 py-2.5 rounded-xl border border-neutral-200/70">
            <span className="text-neutral-500 font-medium">선택된 옵션</span>
            <span className="font-extrabold text-neutral-900">
              {selectedDrink} · {sizeInfo.label} ({sizeInfo.volume})
            </span>
          </div>

          <button
            type="button"
            onClick={handleConfirm}
            className="w-full py-3.5 bg-[#E4002B] hover:bg-[#B80022] text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>
              {finalPrice.toLocaleString()}원 · 장바구니에 담기
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
