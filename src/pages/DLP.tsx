import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';

export default function DLP() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <div className="bg-surface font-body text-on-background antialiased overflow-x-hidden">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-outline-variant/10">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <div className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 flex items-center gap-2">
            <Link to="/" className="hover:opacity-80 transition-opacity"><img src="https://www.sealsuite.com/optimized/640-sealsuite-logo-w-name.d7ad34d0.png" alt="SealSuite" className="h-8" referrerPolicy="no-referrer" /></Link>
            <span className="text-slate-400 text-lg font-medium">&gt;</span>
            <span>DLP</span>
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
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[700px] flex items-center overflow-hidden bg-surface-container-low px-8 lg:px-24 py-16">
          <div className="grid lg:grid-cols-12 gap-12 items-center w-full max-w-7xl mx-auto">
            <div className="z-10 lg:col-span-7">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-container/10 text-primary font-extrabold text-[11px] tracking-widest mb-6 uppercase">Next-Gen DLP &amp; AI</span>
              <h1 className="text-[3.75rem] leading-[1.05] font-black text-on-surface mb-8 font-headline">
                생성형 AI 시대, <br/>
                <span className="text-primary">기업의 데이터</span>를 <br/>
                완벽하게 보호합니다.
              </h1>
              <p className="text-xl font-medium text-on-surface-variant leading-relaxed mb-10 max-w-xl">
                ChatGPT, DeepSeek 등 승인되지 않은 AI 도구로의 데이터 유출을 실시간 차단하고, 지능형 엔진으로 민감 정보를 자동 분류하세요.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-extrabold text-lg hover:shadow-lg hover:shadow-primary/20 transition-all">제안서 다운로드</button>
                <button onClick={() => setIsContactModalOpen(true)} className="bg-surface-container-highest text-primary px-8 py-4 rounded-xl font-extrabold text-lg hover:bg-surface-container-high transition-all">상담 신청하기</button>
              </div>
            </div>
            <div className="relative lg:col-span-5 flex items-center justify-center">
              <div className="absolute inset-0 security-pulse-dlp rounded-full animate-pulse"></div>
              <img className="relative z-10 w-full h-auto object-contain" alt="DLP Security Visualization" src="https://www.sealsuite.com/optimized/solution-data-protection-hero.cf69d465.png"/>
            </div>
          </div>
        </section>

        {/* Section 1: Shadow AI Control (Bento Grid) */}
        <section className="py-24 px-8 lg:px-24 bg-surface border-b border-surface-variant/30">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <h2 className="text-4xl font-black text-on-surface mb-4 font-headline">섀도우 AI 완벽 통제</h2>
              <p className="text-on-surface-variant text-lg font-medium">기업 내에서 무분별하게 사용되는 미승인 AI 도구를 실시간으로 가시화하고 제어합니다.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-surface-container-low rounded-3xl p-10 flex flex-col justify-center border border-outline-variant/20">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-8">
                  <span className="material-symbols-outlined text-primary text-3xl">monitoring</span>
                </div>
                <h3 className="text-2xl font-extrabold mb-4 font-headline">실시간 AI 상호작용 모니터링</h3>
                <p className="text-on-surface-variant font-medium leading-relaxed">소스코드, 재무 데이터 등의 복사/붙여넣기 및 파일 업로드 시도를 즉각적으로 감지하여 유출을 방지합니다.</p>
              </div>
              <div className="bg-primary text-on-primary rounded-3xl p-10 flex flex-col justify-center shadow-xl">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
                  <span className="material-symbols-outlined text-white text-3xl">policy</span>
                </div>
                <h3 className="text-2xl font-extrabold mb-4 font-headline">정교한 정책 설정</h3>
                <p className="font-medium opacity-90 leading-relaxed">부서별, 사용자별로 각기 다른 AI 도구 접근 권한과 데이터 전송 규칙을 부여할 수 있습니다.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Intelligent Data Classification */}
        <section className="py-24 px-8 lg:px-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm space-y-4 border border-outline-variant/10">
                  <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>description</span>
                  <h4 className="font-extrabold text-lg">기밀 문서</h4>
                  <p className="text-sm font-semibold text-on-surface-variant leading-snug">영업 비밀, 특허 문서 자동 식별</p>
                </div>
                <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm space-y-4 translate-y-8 border border-outline-variant/10">
                  <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>badge</span>
                  <h4 className="font-extrabold text-lg">개인 정보</h4>
                  <p className="text-sm font-semibold text-on-surface-variant leading-snug">주민번호, 카드번호 패턴 인식</p>
                </div>
                <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm space-y-4 border border-outline-variant/10">
                  <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>code</span>
                  <h4 className="font-extrabold text-lg">소스 코드</h4>
                  <p className="text-sm font-semibold text-on-surface-variant leading-snug">주요 알고리즘 및 API 키 감지</p>
                </div>
                <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm space-y-4 translate-y-8 border border-outline-variant/10">
                  <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>finance_chip</span>
                  <h4 className="font-extrabold text-lg">재무 데이터</h4>
                  <p className="text-sm font-semibold text-on-surface-variant leading-snug">분기별 실적 및 투자 계획 관리</p>
                </div>
              </div>
            </div>
            <div className="flex-1 order-1 lg:order-2">
              <span className="text-primary font-black tracking-widest text-[11px] uppercase mb-4 block">Intelligent Classification</span>
              <h2 className="text-4xl font-black text-on-surface mb-6 font-headline">AI가 스스로 학습하고 <br/>데이터를 분류합니다.</h2>
              <p className="text-lg font-medium text-on-surface-variant leading-relaxed mb-8">
                고도화된 AI 엔진이 파일의 맥락과 콘텐츠를 실시간으로 분석합니다. 단순한 키워드 매칭을 넘어 문서의 민감도를 스스로 판단하고 보안 등급을 자동 부여합니다.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary font-bold">check_circle</span>
                  <span className="font-bold text-on-surface">비정형 데이터 분석 (이미지 내 텍스트 포함)</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary font-bold">check_circle</span>
                  <span className="font-bold text-on-surface">사용자 커스텀 분류 규칙 생성</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3: Digital Forensics & Watermarking */}
        <section className="py-24 px-8 lg:px-24 bg-surface overflow-hidden">
          <div className="max-w-7xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-black mb-4 font-headline">강력한 사후 추적, 스크린 워터마크</h2>
            <p className="text-on-surface-variant text-lg font-medium max-w-2xl mx-auto">유출 사고 발생 시, 가시적/비가시적 워터마크를 통해 유출 경로를 정확히 파악하고 신속하게 대응할 수 있습니다.</p>
          </div>
          <div className="max-w-5xl mx-auto bg-slate-950 rounded-[2.5rem] p-4 shadow-2xl relative">
            <div className="aspect-video rounded-[2rem] overflow-hidden relative">
              <img className="w-full h-full object-cover opacity-60" alt="A computer monitor showing a corporate application with subtle, semi-transparent diagonal text overlay displaying user ID and timestamp" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeGEBzAakWLySy946QrTY3kr1GuurNnOOYe3nDoGhpjz_Z1gMm6QPKpg8FecUdUYgtjZKm-suYtNv9lHbSy0qRcRsCgfaJeCeS0PMeqRKCGJ5PVuenWiEG7rL3OuK2U-FdtX5bCEvEWb2LB1R6XJoHTplUTxHW1sTZtFest763Ml9rS9jeeHkme_FDQmRa1vLepM7AVxXVVXs6lRXuMAODHSrm_pAGfVfZ_ry_iHyBExZ93W5quQenwhpp4xJeg3l9QZTRBTi86wA"/>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white/20 text-3xl font-black transform -rotate-45 select-none pointer-events-none">
                  CONFIDENTIAL - USER_9402 - 2024.05.21
                </div>
              </div>
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div className="glass-card bg-white/10 p-4 rounded-xl text-white border border-white/10">
                  <div className="text-[10px] uppercase font-black tracking-widest mb-1 opacity-70">Forensic ID</div>
                  <div className="font-mono font-bold">8F2-A94-91-X</div>
                </div>
                <div className="flex gap-2">
                  <div className="bg-primary px-4 py-2 rounded-lg text-white text-xs font-black">Visible Active</div>
                  <div className="bg-white/20 px-4 py-2 rounded-lg text-white text-xs font-black backdrop-blur-md border border-white/10">Stealth Mode</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Use Cases */}
        <section className="py-24 px-8 lg:px-24 bg-surface-container-low border-y border-surface-variant/20">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-16">
              <div>
                <h2 className="text-4xl font-black mb-4 font-headline">주요 활용 사례</h2>
                <p className="text-on-surface-variant text-lg font-medium">다양한 산업 현장에서 입증된 SealSuite의 보안 가치</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="group bg-surface-container-lowest p-10 rounded-3xl hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-primary/20 shadow-sm hover:shadow-xl">
                <div className="mb-6 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">terminal</span>
                </div>
                <h3 className="text-xl font-extrabold mb-4 font-headline">소스코드 보안</h3>
                <p className="text-on-surface-variant font-medium leading-relaxed">개발자의 ChatGPT 활용 시 핵심 알고리즘이나 API Key가 외부로 전송되는 것을 즉각 차단합니다.</p>
              </div>
              <div className="group bg-surface-container-lowest p-10 rounded-3xl hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-primary/20 shadow-sm hover:shadow-xl">
                <div className="mb-6 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">gavel</span>
                </div>
                <h3 className="text-xl font-extrabold mb-4 font-headline">컴플라이언스 준수</h3>
                <p className="text-on-surface-variant font-medium leading-relaxed">GDPR, 개인정보보호법 등 글로벌 및 국내 규제 가이드라인에 맞춘 자동 데이터 탐지 및 관리 체계를 구축합니다.</p>
              </div>
              <div className="group bg-surface-container-lowest p-10 rounded-3xl hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-primary/20 shadow-sm hover:shadow-xl">
                <div className="mb-6 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">group_remove</span>
                </div>
                <h3 className="text-xl font-extrabold mb-4 font-headline">내부자 위협 방지</h3>
                <p className="text-on-surface-variant font-medium leading-relaxed">퇴사 예정자나 이상 징후가 포착된 사용자의 대량 데이터 반출 시도를 머신러닝으로 분석하여 사전 예방합니다.</p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </div>
  );
}
