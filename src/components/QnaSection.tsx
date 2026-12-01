import React, { useState } from 'react';
import {
  Search,
  ChevronDown,
  HelpCircle,
  MessageSquare,
  Sparkles,
  Send,
  CheckCircle2,
  Phone,
  Clock,
  PlusCircle,
  FileQuestion,
} from 'lucide-react';
import { QnaItem, CustomerInquiry } from '../types';
import { FAQ_LIST } from '../data/qnaData';

interface QnaSectionProps {
  onShowToast: (msg: string, sub?: string) => void;
}

export const QnaSection: React.FC<QnaSectionProps> = ({ onShowToast }) => {
  const [activeTab, setActiveTab] = useState<'faq' | 'inquiry'>('faq');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-1');

  // Customer Inquiries state
  const [inquiries, setInquiries] = useState<CustomerInquiry[]>([
    {
      id: 'inq-1',
      category: '치킨나이트/프로모션',
      title: '5조각 버킷도 치킨나이트 1+1 혜택이 적용되나요?',
      content:
        '밤 9시에 5조각 버킷을 주문하면 5조각이 더 제공되는지 궁금합니다!',
      authorName: '김*현',
      email: 'kim***@gmail.com',
      createdAt: '2026.11.08',
      status: 'answered',
      answer:
        '안녕하세요 고객님! KFC 치킨나이트 1+1 행사는 "오리지널 치킨 1조각" 및 "오리지널 통다리 1조각" 등 1조각 단품 메뉴에 한정하여 적용됩니다. 버킷(3, 5, 8조각) 메뉴는 자체 실속 할인이 반영된 구성으로 1+1 중복 적용은 되지 않는 점 양해 부탁드립니다.',
    },
    {
      id: 'inq-2',
      category: '주문/배달',
      title: '포장 픽업 시간을 40분 뒤로 지정하고 싶은데 가능한가요?',
      content:
        '퇴근 시간에 맞춰 매장에 방문하려고 합니다. 장바구니에서 원하는 시간으로 설정할 수 있나요?',
      authorName: '이*수',
      email: 'lee***@naver.com',
      createdAt: '2026.11.09',
      status: 'answered',
      answer:
        '네, 가능합니다! 장바구니의 [포장/매장 픽업] 탭에서 "직접 시간 지정"을 선택하신 후 원하시는 시간(예: 21:40)을 설정해 주시면 해당 시간에 맞추어 따뜻하고 바삭하게 조리해 드립니다.',
    },
  ]);

  // Form states for new inquiry
  const [formCategory, setFormCategory] = useState('치킨나이트/프로모션');
  const [formTitle, setFormTitle] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formAuthor, setFormAuthor] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState(false);

  // Filter FAQs
  const filteredFaqs = FAQ_LIST.filter((item) => {
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'popular') return Boolean(item.popular);
    return item.category === selectedCategory;
  });

  const handleToggleFaq = (id: string) => {
    setExpandedFaqId((prev) => (prev === id ? null : id));
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formContent.trim() || !formAuthor.trim() || !formEmail.trim()) {
      onShowToast('모든 항목을 입력해 주세요.', '이름, 이메일, 제목, 내용을 확인해 주세요.');
      return;
    }

    const newInquiry: CustomerInquiry = {
      id: `inq-${Date.now()}`,
      category: formCategory,
      title: formTitle.trim(),
      content: formContent.trim(),
      authorName: formAuthor.trim(),
      email: formEmail.trim(),
      createdAt: '방금 전',
      status: 'pending',
      answer: undefined,
    };

    setInquiries([newInquiry, ...inquiries]);
    setFormTitle('');
    setFormContent('');
    setIsSubmittedSuccess(true);
    onShowToast('1:1 문의가 정상적으로 접수되었습니다!', '담당자 확인 후 기재하신 이메일로 답변드립니다.');

    setTimeout(() => {
      setIsSubmittedSuccess(false);
    }, 4000);
  };

  return (
    <section id="qna" className="py-20 bg-white border-b border-neutral-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 text-[#E4002B] font-extrabold text-xs tracking-wider uppercase bg-red-50 border border-red-100 px-3 py-1 rounded-full mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>KFC HELP &amp; QnA</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 tracking-tight [text-wrap:balance]">
            궁금한 점을 <span className="text-[#E4002B]">빠르게 해결해 드립니다</span>
          </h2>
          <p className="text-neutral-600 mt-2 text-sm sm:text-base">
            1+1 치킨나이트 이용 방법부터 포장/픽업 시간 지정, 배달 및 조리 비결까지 확인하세요.
          </p>
        </div>

        {/* Tab Switcher: FAQ vs 1:1 Inquiry */}
        <div className="flex items-center justify-center mb-8">
          <div className="p-1 bg-neutral-100 rounded-2xl flex gap-1 border border-neutral-200/80">
            <button
              onClick={() => setActiveTab('faq')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'faq'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <FileQuestion className="w-4 h-4 text-[#E4002B]" />
              <span>자주 묻는 질문 (FAQ)</span>
            </button>
            <button
              onClick={() => setActiveTab('inquiry')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'inquiry'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <MessageSquare className="w-4 h-4 text-[#E4002B]" />
              <span>1:1 고객 문의하기</span>
              <span className="bg-red-100 text-[#E4002B] text-[10px] px-1.5 py-0.2 rounded-full font-bold">
                {inquiries.length}
              </span>
            </button>
          </div>
        </div>

        {activeTab === 'faq' ? (
          /* =================== TAB 1: FAQ ACCORDION =================== */
          <div className="space-y-6">
            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="궁금한 내용을 검색해 보세요 (예: 1+1, 시간, 픽업, 배달, 데우기, 원산지)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-2xl text-xs sm:text-sm focus:outline-hidden focus:border-[#E4002B] focus:bg-white transition-all shadow-2xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-700"
                >
                  지우기
                </button>
              )}
            </div>

            {/* Category Filter Chips */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
              {[
                { id: 'all', label: '전체' },
                { id: 'popular', label: '🔥 인기 질문' },
                { id: 'promo', label: '1+1 & 프로모션' },
                { id: 'order', label: '주문/픽업/배달' },
                { id: 'menu', label: '메뉴 & 조리 비결' },
                { id: 'store', label: '매장 이용' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                    selectedCategory === cat.id
                      ? 'bg-neutral-900 text-white border-neutral-900 shadow-2xs'
                      : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* FAQ Accordion List */}
            <div className="space-y-3 pt-2">
              {filteredFaqs.map((faq) => {
                const isExpanded = expandedFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isExpanded
                        ? 'border-[#E4002B]/40 bg-red-50/15 shadow-xs'
                        : 'border-neutral-200 bg-white hover:border-neutral-300'
                    }`}
                  >
                    <button
                      onClick={() => handleToggleFaq(faq.id)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-hidden"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-red-50 text-[#E4002B] font-black text-xs flex items-center justify-center shrink-0 border border-red-100 font-mono">
                          Q
                        </span>
                        <span className="font-bold text-sm sm:text-base text-neutral-900">
                          {faq.question}
                        </span>
                        {faq.popular && (
                          <span className="hidden sm:inline-block bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            자주 묻는 질문
                          </span>
                        )}
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-[#E4002B]' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-neutral-700 leading-relaxed border-t border-red-100/60 animate-in fade-in duration-200">
                        <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-neutral-100">
                          <span className="w-6 h-6 rounded-lg bg-neutral-900 text-white font-black text-xs flex items-center justify-center shrink-0 font-mono">
                            A
                          </span>
                          <div className="space-y-2 flex-1">
                            <p>{faq.answer}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredFaqs.length === 0 && (
                <div className="text-center py-12 bg-neutral-50 rounded-2xl border border-neutral-200 text-neutral-500">
                  <p className="text-sm font-semibold">검색 조건에 맞는 질문이 없습니다.</p>
                  <p className="text-xs text-neutral-400 mt-1">
                    다른 키워드로 검색하거나 아래 '1:1 고객 문의하기' 탭에 질문을 남겨주세요.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="mt-3 text-[#E4002B] text-xs font-bold underline cursor-pointer"
                  >
                    전체 질문 다시 보기
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* =================== TAB 2: 1:1 CUSTOMER INQUIRY =================== */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Inquiry Submission Form */}
            <div className="lg:col-span-7 bg-neutral-50/70 border border-neutral-200 rounded-3xl p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-2 mb-4">
                <PlusCircle className="w-5 h-5 text-[#E4002B]" />
                <h3 className="text-lg font-bold text-neutral-900">새 1:1 문의 작성</h3>
              </div>
              <p className="text-xs text-neutral-500 mb-6">
                질문이나 건의사항을 남겨주시면 담당 직원이 확인 후 이메일로 친절하게 안내해 드립니다.
              </p>

              {isSubmittedSuccess && (
                <div className="mb-5 bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-center gap-3 text-xs text-emerald-950 animate-in fade-in">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <p className="font-bold">문의가 성공적으로 등록되었습니다!</p>
                    <p className="text-emerald-700 mt-0.5">우측 '문의 내역' 목록에서 확인하실 수 있습니다.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                {/* Category select */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700">문의 유형</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B]"
                  >
                    <option value="치킨나이트/프로모션">치킨나이트 / 1+1 프로모션 관련</option>
                    <option value="주문/배달">주문 / 포장 픽업 / 딜리버리 배달</option>
                    <option value="메뉴/품질">메뉴 품질 / 원산지 / 알레르기</option>
                    <option value="매장 이용">매장 위치 / 운영시간 / 주차</option>
                    <option value="기타">기타 문의 및 제안</option>
                  </select>
                </div>

                {/* Author Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-neutral-700">작성자 이름</label>
                    <input
                      type="text"
                      placeholder="예: 홍길동"
                      value={formAuthor}
                      onChange={(e) => setFormAuthor(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B]"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-neutral-700">답변받을 이메일</label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B]"
                      required
                    />
                  </div>
                </div>

                {/* Inquiry Title */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700">문의 제목</label>
                  <input
                    type="text"
                    placeholder="문의하실 제목을 간략히 작성해주세요"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B]"
                    required
                  />
                </div>

                {/* Inquiry Content */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700">문의 내용</label>
                  <textarea
                    rows={4}
                    placeholder="궁금하신 사항을 자유롭게 입력해 주세요 (매장명, 방문 일시 등을 함께 작성해주시면 더 정확한 안내가 가능합니다)"
                    value={formContent}
                    onChange={(e) => setFormContent(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B] leading-relaxed"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#E4002B] hover:bg-[#B80022] text-white font-bold rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>1:1 문의 접수하기</span>
                </button>
              </form>
            </div>

            {/* Right Column: Submitted Inquiry List & History */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-neutral-900 flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-neutral-500" />
                  <span>최근 문의 내역</span>
                </h4>
                <span className="text-xs text-neutral-500 font-medium">{inquiries.length}건</span>
              </div>

              <div className="space-y-3">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="bg-white border border-neutral-200 rounded-2xl p-4 shadow-2xs space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-xs font-semibold text-[#E4002B] bg-red-50 px-2 py-0.5 rounded">
                        {inq.category}
                      </span>
                      <div className="flex items-center gap-2 text-neutral-400">
                        <span>{inq.createdAt}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full font-bold ${
                            inq.status === 'answered'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {inq.status === 'answered' ? '답변 완료' : '답변 대기'}
                        </span>
                      </div>
                    </div>

                    <h5 className="font-bold text-xs sm:text-sm text-neutral-900 leading-snug">
                      {inq.title}
                    </h5>

                    <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">
                      {inq.content}
                    </p>

                    {/* Show Answer if exists */}
                    {inq.answer && (
                      <div className="mt-2 pt-2.5 border-t border-neutral-100 bg-neutral-50/70 p-3 rounded-xl text-xs text-neutral-700 space-y-1">
                        <div className="flex items-center gap-1.5 font-bold text-neutral-900 text-[11px]">
                          <span className="w-4 h-4 bg-[#E4002B] text-white rounded flex items-center justify-center text-[10px] font-mono">
                            A
                          </span>
                          <span>KFC 고객행복센터 답변</span>
                        </div>
                        <p className="text-[11px] text-neutral-600 leading-relaxed pl-5">
                          {inq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Quick Help Desk Card */}
        <div className="mt-12 bg-neutral-50 border border-neutral-200 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-bold text-base text-neutral-900">
              전화 상담이 필요하신가요?
            </h4>
            <p className="text-xs sm:text-sm text-neutral-500">
              주문 취소, 단체 주문 상담, 매장 불편 사항은 고객센터로 즉시 연락주시면 빠르게 응대해 드립니다.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 bg-white px-5 py-3 rounded-2xl border border-neutral-200 shadow-2xs">
              <Phone className="w-5 h-5 text-[#E4002B]" />
              <div>
                <div className="text-[10px] text-neutral-400 font-medium">KFC 고객센터</div>
                <div className="text-lg font-black text-neutral-900 font-mono">1599-8484</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
