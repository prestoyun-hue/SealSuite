import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';

export default function Endpoint() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface text-on-surface antialiased font-sans selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-outline-variant/10">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <div className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 flex items-center gap-2">
            <Link to="/" className="hover:opacity-80 transition-opacity"><img src="https://www.sealsuite.com/optimized/640-sealsuite-logo-w-name.d7ad34d0.png" alt="SealSuite" className="h-8" referrerPolicy="no-referrer" /></Link>
            <span className="text-slate-400 text-lg font-medium">&gt;</span>
            <span>Endpoint Management</span>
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

      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative min-h-[700px] flex items-center overflow-hidden px-8 py-16">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center w-full">
            <div className="z-10 lg:col-span-7">
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-primary bg-surface-container-high rounded-full uppercase">Endpoint Management</span>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-on-background leading-[1.2] tracking-tight mb-6 break-keep">
                모든 장치를 위한 철벽 보안,<br/>씰스위트 엔드포인트
              </h1>
              <p className="text-xl text-on-surface-variant mb-10 max-w-lg leading-relaxed">
                Windows부터 macOS, 모바일 기기까지 단 하나의 클라이언트로 통합 관리하세요. Zero Trust 철학이 담긴 완벽한 기기 통제.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-primary text-on-primary rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">제안서 다운로드</button>
                <button onClick={() => setIsContactModalOpen(true)} className="px-8 py-4 bg-surface-container-highest text-primary rounded-xl font-bold hover:bg-surface-container-high transition-colors">상담 신청하기</button>
              </div>
            </div>
            <div className="relative lg:col-span-5 flex items-center justify-center">
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
              <img alt="Endpoint Management Visualization" className="relative z-10 w-full h-auto object-contain" src="https://www.sealsuite.com/optimized/home-product-summary-2.9f1dfea8.png" />
            </div>
          </div>
        </section>

        {/* Feature: Multi-OS Support */}
        <section className="bg-surface-container-low py-24 px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">파편화된 기기를 하나의 대시보드에서</h2>
              <p className="text-on-surface-variant">OS에 구애받지 않는 완벽한 엔드포인트 가시성을 제공합니다.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              <div className="bg-surface-container-lowest p-8 rounded-2xl text-center group hover:bg-primary transition-all duration-300">
                <span className="material-symbols-outlined text-4xl mb-4 group-hover:text-on-primary">desktop_windows</span>
                <p className="font-bold group-hover:text-on-primary">Windows</p>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-2xl text-center group hover:bg-primary transition-all duration-300">
                <span className="material-symbols-outlined text-4xl mb-4 group-hover:text-on-primary">laptop_mac</span>
                <p className="font-bold group-hover:text-on-primary">macOS</p>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-2xl text-center group hover:bg-primary transition-all duration-300">
                <span className="material-symbols-outlined text-4xl mb-4 group-hover:text-on-primary">terminal</span>
                <p className="font-bold group-hover:text-on-primary">Linux</p>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-2xl text-center group hover:bg-primary transition-all duration-300">
                <span className="material-symbols-outlined text-4xl mb-4 group-hover:text-on-primary">phone_android</span>
                <p className="font-bold group-hover:text-on-primary">Android</p>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-2xl text-center group hover:bg-primary transition-all duration-300">
                <span className="material-symbols-outlined text-4xl mb-4 group-hover:text-on-primary">phone_iphone</span>
                <p className="font-bold group-hover:text-on-primary">iOS</p>
              </div>
            </div>
          </div>
        </section>

        {/* Feature: Patch & Asset Management */}
        <section className="py-24 px-8 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 order-2 lg:order-1">
              <div className="relative bg-surface-container p-8 rounded-3xl border border-outline-variant/30">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg">Asset Status</h3>
                  <span className="text-xs bg-green-500/10 text-green-600 px-3 py-1 rounded-full font-bold">Auto-Sync ON</span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-surface-container-lowest p-4 rounded-xl">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary">laptop</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold">HR-MacBook-021</p>
                      <p className="text-xs text-on-surface-variant">macOS Sonoma 14.2</p>
                    </div>
                    <span className="text-[10px] bg-primary text-on-primary px-2 py-1 rounded uppercase">Patched</span>
                  </div>
                  <div className="flex items-center gap-4 bg-surface-container-lowest p-4 rounded-xl opacity-75">
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-slate-500">desktop_windows</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold">ENG-WIN-105</p>
                      <p className="text-xs text-on-surface-variant">Update KB5032190 Pending...</p>
                    </div>
                    <span className="text-[10px] bg-surface-container-highest text-on-surface px-2 py-1 rounded uppercase">Updating</span>
                  </div>
                  <div className="flex items-center gap-4 bg-surface-container-lowest p-4 rounded-xl">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary">smartphone</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold">CEO-iPhone-15</p>
                      <p className="text-xs text-on-surface-variant">iOS 17.1.1</p>
                    </div>
                    <span className="text-[10px] bg-primary text-on-primary px-2 py-1 rounded uppercase">Secured</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h2 className="text-4xl font-bold mb-6 leading-tight break-keep">자동화된 하드웨어/소프트웨어 자산 관리 및 원격 패치 배포</h2>
              <p className="text-lg text-on-surface-variant mb-8 leading-relaxed">기업 내 모든 IT 자산을 실시간으로 추적하고, 취약점이 발견된 소프트웨어에 대해 원격으로 패치를 강제 배포하여 보안 구멍을 즉시 메웁니다.</p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 font-semibold">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  실시간 H/W &amp; S/W 인벤토리 수집
                </li>
                <li className="flex items-center gap-3 font-semibold">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  운영체제 및 써드파티 앱 자동 패치
                </li>
                <li className="flex items-center gap-3 font-semibold">
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                  미인증 소프트웨어 차단 및 삭제
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Feature: Anti-virus & Firewall */}
        {/* Security Intelligence */}
        <section className="py-24 px-8 bg-surface">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-sm">
                <h2 className="text-3xl font-bold mb-6">Security<br/>Intelligence</h2>
                <p className="text-on-surface-variant mb-8">데이터 기반의 실시간 위협 대응 체계를 갖추었습니다. 매일 수집되는 수십억 개의 위협 정보를 즉각 시스템에 반영합니다.</p>
              </div>
              <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
                <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-sm">
                  <span className="material-symbols-outlined text-primary text-3xl mb-4">hub</span>
                  <h3 className="text-xl font-bold mb-3">Endpoint Firewall</h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed">위치에 관계없이 모든 기기에 동일한 방화벽 정책을 적용합니다. 외부 네트워크에서의 안전한 통신을 보장합니다.</p>
                </div>
                <div className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-sm">
                  <span className="material-symbols-outlined text-primary text-3xl mb-4">android_fingerprint</span>
                  <h3 className="text-xl font-bold mb-3">Threat Intelligence</h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed">전 세계에서 발생하는 최신 위협 정보를 실시간으로 클라우드에서 업데이트하여 제로 데이 공격에 대응합니다.</p>
                </div>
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
