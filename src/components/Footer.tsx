import React from 'react';
import { Phone, Clock, ExternalLink } from 'lucide-react';

interface FooterProps {
  onOpenNewsModal?: (tab: 'promotions' | 'notices') => void;
  onOpenMembershipModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenNewsModal, onOpenMembershipModal }) => {
  return (
    <footer className="bg-[#111111] text-neutral-400 py-14 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-neutral-800">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1 rounded-lg inline-flex items-center justify-center shadow-xs">
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/albamon_logo_new_8796d30d.png`}
                  alt="KFC"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <span className="text-white font-bold text-lg tracking-tight">KOREA</span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-sm">
              커널 샌더스의 11가지 비밀 레시피와 특수 압력 튀김 방식으로 언제나 겉은 바삭하고
              속은 육즙 가득 촉촉한 정통 오리지널 치킨을 제공합니다.
            </p>
            <div className="text-xs text-neutral-500 space-y-1">
              <p>케이에프씨코리아(유) | 대표이사: 신호상 | 사업자등록번호: 201-81-22998</p>
              <p>서울특별시 중구 을지로 100 파인에비뉴 B동</p>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3">고객센터 &amp; 단체주문</h4>
            <div className="flex items-center gap-2 text-2xl font-black text-white font-mono">
              <Phone className="w-5 h-5 text-[#E4002B]" />
              <span>1599-8484</span>
            </div>
            <p className="text-xs text-neutral-400 mt-2 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-neutral-500" />
              <span>운영시간: 10:00 ~ 22:00 (연중무휴)</span>
            </p>
          </div>

          {/* Official SNS Channels */}
          <div>
            <h4 className="text-white font-bold text-sm mb-3">공식 SNS 채널</h4>
            <div className="flex gap-2.5">
              <a
                href="https://www.instagram.com/kfc_korea/"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 bg-neutral-800 hover:bg-[#E4002B] text-white rounded-xl flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="Instagram"
              >
                Insta
              </a>
              <a
                href="https://www.youtube.com/@KFCKOREA"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 bg-neutral-800 hover:bg-[#E4002B] text-white rounded-xl flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="YouTube"
              >
                YT
              </a>
              <a
                href="https://www.facebook.com/KFC.KR"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 bg-neutral-800 hover:bg-[#E4002B] text-white rounded-xl flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="Facebook"
              >
                FB
              </a>
            </div>
            <p className="text-xs text-neutral-500 mt-3">
              KFC 코리아 공식 채널에서 신메뉴와 프로모션 소식을 가장 먼저 확인하세요.
            </p>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <div className="flex flex-wrap gap-4 items-center">
            {onOpenMembershipModal && (
              <>
                <button
                  onClick={onOpenMembershipModal}
                  className="hover:text-amber-300 transition-colors cursor-pointer text-amber-400 font-bold flex items-center gap-1"
                >
                  <span>👑 KFC 멤버십 혜택</span>
                </button>
                <span aria-hidden="true">·</span>
              </>
            )}
            {onOpenNewsModal && (
              <>
                <button
                  onClick={() => onOpenNewsModal('promotions')}
                  className="hover:text-white transition-colors cursor-pointer text-[#E4002B] font-bold"
                >
                  진행중인 프로모션
                </button>
                <span aria-hidden="true">·</span>
                <button
                  onClick={() => onOpenNewsModal('notices')}
                  className="hover:text-white transition-colors cursor-pointer font-bold"
                >
                  공지사항
                </button>
                <span aria-hidden="true">·</span>
              </>
            )}
            <a href="#" className="hover:text-white transition-colors">
              이용약관
            </a>
            <span aria-hidden="true">·</span>
            <a href="#" className="hover:text-white font-bold text-neutral-300 transition-colors">
              개인정보처리방침
            </a>
            <span aria-hidden="true">·</span>
            <a href="#" className="hover:text-white transition-colors">
              위치기반서비스 이용약관
            </a>
          </div>
          <p>© 2026 KFC Korea Co., Ltd. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};
