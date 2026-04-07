import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';

export default function Dynamic() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface text-on-surface antialiased font-sans selection:bg-primary-fixed selection:text-on-primary-fixed overflow-x-hidden">
      <nav className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-outline-variant/10">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <div className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 flex items-center gap-2">
            <Link to="/" className="hover:opacity-80 transition-opacity"><img src="https://www.sealsuite.com/optimized/640-sealsuite-logo-w-name.d7ad34d0.png" alt="SealSuite" className="h-8" referrerPolicy="no-referrer" /></Link>
            <span className="text-slate-400 text-lg font-medium">&gt;</span>
            <span>AI Dynamic Control</span>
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
            <div className="z-10 lg:col-span-7 space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Next-Gen Module: Dynamic Control
              </div>
              <h1 className="text-5xl lg:text-6xl font-black tracking-tight text-on-surface leading-[1.2] break-keep">
                실시간 보안을 지휘하는 <br/>
                <span className="text-primary">AI 두뇌,</span> 동적 제어
              </h1>
              <p className="text-xl text-on-surface-variant font-medium leading-relaxed max-w-xl break-keep">
                신원, 기기, 네트워크, 데이터를 실시간으로 연결하여 <br/> 위협 감지 시 60초 이내에 자동화된 대응 조치를 실행합니다.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button className="bg-primary hover:bg-primary-container text-on-primary px-8 py-4 rounded-xl font-bold text-lg transition-all active:scale-95 shadow-lg shadow-primary/20">제안서 다운로드</button>
                <button onClick={() => setIsContactModalOpen(true)} className="bg-surface-container-highest text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-surface-container-high transition-all active:scale-95">상담 신청하기</button>
              </div>
            </div>
            <div className="relative lg:col-span-5 flex items-center justify-center">
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl"></div>
              <img className="relative z-10 w-full h-auto object-contain" alt="AI Dynamic Control Visualization" src="https://www.sealsuite.com/optimized/home-product-summary-4.36c17b99.png" />
            </div>
          </div>
        </section>

        <section className="py-32 px-8 md:px-16 bg-surface">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="order-2 lg:order-1">
                <div className="relative bg-surface-container-lowest p-8 rounded-[2rem] shadow-[0_20px_40px_rgba(21,28,38,0.03)] border border-white/50">
                  <div className="flex justify-between items-center mb-12">
                    <span className="text-2xl font-bold text-on-surface">Response Timeline</span>
                    <span className="bg-primary/10 text-primary px-4 py-1 rounded-full text-sm font-bold">&lt; 60 Seconds</span>
                  </div>
                  <div className="space-y-12 relative">
                    <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary-container to-surface-container-high"></div>
                    <div className="flex gap-8 relative z-10">
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold shrink-0">0s</div>
                      <div>
                        <h4 className="text-lg font-bold text-on-surface">위협 탐지 (Detection)</h4>
                        <p className="text-on-surface-variant text-sm">비정상 로그인 시도 및 미승인 기기 접근 감지</p>
                      </div>
                    </div>
                    <div className="flex gap-8 relative z-10">
                      <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-white font-bold shrink-0">15s</div>
                      <div>
                        <h4 className="text-lg font-bold text-on-surface">AI 분석 (Analysis)</h4>
                        <p className="text-on-surface-variant text-sm">위험 수준 자동 평가 및 대응 정책 매칭</p>
                      </div>
                    </div>
                    <div className="flex gap-8 relative z-10">
                      <div className="w-12 h-12 rounded-full bg-on-primary-fixed-variant flex items-center justify-center text-white font-bold shrink-0">45s</div>
                      <div>
                        <h4 className="text-lg font-bold text-on-surface">자동 대응 (Response)</h4>
                        <p className="text-on-surface-variant text-sm">VPN 차단, 세션 종료, 기기 권한 즉시 강등</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-4xl md:text-5xl font-black text-on-surface mb-8 tracking-tight break-keep">
                  60초 이내의 <br/><span className="text-primary">자동화된 위협 대응</span>
                </h2>
                <p className="text-lg text-on-surface-variant leading-relaxed mb-8 break-keep">
                  관리자의 수동 개입을 기다리지 않습니다. 비정상적인 로그인 시도나 데이터 유출 징후 포착 시, 즉각적으로 VPN 연결을 차단하거나 기기 권한을 강등합니다.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span className="font-medium text-on-surface">24/7 무중단 AI 모니터링</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span className="font-medium text-on-surface">사전에 정의된 보안 워크플로우 자동 실행</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span className="font-medium text-on-surface">위협 인텔리전스 DB 실시간 연동</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-32 px-8 md:px-16 bg-surface-container-low">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-5">
                <h2 className="text-4xl md:text-5xl font-black text-on-surface mb-8 tracking-tight break-keep">
                  리스크 기반의 <br/><span className="text-primary">적응형 접근 제어</span>
                </h2>
                <p className="text-lg text-on-surface-variant leading-relaxed mb-8 break-keep">
                  사용자의 현재 위치, 기기 보안 패치 상태, 시간대 등 수백 가지 변수를 실시간으로 평가하여 접근 권한을 동적으로 조정합니다. 신뢰 점수가 낮아지면 추가적인 MFA를 요구하거나 접근을 제한합니다.
                </p>
                <div className="p-6 bg-surface-container-lowest rounded-2xl border border-primary/10">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="material-symbols-outlined text-primary p-3 bg-primary/10 rounded-xl">verified_user</span>
                    <span className="font-bold text-on-surface">신뢰 점수(Trust Score) 메커니즘</span>
                  </div>
                  <p className="text-sm text-on-surface-variant break-keep">정적인 규칙이 아닌, 실시간 상황에 맞춘 유동적인 권한 부여로 보안 공백을 최소화합니다.</p>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="glass-panel p-8 rounded-[2rem] border border-white shadow-2xl relative">
                  <div className="flex flex-col gap-6">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-on-surface">User: jason_dev@corp.com</h4>
                      <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Live Monitoring</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white/50 rounded-xl">
                        <p className="text-xs text-on-surface-variant mb-1">Current Score</p>
                        <p className="text-3xl font-black text-primary">94 <span className="text-xs font-medium text-on-surface-variant">/ 100</span></p>
                      </div>
                      <div className="p-4 bg-white/50 rounded-xl">
                        <p className="text-xs text-on-surface-variant mb-1">Risk Factor</p>
                        <p className="text-sm font-bold text-on-surface">None Detected</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="h-32 w-full bg-gradient-to-r from-primary/5 via-primary/20 to-primary/5 rounded-xl flex items-end px-4 gap-2 pb-2 overflow-hidden">
                        <div className="w-full bg-primary/40 h-1/2 rounded-t-sm"></div>
                        <div className="w-full bg-primary/50 h-2/3 rounded-t-sm"></div>
                        <div className="w-full bg-primary/30 h-1/3 rounded-t-sm"></div>
                        <div className="w-full bg-primary/60 h-3/4 rounded-t-sm"></div>
                        <div className="w-full bg-error h-[90%] rounded-t-sm"></div>
                        <div className="w-full bg-error/50 h-1/4 rounded-t-sm"></div>
                        <div className="w-full bg-primary/20 h-1/6 rounded-t-sm"></div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-error/10 text-error rounded-lg">
                        <span className="material-symbols-outlined text-sm">report</span>
                        <span className="text-xs font-bold">Alert: Unrecognized OS version detected. Step-up MFA Required.</span>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-[40px] z-0"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-32 px-8 md:px-16 bg-surface overflow-hidden">
          <div className="container mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-on-surface mb-6 tracking-tight break-keep">
                모든 보안 모듈의 <span className="text-primary">통합 오케스트레이션</span>
              </h2>
              <p className="text-lg text-on-surface-variant break-keep">
                IAM, 엔드포인트, DLP, ZTNA가 따로 놀지 않습니다. <br/>동적 제어 엔진이 이 모든 데이터를 통합 분석하여 사각지대 없는 전방위 보안 체계를 구축합니다.
              </p>
            </div>
            <div className="relative flex justify-center py-20">
              <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="group p-8 rounded-3xl bg-surface-container-lowest shadow-lg text-center transition-all hover:-translate-y-2 border border-outline-variant/10">
                  <span className="material-symbols-outlined text-4xl text-primary mb-4 block">person_search</span>
                  <h4 className="font-bold mb-2">IAM</h4>
                  <p className="text-xs text-on-surface-variant">신원 관리</p>
                </div>
                <div className="group p-8 rounded-3xl bg-surface-container-lowest shadow-lg text-center transition-all hover:-translate-y-2 border border-outline-variant/10">
                  <span className="material-symbols-outlined text-4xl text-primary mb-4 block">laptop_mac</span>
                  <h4 className="font-bold mb-2">Endpoint</h4>
                  <p className="text-xs text-on-surface-variant">기기 보안</p>
                </div>
                <div className="group p-8 rounded-3xl bg-surface-container-lowest shadow-lg text-center transition-all hover:-translate-y-2 border border-outline-variant/10">
                  <span className="material-symbols-outlined text-4xl text-primary mb-4 block">policy</span>
                  <h4 className="font-bold mb-2">DLP</h4>
                  <p className="text-xs text-on-surface-variant">데이터 유출 방지</p>
                </div>
                <div className="group p-8 rounded-3xl bg-surface-container-lowest shadow-lg text-center transition-all hover:-translate-y-2 border border-outline-variant/10">
                  <span className="material-symbols-outlined text-4xl text-primary mb-4 block">hub</span>
                  <h4 className="font-bold mb-2">ZTNA</h4>
                  <p className="text-xs text-on-surface-variant">제로 트러스트 액세스</p>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary text-white rounded-full flex flex-col items-center justify-center shadow-2xl z-20 border-8 border-surface-container-lowest outline outline-4 outline-primary/20">
                <span className="material-symbols-outlined text-4xl mb-1 animate-pulse">psychology</span>
                <span className="text-xs font-bold text-center px-4 leading-tight uppercase tracking-tighter">Dynamic Policy Engine</span>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                <div className="w-[80%] h-px bg-primary"></div>
                <div className="h-[80%] w-px bg-primary"></div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-32 px-8 md:px-16 bg-surface-container-low">
          <div className="container mx-auto">
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-on-surface mb-2 tracking-tight">실시간 대응 시나리오</h2>
              <p className="text-on-surface-variant font-medium">다양한 환경에서 즉각적으로 작동하는 보안 지능을 확인하세요.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-shadow flex flex-col group border border-outline-variant/5">
                <div className="w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">person_remove</span>
                </div>
                <h3 className="text-xl font-bold text-on-surface mb-4">퇴사자 계정 즉시 회수</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6 break-keep">
                  인사 관리 시스템(HR)과 연동하여 퇴사 처리 즉시 전사적 접근 권한 및 기기 접근권을 원천 차단합니다.
                </p>
                <div className="mt-auto pt-4 border-t border-surface-container">
                  <span className="text-xs font-bold text-primary tracking-widest uppercase">HR Integration Case</span>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-shadow flex flex-col group border border-outline-variant/5">
                <div className="w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">block</span>
                </div>
                <h3 className="text-xl font-bold text-on-surface mb-4">미인증 기기 접근 차단</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6 break-keep">
                  최신 보안 패치가 적용되지 않았거나 루팅된 기기가 사내망 접속을 시도할 경우, 즉각적으로 접속을 거부하고 업그레이드를 안내합니다.
                </p>
                <div className="mt-auto pt-4 border-t border-surface-container">
                  <span className="text-xs font-bold text-primary tracking-widest uppercase">Endpoint Compliance</span>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-shadow flex flex-col group border border-outline-variant/5">
                <div className="w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">data_loss_prevention</span>
                </div>
                <h3 className="text-xl font-bold text-on-surface mb-4">비정상 데이터 반출 차단</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6 break-keep">
                  사용자의 업무 패턴에서 벗어난 대량 파일 전송이나 민감 정보 이동 감지 시, 해당 세션을 즉시 정지시키고 관리자 알람을 발송합니다.
                </p>
                <div className="mt-auto pt-4 border-t border-surface-container">
                  <span className="text-xs font-bold text-primary tracking-widest uppercase">DLP Active Response</span>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </div>
  );
}
