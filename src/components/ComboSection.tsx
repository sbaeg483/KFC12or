import React, { useState } from 'react';
import { Check, Sparkles, ShoppingBag } from 'lucide-react';
import { MenuItem } from '../types';
import { DRINK_FLAVORS, DRINK_SIZES, DrinkSizeId } from '../data/menuData';

interface ComboSectionProps {
  onOrderCombo: (
    comboItem: MenuItem,
    option?: string,
    selectedDrink?: string,
    selectedDrinkSize?: DrinkSizeId
  ) => void;
  comboItem: MenuItem;
}

export const ComboSection: React.FC<ComboSectionProps> = ({
  onOrderCombo,
  comboItem,
}) => {
  const [drinkChoice, setDrinkChoice] = useState<string>('코카콜라제로');
  const [sizeChoice, setSizeChoice] = useState<DrinkSizeId>('M');
  const [isAdded, setIsAdded] = useState(false);

  const selectedSizeObj = DRINK_SIZES.find((s) => s.id === sizeChoice) || DRINK_SIZES[0];
  const displayPrice = comboItem.price + selectedSizeObj.extraPrice;

  const handleOrder = () => {
    const optionText = `${drinkChoice} · ${selectedSizeObj.label} (${selectedSizeObj.volume})`;
    onOrderCombo(
      {
        ...comboItem,
        price: displayPrice,
      },
      optionText,
      drinkChoice,
      sizeChoice
    );
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <section id="combo" className="py-10 sm:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-neutral-950 via-neutral-900 to-[#1A0306] text-white rounded-2xl sm:rounded-3xl p-5 sm:p-10 shadow-2xl relative overflow-hidden border border-neutral-800">
          {/* Subtle background logo watermark in SVG */}
          <div className="absolute -right-8 -bottom-10 text-white/5 font-black text-9xl pointer-events-none select-none">
            KFC
          </div>

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 bg-[#E4002B] text-white text-[10px] sm:text-xs font-black tracking-widest px-2.5 sm:px-3 py-1 rounded-md mb-3 uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>RECOMMENDED COMBINATION</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight [text-wrap:balance]">
              오리지널 통다리 꿀조합 SET
            </h2>

            <p className="text-neutral-300 text-xs sm:text-base mt-2.5 sm:mt-3 leading-relaxed font-light">
              "겉바속촉 통다리에 매콤한 살사 소스 한 딥, 부드러운 매쉬포테이토 한 입으로 완성되는
              환상의 밸런스!"
            </p>

            {/* Combo Items Cards Grid */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-5 sm:mt-7">
              {/* Combo Element 1 */}
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl p-2.5 sm:p-4 border border-white/15 flex flex-col items-center text-center">
                <div className="h-11 w-14 sm:h-14 sm:w-16 mb-1.5 flex items-center justify-center">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/aistudio/DL_1171968_20260731171658888_f4fd86da.png`}
                    alt="오리지널 통다리"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain drop-shadow-md"
                  />
                </div>
                <div className="font-bold text-[11px] sm:text-sm text-white leading-tight">오리지널 통다리 2조각</div>
                <div className="hidden sm:block text-xs text-neutral-400 mt-1">100% 닭다리 순살의 부드러움</div>
              </div>

              {/* Combo Element 2 */}
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl p-2.5 sm:p-4 border border-white/15 flex flex-col items-center text-center">
                <div className="h-11 w-11 sm:h-14 sm:w-14 mb-1.5 flex items-center justify-center">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/aistudio/DL_1545604_20260803110001528_5897cead.png`}
                    alt="스파이시 살사 소스"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain drop-shadow-md"
                  />
                </div>
                <div className="font-bold text-[11px] sm:text-sm text-white leading-tight">스파이시 살사 소스</div>
                <div className="hidden sm:block text-xs text-neutral-400 mt-1">산뜻하게 매콤한 감칠맛</div>
              </div>

              {/* Combo Element 3 */}
              <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl p-2.5 sm:p-4 border border-white/15 flex flex-col items-center text-center">
                <div className="h-11 w-11 sm:h-14 sm:w-14 mb-1.5 flex items-center justify-center">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/aistudio/DL_1346020_20260803105133190_bce4a261.png`}
                    alt="매쉬포테이토 & 그레이비"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain drop-shadow-md"
                  />
                </div>
                <div className="font-bold text-[11px] sm:text-sm text-white leading-tight">매쉬포테이토 &amp; 그레이비</div>
                <div className="hidden sm:block text-xs text-neutral-400 mt-1">부드럽고 고소한 정통 사이드</div>
              </div>
            </div>

            {/* Drink & Size Selector */}
            <div className="mt-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <span className="text-xs font-semibold text-neutral-400 shrink-0">세트 음료 선택:</span>
                <div className="flex flex-wrap gap-1.5">
                  {DRINK_FLAVORS.map((drink) => (
                    <button
                      key={drink.id}
                      type="button"
                      onClick={() => setDrinkChoice(drink.name)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        drinkChoice === drink.name
                          ? 'bg-white text-neutral-900 shadow-xs'
                          : 'bg-white/10 text-neutral-300 hover:bg-white/20'
                      }`}
                    >
                      {drink.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-neutral-400 shrink-0">음료 사이즈:</span>
                <div className="flex gap-1.5">
                  {DRINK_SIZES.map((size) => (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSizeChoice(size.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        sizeChoice === size.id
                          ? 'bg-amber-300 text-neutral-950 shadow-xs'
                          : 'bg-white/10 text-neutral-300 hover:bg-white/20'
                      }`}
                    >
                      {size.label} ({size.volume}) {size.extraPrice > 0 ? `+${size.extraPrice}원` : ''}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Price & Order Action */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-5 pt-4 border-t border-white/10">
              <div className="flex items-baseline gap-2">
                <span className="text-sm text-neutral-400 line-through tabular-nums">
                  {((comboItem.originalPrice || comboItem.price) + selectedSizeObj.extraPrice).toLocaleString()}원
                </span>
                <span className="text-3xl font-black text-amber-300 tabular-nums">
                  {displayPrice.toLocaleString()}원
                </span>
                {comboItem.originalPrice && comboItem.originalPrice > comboItem.price && (
                  <span className="text-xs bg-red-600 text-white font-bold px-2 py-0.5 rounded">
                    {Math.round(((comboItem.originalPrice - comboItem.price) / comboItem.originalPrice) * 100)}% 할인
                  </span>
                )}
              </div>

              <button
                onClick={handleOrder}
                className="bg-[#E4002B] hover:bg-[#B80022] text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all text-center text-base sm:text-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                {isAdded ? (
                  <>
                    <Check className="w-5 h-5 text-amber-300" />
                    <span>장바구니에 담겼습니다!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>꿀조합 세트 한번에 주문하기</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
