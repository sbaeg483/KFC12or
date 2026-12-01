import React, { useState } from 'react';
import {
  X,
  Search,
  MapPin,
  Phone,
  Clock,
  Car,
  Bike,
  Map as MapIcon,
  Maximize2,
  Minimize2,
  Globe,
  RotateCw,
  Navigation,
} from 'lucide-react';
import { Store } from '../types';
import { STORES } from '../data/storeData';

interface StoreFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedStore: Store | null;
  onSelectStore: (store: Store) => void;
}

type RegionFilter =
  | 'all'
  | 'seoul'
  | 'gyeonggi'
  | 'busan'
  | 'daegu'
  | 'chungcheong'
  | 'honam_gangwon_jeju';

// 사용자 제공 대한민국 전국 KFC 검색 임베드 URL
const NATIONWIDE_KFC_PB_URL =
  'https://www.google.com/maps/embed?pb=!1m3!2m1!1z7KCE6rWtIEtGQw!5e0!3m2!1sko!2skr!4v1795495629859!5m2!1sko!2skr';

const REGION_MAP_CONFIG: Record<
  RegionFilter,
  { label: string; mapUrl: string; keyword: string }
> = {
  all: {
    label: `전국 전체 (${STORES.length})`,
    mapUrl: NATIONWIDE_KFC_PB_URL,
    keyword: '전국 KFC',
  },
  seoul: {
    label: '서울',
    mapUrl:
      'https://maps.google.com/maps?q=KFC+%EC%84%9C%EC%9A%B8&ll=37.5665,126.9780&z=11&hl=ko&output=embed',
    keyword: '서울 KFC',
  },
  gyeonggi: {
    label: '경기·인천',
    mapUrl:
      'https://maps.google.com/maps?q=KFC+%EA%B2%BD%EA%B8%B0%EB%8F%84+%EC%9D%B8%EC%B2%9C&ll=37.4138,127.0183&z=10&hl=ko&output=embed',
    keyword: '경기·인천 KFC',
  },
  busan: {
    label: '부산·울산·경남',
    mapUrl:
      'https://maps.google.com/maps?q=KFC+%EB%B6%80%EC%82%B0&ll=35.25,128.95&z=10&hl=ko&output=embed',
    keyword: '부산·울산·경남 KFC',
  },
  daegu: {
    label: '대구·경북',
    mapUrl:
      'https://maps.google.com/maps?q=KFC+%EB%8C%80%EA%B5%AC&ll=35.8714,128.6014&z=10&hl=ko&output=embed',
    keyword: '대구·경북 KFC',
  },
  chungcheong: {
    label: '대전·세종·충청',
    mapUrl:
      'https://maps.google.com/maps?q=KFC+%EB%8C%80%EC%A0%84&ll=36.55,127.35&z=9&hl=ko&output=embed',
    keyword: '대전·세종·충청 KFC',
  },
  honam_gangwon_jeju: {
    label: '호남·강원·제주',
    mapUrl:
      'https://maps.google.com/maps?q=KFC+%EA%B4%91%EC%A3%BC+%EC%B6%98%EC%B2%9C+%EC%A0%9C%EC%A3%BC&ll=35.8,127.3&z=7&hl=ko&output=embed',
    keyword: '호남·강원·제주 KFC',
  },
};

// 주요 도시/구 좌표 테이블 (내 위치 기반 거리 정렬용)
const AREA_COORDS: Array<{ match: string; lat: number; lng: number }> = [
  { match: '강남', lat: 37.4979, lng: 127.0276 },
  { match: '서초', lat: 37.4923, lng: 127.0124 },
  { match: '마포', lat: 37.5568, lng: 126.9237 },
  { match: '송파', lat: 37.5117, lng: 127.0861 },
  { match: '종로', lat: 37.5704, lng: 126.9922 },
  { match: '중구', lat: 37.5636, lng: 126.9854 },
  { match: '서대문', lat: 37.5551, lng: 126.9369 },
  { match: '용산', lat: 37.5298, lng: 126.9647 },
  { match: '광진', lat: 37.5404, lng: 127.0692 },
  { match: '영등포', lat: 37.5219, lng: 126.9242 },
  { match: '성동', lat: 37.5612, lng: 127.0384 },
  { match: '양천', lat: 37.5261, lng: 126.8643 },
  { match: '노원', lat: 37.6551, lng: 127.0613 },
  { match: '분당', lat: 37.3947, lng: 127.1112 },
  { match: '안양', lat: 37.3999, lng: 126.9222 },
  { match: '부천', lat: 37.4841, lng: 126.7827 },
  { match: '고양', lat: 37.6619, lng: 126.7689 },
  { match: '수원', lat: 37.2659, lng: 127.0001 },
  { match: '화성', lat: 37.2035, lng: 127.0715 },
  { match: '의정부', lat: 37.7385, lng: 127.0459 },
  { match: '평택', lat: 36.9908, lng: 127.0853 },
  { match: '연수구', lat: 37.3863, lng: 126.6435 },
  { match: '남동구', lat: 37.4484, lng: 126.7011 },
  { match: '부평', lat: 37.4895, lng: 126.7235 },
  { match: '부산', lat: 35.1578, lng: 129.0596 },
  { match: '울산', lat: 35.5396, lng: 129.3387 },
  { match: '창원', lat: 35.2225, lng: 128.6819 },
  { match: '김해', lat: 35.2336, lng: 128.8673 },
  { match: '대구', lat: 35.8691, lng: 128.5944 },
  { match: '포항', lat: 36.0389, lng: 129.3652 },
  { match: '구미', lat: 36.1282, lng: 128.3309 },
  { match: '대전', lat: 36.3511, lng: 127.3782 },
  { match: '세종', lat: 36.4876, lng: 127.2602 },
  { match: '천안', lat: 36.8195, lng: 127.1565 },
  { match: '청주', lat: 36.6345, lng: 127.4882 },
  { match: '광주', lat: 35.1496, lng: 126.9154 },
  { match: '전주', lat: 35.8174, lng: 127.1436 },
  { match: '순천', lat: 34.9481, lng: 127.5194 },
  { match: '춘천', lat: 37.8785, lng: 127.7279 },
  { match: '원주', lat: 37.3474, lng: 127.9348 },
  { match: '제주', lat: 33.4996, lng: 126.5312 },
];

const calcDistanceKm = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
};

export const StoreFinderModal: React.FC<StoreFinderModalProps> = ({
  isOpen,
  onClose,
  selectedStore,
  onSelectStore,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [areaSearchInput, setAreaSearchInput] = useState('');
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');
  const [customMapUrl, setCustomMapUrl] = useState<string | null>(null);
  const [mapLabel, setMapLabel] = useState<string>('전국 KFC 매장 지도');
  const [mapRefreshNonce, setMapRefreshNonce] = useState(0);
  const [isLocating, setIsLocating] = useState(false);
  const [locationNotice, setLocationNotice] = useState<string | null>(null);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [isMapExpanded, setIsMapExpanded] = useState(false);
  const [filterNightOnly, setFilterNightOnly] = useState(false);
  const [filter24hOnly, setFilter24hOnly] = useState(false);
  const [filterParking, setFilterParking] = useState(false);

  if (!isOpen) return null;

  const getRegion = (address: string): RegionFilter => {
    if (address.startsWith('서울')) return 'seoul';
    if (address.startsWith('경기도') || address.startsWith('인천')) return 'gyeonggi';
    if (
      address.startsWith('부산') ||
      address.startsWith('울산') ||
      address.startsWith('경상남도')
    )
      return 'busan';
    if (address.startsWith('대구') || address.startsWith('경상북도')) return 'daegu';
    if (
      address.startsWith('대전') ||
      address.startsWith('세종') ||
      address.startsWith('충청')
    )
      return 'chungcheong';
    return 'honam_gangwon_jeju';
  };

  const getStoreCoords = (store: Store) => {
    const matched = AREA_COORDS.find(
      (c) => store.address.includes(c.match) || store.name.includes(c.match)
    );
    return matched || { lat: 37.5665, lng: 126.978 };
  };

  const storesWithDistance = STORES.map((store) => {
    if (!userCoords) return store;
    const coords = getStoreCoords(store);
    return {
      ...store,
      distanceKm: calcDistanceKm(userCoords.lat, userCoords.lng, coords.lat, coords.lng),
    };
  });

  const filteredStores = storesWithDistance
    .filter((store) => {
      if (regionFilter !== 'all' && getRegion(store.address) !== regionFilter) return false;
      const matchesQuery =
        store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        store.address.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchesQuery) return false;
      if (filterNightOnly && !store.isChickenNightActive) return false;
      if (filter24hOnly && !store.is24Hours) return false;
      if (filterParking && !store.hasParking) return false;
      return true;
    })
    .sort((a, b) => (userCoords ? (a.distanceKm ?? 999) - (b.distanceKm ?? 999) : 0));

  const activeMapUrl = customMapUrl || REGION_MAP_CONFIG[regionFilter].mapUrl;

  const handleSelectRegion = (reg: RegionFilter) => {
    setRegionFilter(reg);
    setCustomMapUrl(null);
    setMapLabel(
      reg === 'all' ? '전국 KFC 매장 지도' : `${REGION_MAP_CONFIG[reg].label} KFC 매장 지도`
    );
    setLocationNotice(null);
  };

  const handlePreviewStoreOnMap = (store: Store) => {
    const query = encodeURIComponent(`${store.name} ${store.address}`);
    setCustomMapUrl(`https://maps.google.com/maps?q=${query}&z=15&hl=ko&output=embed`);
    setMapLabel(`${store.name} 위치`);
    setLocationNotice(null);
  };

  // 이 지역 검색 실행: 입력된 지역명/검색어 또는 현재 지역 기준으로 지도 & 매장 목록 동시 검색
  const handleSearchThisArea = (overrideArea?: string) => {
    const areaText = (overrideArea ?? areaSearchInput).trim() || searchQuery.trim();
    setLocationNotice(null);

    if (areaText) {
      const encoded = encodeURIComponent(`KFC ${areaText}`);
      setCustomMapUrl(`https://maps.google.com/maps?q=${encoded}&z=13&hl=ko&output=embed`);
      setMapLabel(`'${areaText}' 주변 KFC 검색 결과`);
      setRegionFilter('all');
      setSearchQuery(areaText);
      setMapRefreshNonce((n) => n + 1);
      return;
    }

    // 입력값이 없으면 현재 보고 있는 지역 탭 기준으로 지도 재검색
    setCustomMapUrl(REGION_MAP_CONFIG[regionFilter].mapUrl);
    setMapLabel(
      regionFilter === 'all'
        ? '전국 KFC 매장 지도'
        : `${REGION_MAP_CONFIG[regionFilter].label} KFC 매장 지도`
    );
    setMapRefreshNonce((n) => n + 1);
  };

  // 현 위치 기반 이 지역 검색 (Geolocation API)
  const handleSearchNearMe = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationNotice('이 브라우저에서는 위치 정보를 지원하지 않습니다. 지역명을 직접 입력해 주세요.');
      return;
    }

    setIsLocating(true);
    setLocationNotice(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setUserCoords({ lat: latitude, lng: longitude });
        setRegionFilter('all');
        setSearchQuery('');
        setCustomMapUrl(
          `https://maps.google.com/maps?q=KFC&ll=${latitude},${longitude}&z=13&hl=ko&output=embed`
        );
        setMapLabel('현 위치 주변 KFC 검색 결과');
        setMapRefreshNonce((n) => n + 1);
        setIsLocating(false);
      },
      () => {
        setIsLocating(false);
        setLocationNotice(
          '위치 권한이 거부되었거나 확인할 수 없습니다. 위 입력창에 동네/역 이름을 입력해 검색해 보세요.'
        );
      },
      { enableHighAccuracy: false, timeout: 6000 }
    );
  };

  const handleResetToNationwide = () => {
    setRegionFilter('all');
    setSearchQuery('');
    setAreaSearchInput('');
    setCustomMapUrl(NATIONWIDE_KFC_PB_URL);
    setMapLabel('전국 KFC 매장 지도');
    setLocationNotice(null);
    setMapRefreshNonce((n) => n + 1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl sm:rounded-3xl max-w-6xl w-full h-[92vh] sm:h-[88vh] flex flex-col shadow-2xl border border-neutral-200 overflow-hidden">
        {/* Modal Header */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-neutral-100 flex items-center justify-between shrink-0 bg-neutral-50/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-red-100 text-[#E4002B] rounded-xl flex items-center justify-center font-bold shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-neutral-900">
                전국 KFC 매장 찾기
              </h3>
              <p className="text-[11px] sm:text-xs text-neutral-500">
                전국 KFC 지도를 보며 원하는 지역의 매장을 바로 검색·선택하세요.
              </p>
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

        {/* Two-Panel Body: Wider Nationwide Map + Store Directory */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Left / Top Panel: Google Maps Embed + "이 지역 검색" Floating Bar */}
          <div
            className={`${
              isMapExpanded ? 'lg:col-span-12 h-full' : 'lg:col-span-7'
            } bg-neutral-100 border-b lg:border-b-0 lg:border-r border-neutral-200 flex flex-col min-h-0`}
          >
            <div className="px-3.5 py-2 bg-white border-b border-neutral-100 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
              <div className="flex items-center gap-1.5 min-w-0">
                <MapIcon className="w-3.5 h-3.5 text-[#E4002B] shrink-0" />
                <span className="font-bold text-neutral-800 truncate">{mapLabel}</span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleSearchNearMe}
                  disabled={isLocating}
                  className="px-2.5 py-1 rounded-lg bg-neutral-900 hover:bg-[#E4002B] text-white font-bold text-[11px] flex items-center gap-1 transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Navigation className="w-3 h-3" />
                  <span>{isLocating ? '위치 확인 중...' : '현 위치 검색'}</span>
                </button>

                {(regionFilter !== 'all' || customMapUrl !== null || searchQuery !== '') && (
                  <button
                    type="button"
                    onClick={handleResetToNationwide}
                    className="px-2.5 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-[#E4002B] font-bold text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Globe className="w-3 h-3" />
                    <span>전국 KFC</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsMapExpanded(!isMapExpanded)}
                  className="px-2.5 py-1 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
                >
                  {isMapExpanded ? (
                    <>
                      <Minimize2 className="w-3 h-3" />
                      <span>목록 같이 보기</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3 h-3" />
                      <span>지도 크게</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div
              className={`relative w-full ${
                isMapExpanded ? 'flex-1 h-full' : 'h-60 sm:h-72 lg:flex-1 lg:h-full'
              }`}
            >
              {/* Floating "이 지역 검색" Search Pill on Top of Map */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSearchThisArea();
                }}
                className="absolute top-3 left-1/2 -translate-x-1/2 z-10 w-[92%] sm:w-auto max-w-md flex items-center gap-1.5 bg-white/95 backdrop-blur-md p-1.5 rounded-full shadow-lg border border-neutral-200"
              >
                <input
                  type="text"
                  value={areaSearchInput}
                  onChange={(e) => setAreaSearchInput(e.target.value)}
                  placeholder="보고 있는 지역/역 입력 (예: 성수, 서면, 대구)"
                  className="flex-1 min-w-[140px] sm:w-56 pl-3 pr-2 py-1 text-xs bg-transparent text-neutral-900 placeholder:text-neutral-400 focus:outline-hidden"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-full bg-[#E4002B] hover:bg-[#B80022] text-white font-bold text-[11px] flex items-center gap-1 shrink-0 shadow-xs transition-colors cursor-pointer"
                >
                  <RotateCw className="w-3 h-3" />
                  <span>이 지역 검색</span>
                </button>
              </form>

              {locationNotice && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 w-[92%] max-w-md bg-neutral-900/90 text-white text-[11px] font-medium px-3 py-2 rounded-xl shadow-lg text-center">
                  {locationNotice}
                </div>
              )}

              <iframe
                key={`${activeMapUrl}-${mapRefreshNonce}`}
                title="전국 KFC 매장 지도"
                src={activeMapUrl}
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

          {/* Right / Bottom Panel: Search, Region Filters & Store List */}
          {!isMapExpanded && (
            <div className="lg:col-span-5 flex flex-col min-h-0">
              {/* Search & Filter Controls */}
              <div className="p-3.5 sm:p-4 border-b border-neutral-100 space-y-2.5 shrink-0 bg-white">
                <div className="flex gap-1.5">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="매장명 또는 지역 검색 (예: 강남, 부산, 제주)"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && searchQuery.trim()) {
                          handleSearchThisArea(searchQuery);
                        }
                      }}
                      className="w-full pl-9 pr-12 py-2 text-xs sm:text-sm bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-hidden focus:border-[#E4002B] focus:bg-white transition-all"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-neutral-400 hover:text-neutral-700 cursor-pointer"
                      >
                        지우기
                      </button>
                    )}
                  </div>
                  {searchQuery.trim() && (
                    <button
                      type="button"
                      onClick={() => handleSearchThisArea(searchQuery)}
                      className="px-3 py-2 rounded-xl bg-neutral-900 hover:bg-[#E4002B] text-white text-xs font-bold shrink-0 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      지도 검색
                    </button>
                  )}
                </div>

                {/* Region Filter Tabs */}
                <div className="flex flex-wrap gap-1">
                  {(Object.keys(REGION_MAP_CONFIG) as RegionFilter[]).map((regKey) => (
                    <button
                      key={regKey}
                      type="button"
                      onClick={() => handleSelectRegion(regKey)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                        regionFilter === regKey
                          ? 'bg-[#E4002B] text-white shadow-2xs'
                          : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                      }`}
                    >
                      {REGION_MAP_CONFIG[regKey].label}
                    </button>
                  ))}
                </div>

                {/* Quick Feature Filters & Count */}
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap gap-1">
                    <button
                      onClick={() => setFilterNightOnly(!filterNightOnly)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                        filterNightOnly
                          ? 'bg-red-50 text-[#E4002B] border-red-300'
                          : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50'
                      }`}
                    >
                      🌙 치킨나이트
                    </button>
                    <button
                      onClick={() => setFilter24hOnly(!filter24hOnly)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                        filter24hOnly
                          ? 'bg-neutral-900 text-white border-neutral-900'
                          : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50'
                      }`}
                    >
                      24시간
                    </button>
                    <button
                      onClick={() => setFilterParking(!filterParking)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                        filterParking
                          ? 'bg-neutral-900 text-white border-neutral-900'
                          : 'bg-white text-neutral-600 border-neutral-200 hover:bg-neutral-50'
                      }`}
                    >
                      주차 가능
                    </button>
                  </div>

                  <span className="text-[11px] font-semibold text-neutral-500">
                    매장 <strong className="text-neutral-900">{filteredStores.length}</strong>곳
                  </span>
                </div>
              </div>

              {/* Stores List */}
              <div className="p-3.5 sm:p-4 overflow-y-auto space-y-2.5 flex-1">
                {filteredStores.map((store) => {
                  const isCurrent = selectedStore?.id === store.id;
                  return (
                    <div
                      key={store.id}
                      className={`p-3 rounded-2xl transition-all border ${
                        isCurrent
                          ? 'border-[#E4002B] bg-red-50/40 shadow-xs'
                          : 'border-neutral-100 hover:border-neutral-200 hover:bg-neutral-50/60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h4 className="font-bold text-neutral-900 text-sm">{store.name}</h4>
                            {userCoords && store.distanceKm !== undefined && (
                              <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                                약 {store.distanceKm}km
                              </span>
                            )}
                            {isCurrent && (
                              <span className="bg-[#E4002B] text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                                선택된 매장
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-neutral-600 mt-1 flex items-start gap-1">
                            <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                            <span>{store.address}</span>
                          </p>

                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-500 mt-1.5">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-neutral-400" />
                              <span>{store.hours}</span>
                            </span>
                            <span className="flex items-center gap-1">
                              <Phone className="w-3 h-3 text-neutral-400" />
                              <span>{store.phone}</span>
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-1 mt-2">
                            {store.isChickenNightActive && (
                              <span className="text-[10px] font-semibold bg-red-100 text-[#E4002B] px-1.5 py-0.5 rounded">
                                치킨나이트 1+1
                              </span>
                            )}
                            {store.is24Hours && (
                              <span className="text-[10px] font-semibold bg-neutral-100 text-neutral-700 px-1.5 py-0.5 rounded">
                                24시간
                              </span>
                            )}
                            {store.hasDelivery && (
                              <span className="text-[10px] font-semibold bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                <Bike className="w-3 h-3" /> 딜리버리
                              </span>
                            )}
                            {store.hasParking && (
                              <span className="text-[10px] font-semibold bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                <Car className="w-3 h-3" /> 주차
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5 shrink-0">
                          <button
                            onClick={() => {
                              onSelectStore(store);
                              onClose();
                            }}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              isCurrent
                                ? 'bg-neutral-900 text-white'
                                : 'bg-[#E4002B] hover:bg-[#B80022] text-white shadow-xs'
                            }`}
                          >
                            {isCurrent ? '선택됨' : '선택'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handlePreviewStoreOnMap(store)}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors cursor-pointer"
                          >
                            지도 보기
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {filteredStores.length === 0 && (
                  <div className="text-center py-8 text-neutral-500 space-y-2">
                    <p className="text-sm">목록에 일치하는 매장이 없지만 지도에서 바로 찾을 수 있습니다.</p>
                    {searchQuery.trim() && (
                      <button
                        type="button"
                        onClick={() => handleSearchThisArea(searchQuery)}
                        className="px-3.5 py-2 rounded-xl bg-[#E4002B] text-white text-xs font-bold hover:bg-[#B80022] transition-colors cursor-pointer"
                      >
                        지도에서 '{searchQuery}' KFC 검색하기
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
