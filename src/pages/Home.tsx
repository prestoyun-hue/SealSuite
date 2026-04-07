import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';

export default function Home() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface text-on-surface antialiased">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-outline-variant/10">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <div className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 flex items-center gap-2">
            <Link to="/" className="hover:opacity-80 transition-opacity"><img src="https://www.sealsuite.com/optimized/640-sealsuite-logo-w-name.d7ad34d0.png" alt="SealSuite" className="h-8" referrerPolicy="no-referrer" /></Link>
          </div>
          <div className="flex items-center gap-6 ml-auto">
            <div className="hidden md:flex gap-6 items-center">
              <Link className="text-slate-600 dark:text-slate-400 font-semibold hover:text-blue-600 transition-colors duration-200 text-sm" to="/">씰스위트 홈</Link>
              
              <div className="relative group">
                <button className="text-primary font-extrabold bg-primary/10 hover:bg-primary/20 px-4 py-2 rounded-lg transition-colors duration-200 text-sm flex items-center gap-1">
                  보안 모듈
                  <span className="material-symbols-outlined text-[18px]">expand_more</span>
                </button>
                <div className="absolute top-full right-0 mt-2 w-56 bg-surface-container-lowest rounded-xl shadow-xl border border-outline-variant/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 flex flex-col py-2">
                  <Link to="/iam" className="px-4 py-2.5 text-sm font-medium text-on-surface hover:bg-surface-container hover:text-primary transition-colors">IAM</Link>
                  <Link to="/endpoint" className="px-4 py-2.5 text-sm font-medium text-on-surface hover:bg-surface-container hover:text-primary transition-colors">Endpoint Management</Link>
                  <Link to="/dlp" className="px-4 py-2.5 text-sm font-medium text-on-surface hover:bg-surface-container hover:text-primary transition-colors">DLP &amp; AI Security</Link>
                  <Link to="/ztna" className="px-4 py-2.5 text-sm font-medium text-on-surface hover:bg-surface-container hover:text-primary transition-colors">ZTNA &amp; SD-WAN</Link>
                  <Link to="/dynamic" className="px-4 py-2.5 text-sm font-medium text-on-surface hover:bg-surface-container hover:text-primary transition-colors">AI Dynamic Control</Link>
                </div>
              </div>
              <button className="text-slate-600 dark:text-slate-400 font-semibold hover:text-blue-600 transition-colors duration-200 text-sm" onClick={() => setIsContactModalOpen(true)}>문의하기</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-8 overflow-hidden flex items-center justify-center border-b border-outline-variant/20">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/cybersecurity/1920/1080?blur=4" 
            alt="Background" 
            className="w-full h-full object-cover opacity-30 dark:opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-surface/90 via-surface/80 to-surface"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
          <span className="inline-block px-4 py-1.5 mb-8 text-xs font-bold tracking-widest text-primary bg-primary/10 border border-primary/20 rounded-full uppercase backdrop-blur-sm">
            Zero Trust Evolution
          </span>
          <h1 className="md:text-7xl font-extrabold tracking-tight text-on-surface leading-[1.15] mb-8 break-keep text-5xl">
            AI 시대의 조직을 보호하는 <br />
            <span className="text-primary inline-block mt-2">제로 트러스트 보안 플랫폼</span>
          </h1>
          <p className="text-xl md:text-2xl text-on-surface-variant max-w-3xl leading-relaxed mb-12 font-medium">
            보안과 효율성을 위한 올인원(All-in-One) IT 인프라. <br/>전 세계 어디서나 안전하고 원활한 업무 환경을 구축하세요.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 bg-primary text-on-primary font-bold text-lg rounded-xl shadow-2xl shadow-primary/20 hover:scale-105 transition-transform">
              제안서 다운로드
            </button>
            <button onClick={() => setIsContactModalOpen(true)} className="px-8 py-4 bg-surface-container-highest text-on-surface font-bold text-lg rounded-xl hover:bg-surface-container-high transition-colors backdrop-blur-md">
              상담 신청하기
            </button>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative h-[500px] rounded-2xl overflow-hidden shadow-xl bg-surface-container-lowest">
              <img className="w-full h-full object-cover" alt="Global network and office management" src="https://sf16-sg.tiktokcdn.com/obj/eden-sg/ptvaeh7vbozps/20230314-142446.jpeg" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/20 to-transparent"></div>
              <div className="absolute bottom-8 left-8 text-on-primary">
                <div className="text-4xl font-extrabold tracking-tight">180,000+</div>
                <div className="text-sm font-bold opacity-90 uppercase tracking-widest mt-2">Global Employees Managed</div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-extrabold tracking-tight text-on-surface mb-8 leading-tight">
                바이트댄스(ByteDance)의 <br/>실전 경험이 녹아든 플랫폼
              </h2>
              <p className="text-lg text-on-surface-variant font-medium leading-relaxed mb-8">
                SealSuite는 18만 명의 직원과 300개 이상의 글로벌 오피스를 단 30명의 IT 인력으로 완벽하게 관리하는 ByteDance의 운영 효율성에서 시작되었습니다.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4 p-6 bg-surface-container-lowest rounded-xl shadow-sm">
                  <div className="flex-shrink-0 w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center security-pulse">
                    <span className="material-symbols-outlined text-primary">hub</span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-on-surface mb-2">Unified Solutions</h4>
                    <p className="text-sm font-medium text-on-surface-variant leading-relaxed">VPN, DLP, MDM이 하나로 통합되어 파편화된 보안 도구를 제거하고 가시성을 확보합니다.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-6 bg-surface-container-lowest rounded-xl shadow-sm">
                  <div className="flex-shrink-0 w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center security-pulse">
                    <span className="material-symbols-outlined text-primary">verified_user</span>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-on-surface mb-2">Zero Trust Principle</h4>
                    <p className="text-sm font-medium text-on-surface-variant leading-relaxed">어떠한 접속도 신뢰하지 않고 검증합니다. 위치와 관계없이 보안 정책을 동일하게 적용합니다.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="py-24 bg-surface px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-extrabold tracking-tight mb-6">강력한 핵심 보안 모듈</h2>
            <p className="text-on-surface-variant text-lg font-medium">복잡한 엔터프라이즈 환경을 위한 지능형 제어 시스템을 제공합니다.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* IAM */}
            <div className="p-8 bg-surface-container-lowest rounded-xl border border-outline-variant/20 hover:shadow-xl transition-all flex flex-col h-full">
              <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary">account_circle</span>
              </div>
              <h3 className="text-2xl font-extrabold mb-4">IAM</h3>
              <p className="text-on-surface-variant font-medium mb-6 leading-relaxed flex-grow">HR 시스템 연동으로 입사부터 퇴사까지 자동화된 계정 관리. 1000개 이상의 SaaS SSO 지원 및 강력한 MFA/RBAC를 제공합니다.</p>
              <div className="flex gap-2 flex-wrap mb-6">
                <span className="px-3 py-1 bg-surface-container text-xs font-bold rounded-lg text-on-surface">HR Integration</span>
                <span className="px-3 py-1 bg-surface-container text-xs font-bold rounded-lg text-on-surface">SSO</span>
                <span className="px-3 py-1 bg-surface-container text-xs font-bold rounded-lg text-on-surface">MFA/RBAC</span>
              </div>
              <Link to="/iam" className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-surface-container-high text-primary font-bold rounded-full hover:bg-primary hover:text-on-primary transition-all">
                자세히 보기 <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>

            {/* Endpoint */}
            <div className="p-8 bg-surface-container-lowest rounded-xl border border-outline-variant/20 hover:shadow-xl transition-all flex flex-col h-full">
              <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary">devices</span>
              </div>
              <h3 className="text-2xl font-extrabold mb-4">Endpoint Management</h3>
              <p className="text-on-surface-variant font-medium mb-6 leading-relaxed flex-grow">Multi-OS를 지원하는 통합 관리 시스템. 모바일 기기 관리(MDM)와 자동 패치 관리를 지원합니다.</p>
              <ul className="space-y-2 text-sm text-on-surface-variant font-bold mb-6">
                <li className="flex items-center gap-2"><span className="material-symbols-outlined text-lg text-primary">check_circle</span> Multi-OS support</li>
                <li className="flex items-center gap-2"><span className="material-symbols-outlined text-lg text-primary">check_circle</span> Patch Management</li>
                <li className="flex items-center gap-2"><span className="material-symbols-outlined text-lg text-primary">check_circle</span> Mobile Device Management</li>
              </ul>
              <Link to="/endpoint" className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-surface-container-high text-primary font-bold rounded-full hover:bg-primary hover:text-on-primary transition-all">
                자세히 보기 <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>

            {/* DLP & AI Security */}
            <div className="p-8 bg-surface-container-lowest rounded-xl border border-outline-variant/20 hover:shadow-xl transition-all flex flex-col h-full">
              <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary">shield_with_heart</span>
              </div>
              <h3 className="text-2xl font-extrabold mb-4">DLP &amp; AI Security</h3>
              <p className="text-on-surface-variant font-medium mb-6 leading-relaxed flex-grow">ChatGPT, DeepSeek 등 생성형 AI 정보 유출을 완벽하게 통제하고 지능적인 데이터를 분류합니다.</p>
              <div className="mb-6 pt-4 border-t border-outline-variant/10">
                <span className="text-xs font-extrabold text-primary flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">water_drop</span> Screen Watermarks included
                </span>
              </div>
              <Link to="/dlp" className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-surface-container-high text-primary font-bold rounded-full hover:bg-primary hover:text-on-primary transition-all">
                자세히 보기 <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>

            {/* ZTNA & SD-WAN */}
            <div className="p-8 bg-surface-container-lowest rounded-xl border border-outline-variant/20 hover:shadow-xl transition-all flex flex-col h-full">
              <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary">language</span>
              </div>
              <h3 className="text-2xl font-extrabold mb-4">ZTNA &amp; SD-WAN</h3>
              <p className="text-on-surface-variant font-medium mb-6 leading-relaxed flex-grow">App-level ZTNA로 전용선(MPLS)을 대체하는 지능형 SD-WAN을 구축하세요. IoT 장비를 위한 NAC 기능도 함께 제공됩니다.</p>
              <div className="grid grid-cols-2 gap-2 mb-6">
                <div className="p-2 bg-surface-container-low rounded-lg text-xs font-bold text-center">Replace MPLS</div>
                <div className="p-2 bg-surface-container-low rounded-lg text-xs font-bold text-center">IoT NAC Control</div>
              </div>
              <Link to="/ztna" className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-surface-container-high text-primary font-bold rounded-full hover:bg-primary hover:text-on-primary transition-all">
                자세히 보기 <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>

            {/* Center Image */}
            <div className="flex items-center justify-center p-8 rounded-xl bg-gradient-to-b from-primary/5 to-transparent border border-primary/10 shadow-sm hover:shadow-md transition-all">
              <img 
                src="https://www.sealsuite.com/optimized/home-hero-img.9afdc29d.png" 
                alt="Security Modules Center Illustration" 
                className="w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500" 
                referrerPolicy="no-referrer" 
              />
            </div>

            {/* AI Dynamic Control */}
            <div className="p-8 bg-surface-container-lowest rounded-xl border border-outline-variant/20 hover:shadow-xl transition-all flex flex-col h-full">
              <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary">bolt</span>
              </div>
              <h3 className="text-2xl font-extrabold mb-4">AI Dynamic Control</h3>
              <p className="text-on-surface-variant font-medium mb-6 leading-relaxed flex-grow">이상 징후 발생 시 60초 이내에 자동화된 응답과 조치를 취합니다. 사람의 개입 없이도 안전한 상태를 유지합니다.</p>
              <div className="flex items-center gap-2 text-primary font-extrabold mb-6">
                <span className="material-symbols-outlined font-bold">timer</span>
                <span className="text-sm">60s Response Time</span>
              </div>
              <Link to="/dynamic" className="mt-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-surface-container-high text-primary font-bold rounded-full hover:bg-primary hover:text-on-primary transition-all">
                자세히 보기 <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-surface-container-low px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-extrabold tracking-tight mb-4">유연한 요금제</h2>
            <p className="text-on-surface-variant text-lg font-medium">조직의 규모와 필요에 맞춰 합리적으로 선택하세요.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Free Trial */}
            <div className="p-8 bg-surface-container-lowest rounded-xl border border-outline-variant/20 hover:border-primary/30 transition-colors flex flex-col h-full">
              <div className="h-28">
                <h3 className="text-xl font-extrabold mb-2">Free Trial</h3>
                <div className="text-4xl font-extrabold">무료 체험판</div>
              </div>
              <ul className="space-y-4 mb-10 text-on-surface-variant text-sm font-bold flex-grow">
                <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary text-xl">check</span> 최대 10명</li>
                <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary text-xl">check</span> 5 기기</li>
                <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary text-xl">check</span> 30일 체험</li>
              </ul>
              <button onClick={() => setIsContactModalOpen(true)} className="w-full py-4 border-2 border-primary text-primary font-extrabold rounded-xl hover:bg-primary hover:text-on-primary transition-all mt-auto">체험 신청하기</button>
            </div>
            {/* Business Edition */}
            <div className="p-8 bg-primary text-on-primary rounded-xl shadow-2xl relative overflow-hidden ring-4 ring-primary/10 flex flex-col h-full">
              <div className="absolute top-5 right-5 bg-on-primary/20 px-3 py-1.5 rounded-lg text-[11px] font-extrabold uppercase tracking-widest">Recommended</div>
              <div className="h-28">
                <h3 className="text-xl font-extrabold mb-2">SaaS Business</h3>
                <div className="text-4xl font-extrabold leading-tight">연간 250,000원</div>
              </div>
              <ul className="space-y-4 mb-10 text-sm font-bold flex-grow">
                <li className="flex items-center gap-3"><span className="material-symbols-outlined text-xl">check</span> 전체 기능 액세스</li>
                <li className="flex items-center gap-3"><span className="material-symbols-outlined text-xl">check</span> 엔터프라이즈 지원</li>
                <li className="flex items-center gap-3"><span className="material-symbols-outlined text-xl">check</span> SLA 개런티</li>
              </ul>
              <button onClick={() => setIsContactModalOpen(true)} className="w-full py-4 bg-on-primary text-primary font-extrabold rounded-xl hover:bg-primary-container hover:text-on-primary transition-all shadow-xl mt-auto">상담 신청하기</button>
            </div>
            {/* Modular Pricing */}
            <div className="p-8 bg-surface-container-lowest rounded-xl border border-outline-variant/20 hover:border-primary/30 transition-colors flex flex-col h-full">
              <div className="h-28">
                <h3 className="text-xl font-extrabold mb-2">Modular Pricing</h3>
                <div className="text-4xl font-extrabold">원하는 기능만 선택</div>
              </div>
              <ul className="space-y-4 mb-10 text-sm font-bold flex-grow">
                <li className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-xl">check</span>
                    <span className="text-on-surface-variant">DLP</span>
                  </div>
                  <span className="text-primary font-extrabold text-base">문의</span>
                </li>
                <li className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-xl">check</span>
                    <span className="text-on-surface-variant">MDM</span>
                  </div>
                  <span className="text-primary font-extrabold text-base">문의</span>
                </li>
                <li className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-xl">check</span>
                    <span className="text-on-surface-variant">ZTNA</span>
                  </div>
                  <span className="text-primary font-extrabold text-base">문의</span>
                </li>
                <li className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-xl">check</span>
                    <span className="text-on-surface-variant">SD-WAN</span>
                  </div>
                  <span className="text-primary font-extrabold text-base">문의</span>
                </li>
              </ul>
              <button onClick={() => setIsContactModalOpen(true)} className="w-full py-4 bg-surface-container-highest text-on-surface font-extrabold rounded-xl hover:bg-surface-container-high transition-all mt-auto">상담 신청하기</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </div>
  );
}
