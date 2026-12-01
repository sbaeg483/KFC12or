import React, { useState, useEffect } from 'react';
import {
  X,
  UserPlus,
  LogIn,
  Crown,
  Mail,
  Phone,
  Lock,
  User,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Cake,
  ShieldCheck,
  Gift,
  Sparkles,
} from 'lucide-react';
import { MemberUser } from '../types';
import { DEMO_MEMBERS, getTierByKernels, getStarterCouponsForTier } from '../data/membershipData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'login' | 'signup';
  members: MemberUser[];
  onLoginSuccess: (user: MemberUser) => void;
  onSignupSuccess: (newUser: MemberUser) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  defaultTab = 'login',
  members,
  onLoginSuccess,
  onSignupSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>(defaultTab);
  const [showPassword, setShowPassword] = useState(false);

  // Login Form States
  const [loginIdentifier, setLoginIdentifier] = useState(''); // email or phone
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Signup Form States
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [birthday, setBirthday] = useState('');
  const [isVerified, setIsVerified] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [signupError, setSignupError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setActiveTab(defaultTab);
      setLoginError('');
      setSignupError('');
    }
  }, [isOpen, defaultTab]);

  if (!isOpen) return null;

  // Format phone numbers automatically as 010-XXXX-XXXX
  const formatPhoneInput = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 3) return digits;
    if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const idTrim = loginIdentifier.trim().toLowerCase();
    const normalizedPhone = loginIdentifier.replace(/\D/g, '');

    if (!idTrim || !loginPassword) {
      setLoginError('이메일(또는 휴대폰 번호)과 비밀번호를 모두 입력해 주세요.');
      return;
    }

    const foundUser = members.find(
      (m) =>
        (m.email.toLowerCase() === idTrim ||
          m.phone.replace(/\D/g, '') === normalizedPhone) &&
        m.password === loginPassword
    );

    if (!foundUser) {
      setLoginError('등록된 회원 정보가 없거나 비밀번호가 일치하지 않습니다.');
      return;
    }

    setLoginError('');
    onLoginSuccess(foundUser);
  };

  const handleQuickDemoLogin = (demoUser: MemberUser) => {
    const latestFromList = members.find((m) => m.id === demoUser.id) || demoUser;
    onLoginSuccess(latestFromList);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone || !trimmedEmail || !password) {
      setSignupError('필수 항목(이름, 휴대폰 번호, 이메일, 비밀번호)을 모두 입력해 주세요.');
      return;
    }

    if (trimmedPhone.replace(/\D/g, '').length < 10) {
      setSignupError('올바른 휴대폰 번호 10~11자리를 입력해 주세요.');
      return;
    }

    if (!trimmedEmail.includes('@')) {
      setSignupError('올바른 이메일 형식을 입력해 주세요.');
      return;
    }

    if (password.length < 4) {
      setSignupError('비밀번호는 최소 4자 이상 입력해 주세요.');
      return;
    }

    if (password !== passwordConfirm) {
      setSignupError('비밀번호 확인이 일치하지 않습니다.');
      return;
    }

    if (!agreeTerms) {
      setSignupError('멤버십 이용약관 및 개인정보 수집에 동의해 주세요.');
      return;
    }

    const duplicate = members.find(
      (m) =>
        m.email.toLowerCase() === trimmedEmail ||
        m.phone.replace(/\D/g, '') === trimmedPhone.replace(/\D/g, '')
    );

    if (duplicate) {
      setSignupError('이미 가입된 이메일 또는 휴대폰 번호입니다. (1인 1계정 제한)');
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];
    const newMember: MemberUser = {
      id: `member-${Date.now()}`,
      name: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      password,
      birthday: birthday || undefined,
      isVerified,
      kernels: 0, // 가입 즉시 일반 등급(0 커넬) 시작
      points: 2000, // 신규 가입 웰컴 포인트 2,000P 즉시 지급
      coupons: getStarterCouponsForTier('general'),
      joinedAt: todayStr,
      kernelHistory: [],
      orderHistory: [],
    };

    setSignupError('');
    onSignupSuccess(newMember);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] flex flex-col shadow-2xl border border-neutral-200 overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Top Modal Header */}
        <div className="p-5 sm:p-6 bg-neutral-900 text-white relative overflow-hidden shrink-0">
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#E4002B]/25 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1 rounded-xl shadow-xs shrink-0">
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/albamon_logo_new_8796d30d.png`}
                  alt="KFC"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-300">
                  <Crown className="w-3.5 h-3.5" />
                  <span>KFC MEMBERSHIP ACCOUNT</span>
                </div>
                <h3 className="text-lg font-black text-white mt-0.5">
                  {activeTab === 'login' ? 'KFC 멤버십 로그인' : 'KFC 멤버십 회원가입'}
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-full transition-colors cursor-pointer"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Login / Signup Switcher Tabs */}
          <div className="grid grid-cols-2 gap-1.5 bg-neutral-800/90 p-1 rounded-2xl mt-5 relative z-10">
            <button
              type="button"
              onClick={() => {
                setActiveTab('login');
                setLoginError('');
              }}
              className={`py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'login'
                  ? 'bg-[#E4002B] text-white shadow-xs'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              <LogIn className="w-4 h-4" />
              <span>로그인</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('signup');
                setSignupError('');
              }}
              className={`py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'signup'
                  ? 'bg-[#E4002B] text-white shadow-xs'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>회원가입 (혜택 즉시지급)</span>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-5 flex-1 bg-neutral-50/50">
          {activeTab === 'login' ? (
            /* =================== LOGIN TAB =================== */
            <div className="space-y-5">
              <form onSubmit={handleLoginSubmit} className="space-y-4 bg-white p-5 rounded-2xl border border-neutral-200 shadow-2xs">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-700 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-[#E4002B]" />
                    <span>이메일 또는 휴대폰 번호</span>
                  </label>
                  <input
                    type="text"
                    placeholder="예: silver@kfc.co.kr 또는 010-3333-4444"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B] focus:bg-white transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-700 flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5 text-[#E4002B]" />
                    <span>비밀번호</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="비밀번호 입력"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 pr-10 text-sm bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B] focus:bg-white transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 cursor-pointer"
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {loginError && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-[#E4002B] hover:bg-[#B80022] text-white font-black rounded-xl text-sm shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>로그인하고 내 등급 &amp; 커넬 확인하기</span>
                </button>
              </form>

              {/* Quick Demo Account Logins for Immediate Testing */}
              <div className="bg-white p-4 rounded-2xl border border-neutral-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-neutral-800 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>등급별 체험 회원 빠른 로그인</span>
                  </span>
                  <span className="text-[11px] text-neutral-400">원클릭 바로 로그인</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {DEMO_MEMBERS.map((demo) => {
                    const tier = getTierByKernels(demo.kernels);
                    return (
                      <button
                        key={demo.id}
                        type="button"
                        onClick={() => handleQuickDemoLogin(demo)}
                        className="p-2.5 rounded-xl border border-neutral-200 hover:border-[#E4002B] bg-neutral-50/70 hover:bg-red-50/40 text-left transition-all cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className={`text-[10px] font-black px-1.5 py-0.5 rounded ${
                              tier.id === 'general'
                                ? 'bg-neutral-800 text-white'
                                : tier.id === 'silver'
                                  ? 'bg-slate-200 text-slate-800'
                                  : tier.id === 'gold'
                                    ? 'bg-amber-100 text-amber-900'
                                    : 'bg-neutral-900 text-amber-300'
                            }`}
                          >
                            {tier.name}
                          </span>
                          <span className="text-xs font-mono font-black text-[#E4002B]">
                            {demo.kernels} 커넬
                          </span>
                        </div>
                        <div className="mt-1.5 flex items-center justify-between text-xs">
                          <span className="font-bold text-neutral-800 group-hover:text-[#E4002B]">
                            {demo.name}님
                          </span>
                          <span className="text-[10px] text-neutral-400">체험하기 →</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="text-center text-xs text-neutral-500">
                아직 KFC 멤버십 회원이 아니신가요?{' '}
                <button
                  type="button"
                  onClick={() => setActiveTab('signup')}
                  className="text-[#E4002B] font-bold hover:underline cursor-pointer"
                >
                  가입 즉시 쿠폰 3종 받기 →
                </button>
              </div>
            </div>
          ) : (
            /* =================== SIGNUP TAB =================== */
            <div className="space-y-4">
              {/* Welcome Coupon Preview Banner */}
              <div className="bg-gradient-to-r from-red-50 via-amber-50/80 to-red-50 border border-red-200/80 rounded-2xl p-3.5 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-black text-[#E4002B]">
                  <Gift className="w-4 h-4" />
                  <span>신규 회원가입 즉시 웰컴 쿠폰 3종 + 2,000P 증정!</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 text-[11px] text-neutral-700 font-semibold">
                  <div className="bg-white/90 px-2 py-1.5 rounded-lg border border-red-100 text-center">
                    <div className="text-[10px] text-neutral-400">매장방문</div>
                    <div className="text-[#E4002B] font-bold">징거 1천원권</div>
                  </div>
                  <div className="bg-white/90 px-2 py-1.5 rounded-lg border border-red-100 text-center">
                    <div className="text-[10px] text-neutral-400">딜리버리</div>
                    <div className="text-[#E4002B] font-bold">5천원 할인</div>
                  </div>
                  <div className="bg-white/90 px-2 py-1.5 rounded-lg border border-red-100 text-center">
                    <div className="text-[10px] text-neutral-400">징거벨오더</div>
                    <div className="text-[#E4002B] font-bold">비스켓 무료</div>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSignupSubmit} className="space-y-3.5 bg-white p-5 rounded-2xl border border-neutral-200 shadow-2xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-neutral-700 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-[#E4002B]" />
                      <span>이름 (실명) *</span>
                    </label>
                    <input
                      type="text"
                      placeholder="홍길동"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B] focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-neutral-700 flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-[#E4002B]" />
                      <span>휴대폰 번호 *</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="010-0000-0000"
                      value={phone}
                      onChange={(e) => setPhone(formatPhoneInput(e.target.value))}
                      className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B] focus:bg-white font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-[#E4002B]" />
                    <span>이메일 (로그인 아이디) *</span>
                  </label>
                  <input
                    type="email"
                    placeholder="example@kfc.co.kr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B] focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-neutral-700 flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5 text-[#E4002B]" />
                      <span>비밀번호 *</span>
                    </label>
                    <input
                      type="password"
                      placeholder="4자 이상 입력"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B] focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-neutral-700 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E4002B]" />
                      <span>비밀번호 확인 *</span>
                    </label>
                    <input
                      type="password"
                      placeholder="비밀번호 재입력"
                      value={passwordConfirm}
                      onChange={(e) => setPasswordConfirm(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-neutral-700 flex items-center gap-1">
                    <Cake className="w-3.5 h-3.5 text-rose-500" />
                    <span>생년월일 (생일 축하 무료 교환권 발급용)</span>
                  </label>
                  <input
                    type="date"
                    value={birthday}
                    onChange={(e) => setBirthday(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B] focus:bg-white"
                  />
                </div>

                {/* Verification & Policy Checkboxes */}
                <div className="space-y-2 pt-1 border-t border-neutral-100 text-xs">
                  <label className="flex items-start gap-2 cursor-pointer text-neutral-700">
                    <input
                      type="checkbox"
                      checked={isVerified}
                      onChange={(e) => setIsVerified(e.target.checked)}
                      className="mt-0.5 accent-[#E4002B]"
                    />
                    <span>
                      <strong className="text-neutral-900 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 inline" />
                        휴대폰 본인인증 완료 (승급 쿠폰 수령 필수)
                      </strong>
                      <span className="text-[11px] text-neutral-500 block">
                        승급 혜택 쿠폰은 본인인증 회원에 한하여 최초 승급 시 1회 지급됩니다.
                      </span>
                    </span>
                  </label>

                  <label className="flex items-start gap-2 cursor-pointer text-neutral-700">
                    <input
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="mt-0.5 accent-[#E4002B]"
                    />
                    <span>
                      <strong className="text-neutral-900">[필수] KFC 멤버십 이용약관 및 커넬 적립 정책 동의</strong>
                      <span className="text-[11px] text-neutral-500 block">
                        가입 축하 쿠폰은 동일 기기·휴대폰 번호·명의당 1회만 사용 가능합니다.
                      </span>
                    </span>
                  </label>
                </div>

                {signupError && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{signupError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-[#E4002B] hover:bg-[#B80022] text-white font-black rounded-xl text-sm shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>멤버십 가입 완료 &amp; 웰컴 쿠폰 3종 받기</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
