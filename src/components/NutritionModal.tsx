import React from 'react';
import { X, ShieldCheck, AlertCircle } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';

interface NutritionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NutritionModal: React.FC<NutritionModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-neutral-200 overflow-hidden">
        {/* Modal Header */}
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between shrink-0 bg-neutral-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-red-100 text-[#E4002B] rounded-xl flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-neutral-900">영양성분 및 원산지 정보</h3>
              <p className="text-xs text-neutral-500">KFC 오리지널 치킨의 투명한 영양 성분표</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Origin Card */}
          <div className="bg-emerald-50/70 border border-emerald-200 p-4 rounded-2xl flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-emerald-950">
              <span className="font-bold">국내산 닭고기 100% 사용: </span>
              KFC 오리지널 치킨(뼈 치킨) 및 오리지널 통다리(순살)는 HACCP 인증을 받은
              <strong> 100% 국내산 신선육</strong>만을 사용합니다.
            </div>
          </div>

          {/* Nutrition Table */}
          <div>
            <h4 className="text-sm font-bold text-neutral-900 mb-3">메뉴별 영양성분 정보</h4>
            <div className="overflow-x-auto rounded-xl border border-neutral-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-100 text-neutral-700 font-bold border-b border-neutral-200">
                  <tr>
                    <th className="py-2.5 px-3">메뉴명</th>
                    <th className="py-2.5 px-3">열량(kcal)</th>
                    <th className="py-2.5 px-3">단백질(g)</th>
                    <th className="py-2.5 px-3">나트륨(mg)</th>
                    <th className="py-2.5 px-3">알레르기 유발물질</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-neutral-600 font-normal">
                  {MENU_ITEMS.map((item) => (
                    <tr key={item.id} className="hover:bg-neutral-50/70 transition-colors">
                      <td className="py-2.5 px-3 font-semibold text-neutral-900">{item.name}</td>
                      <td className="py-2.5 px-3 font-mono tabular-nums">{item.calories || '-'}</td>
                      <td className="py-2.5 px-3 font-mono tabular-nums">
                        {item.id.includes('thigh') ? '24g' : item.id.includes('1pc') ? '21g' : '18~45g'}
                      </td>
                      <td className="py-2.5 px-3 font-mono tabular-nums">
                        {item.id.includes('thigh') ? '520mg' : item.id.includes('1pc') ? '540mg' : '480~1200mg'}
                      </td>
                      <td className="py-2.5 px-3 text-neutral-500">
                        {item.allergens?.join(', ') || '해당 없음'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Allergy Notice */}
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-950 leading-relaxed">
              <p className="font-bold">알레르기 정보 안내</p>
              <p className="mt-0.5">
                본 제품은 난류, 우유, 메밀, 땅콩, 대두, 밀, 고등어, 게, 새우, 돼지고기, 복숭아, 토마토,
                아황산류, 호두, 닭고기, 쇠고기, 오징어, 조개류(굴, 전복, 홍합 포함), 잣 등을 사용한
                제품과 같은 제조 시설에서 제조하고 있습니다.
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-neutral-100 bg-neutral-50 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
          >
            확인 및 닫기
          </button>
        </div>
      </div>
    </div>
  );
};
