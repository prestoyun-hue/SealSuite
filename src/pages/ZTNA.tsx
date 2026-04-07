import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';

export default function ZTNA() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface text-on-surface antialiased font-sans selection:bg-primary-fixed selection:text-on-primary-fixed">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-outline-variant/10">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <div className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 flex items-center gap-2">
            <Link to="/" className="hover:opacity-80 transition-opacity"><img src="https://www.sealsuite.com/optimized/640-sealsuite-logo-w-name.d7ad34d0.png" alt="SealSuite" className="h-8" referrerPolicy="no-referrer" /></Link>
            <span className="text-slate-400 text-lg font-medium">&gt;</span>
            <span>ZTNA</span>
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
      <header className="relative min-h-[700px] flex items-center overflow-hidden bg-surface px-8 py-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center w-full">
          <div className="z-10 lg:col-span-7 space-y-8">
            <span className="inline-block bg-surface-container-high text-primary px-4 py-1.5 rounded-full text-sm font-bold tracking-wider label-md">NEXT-GEN NETWORK ACCESS</span>
            <h1 className="text-5xl lg:text-6xl font-black tracking-tight text-on-surface leading-[1.2]">
              기존 VPN을 대체하는 <br/>
              <span className="text-primary">차세대 제로 트러스트(ZTNA)</span>
            </h1>
            <p className="text-xl text-on-surface-variant font-medium leading-relaxed max-w-xl">
              기기 보안 상태에 따른 앱 수준의 세밀한 접근 통제. <br/>
              네트워크 경계가 없는 현대적 보안 환경을 구축합니다.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button className="bg-primary hover:bg-primary-container text-on-primary px-8 py-4 rounded-xl font-bold text-lg transition-all active:scale-95 shadow-lg shadow-primary/20">제안서 다운로드</button>
              <button onClick={() => setIsContactModalOpen(true)} className="bg-surface-container-highest text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-surface-container-high transition-all active:scale-95">상담 신청하기</button>
            </div>
          </div>
          <div className="relative lg:col-span-5 flex items-center justify-center">
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl"></div>
            <img className="relative z-10 w-full h-auto object-contain" alt="ZTNA Security Visualization" src="https://www.sealsuite.com/optimized/home-product-summary-3.1765c5e6.png" />
          </div>
        </div>
      </header>

      {/* Section 1: Intelligent SD-WAN */}
      <section className="py-32 bg-surface-container-low px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-24 items-center">
            <div className="order-2 md:order-1 relative">
              {/* Visualization of Global SD-WAN PoP nodes */}
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-xl border border-outline-variant/15">
                <div className="flex justify-between items-center mb-10">
                  <h4 className="font-extrabold text-lg">글로벌 지능형 경로 최적화</h4>
                  <span className="text-xs text-primary font-bold flex items-center gap-1">
                    <span className="w-2 h-2 bg-primary rounded-full animate-ping"></span> Live PoP Nodes
                  </span>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center gap-4 bg-surface px-4 py-3 rounded-lg border-l-4 border-primary">
                    <span className="material-symbols-outlined text-primary">cloud_done</span>
                    <div className="flex-1">
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>Workday / SaaS</span>
                        <span className="text-primary">우선순위 1순위</span>
                      </div>
                      <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                        <div className="bg-primary w-[92%] h-full"></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-surface px-4 py-3 rounded-lg opacity-60">
                    <span className="material-symbols-outlined text-outline">web</span>
                    <div className="flex-1">
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>Social Media</span>
                        <span>일반 트래픽</span>
                      </div>
                      <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                        <div className="bg-outline w-[30%] h-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <img className="rounded-lg w-full h-40 object-cover" alt="clean minimal chart visualization showing global data transmission nodes connected by glowing lines" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBriNMe2RwsyoSfYHC0d7yHeOmXiwqqfmbE0zFsAlz8dNeenoVbf568fKfuc_QCFr6qRqNDfYI6WIEHlJv-tt-Tl6jOaVFK_T-MFuZL0KPEeEuCyAoVOlx-ux5fn3MOPdEmQYTGeLTvn00RpU8etR06XW2COO9z2KfL6Y8NVX9LVf2U8zLR0p-Tee1QmAfQHpEf0_EVrmxI3nJ8SZKPOtJgvli5ZkM_M-jMyTy6Chti_H2qHMckfWNlznQghTFKTd9OBl7Ky_INtTM" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 space-y-8">
              <span className="text-primary font-bold label-md tracking-widest uppercase">Intelligent SD-WAN</span>
              <h2 className="text-4xl font-black tracking-tight text-on-surface leading-tight">
                전용선(MPLS) 없이도 빠르고 <br/>
                저렴한 글로벌 연결
              </h2>
              <p className="text-on-surface-variant text-lg font-medium leading-relaxed">
                전 세계 주요 거점의 PoP 노드를 통해 가장 빠른 경로를 자동으로 확보합니다. 핵심 업무용 SaaS 및 사내 앱 트래픽에 우선순위를 부여하여 사용자 경험을 극대화합니다.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span className="font-bold">기존 MPLS 대비 최대 60% 비용 절감</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span className="font-bold">동적 PoP 전환으로 무중단 서비스 제공</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: NAC */}
      <section className="py-32 bg-surface px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-24 items-center">
            <div className="space-y-8">
              <span className="text-primary font-bold label-md tracking-widest uppercase">Network Access Control</span>
              <h2 className="text-4xl font-black tracking-tight text-on-surface leading-tight">
                내부 네트워크의 <br/>
                안전한 격리
              </h2>
              <p className="text-on-surface-variant text-lg font-medium leading-relaxed">
                직원, 방문객, 그리고 취약한 IoT 기기까지. <br/>
                접속자의 신원과 기기 상태에 따라 자동으로 VLAN을 분리하고 맞춤형 보안 정책을 즉시 적용합니다.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="bg-surface-container p-4 rounded-xl text-center space-y-2">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto security-pulse">
                    <span className="material-symbols-outlined text-primary text-xl">badge</span>
                  </div>
                  <span className="text-xs font-bold block">정규 직원</span>
                </div>
                <div className="bg-surface-container p-4 rounded-xl text-center space-y-2">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto security-pulse">
                    <span className="material-symbols-outlined text-primary text-xl">group</span>
                  </div>
                  <span className="text-xs font-bold block">외부 방문객</span>
                </div>
                <div className="bg-surface-container p-4 rounded-xl text-center space-y-2">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto security-pulse">
                    <span className="material-symbols-outlined text-primary text-xl">sensors</span>
                  </div>
                  <span className="text-xs font-bold block">IoT 기기</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img className="rounded-2xl shadow-2xl object-cover h-[500px] w-full" alt="close up of networking server hardware in a data center with futuristic light overlays and glowing data lines" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2tGb9xu3LpS-qQVDxX-WrUEJ-xoc5YlPTqEwy6N-sXJrjQ_Xm4AjnSSaWH2xAumXJs8ZRZt_nrPFSgXOAJLzMh6LTvcFOY0eeR3YCW76iBbDJCkOxGDi0QjDE06YalOFVAzCyg0S4lAGFP9u_vciD5nGRMRrqZRQFn4uLLuOs7Yn9up7YOz0Md2xSVRkj7kdOfMH5cso4iu3hCZ8oMGF3ll-HcbRqEXQWgwhAA2O37DtR3GxfOJ1or01uYxUBNALO9URbxCEwLEQ" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-2xl pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Use Cases (Bento Grid) */}
      <section className="py-32 bg-surface-container-low px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-black tracking-tight">주요 활용 사례</h2>
            <p className="text-on-surface-variant text-lg font-medium">SealSuite ZTNA &amp; SD-WAN이 해결하는 현실적인 과제들</p>
          </div>
          <div className="grid md:grid-cols-12 gap-6 auto-rows-[280px]">
            {/* Case 1 */}
            <div className="md:col-span-8 bg-surface-container-lowest rounded-2xl p-10 flex flex-col justify-between hover:shadow-xl transition-all group overflow-hidden relative">
              <div className="relative z-10">
                <div className="bg-primary/5 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl">vpn_lock</span>
                </div>
                <h3 className="text-2xl font-black mb-4">레거시 VPN 대체</h3>
                <p className="text-on-surface-variant font-medium leading-relaxed max-w-md">
                  속도 저하와 복잡한 인증 절차의 VPN은 이제 안녕. <br/>
                  앱 단위의 마이크로 세그멘테이션으로 보안은 강화하고 속도는 비약적으로 향상시킵니다.
                </p>
              </div>
              <div className="absolute right-0 bottom-0 w-1/2 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[200px]">safety_check</span>
              </div>
            </div>
            {/* Case 2 */}
            <div className="md:col-span-4 bg-primary text-on-primary rounded-2xl p-10 flex flex-col justify-between group">
              <div>
                <div className="bg-white/10 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-white text-3xl">public</span>
                </div>
                <h3 className="text-2xl font-black mb-4">글로벌 지사 <br/>연결 최적화</h3>
                <p className="text-on-primary/80 font-medium leading-relaxed">
                  복잡한 설정 없이 클릭 몇 번으로 전 세계 지사를 하나의 안전한 전용망처럼 연결하세요.
                </p>
              </div>
            </div>
            {/* Case 3 */}
            <div className="md:col-span-4 bg-surface-container-highest rounded-2xl p-10 flex flex-col justify-center items-center text-center">
              <div className="bg-surface-container-low w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-on-surface text-3xl">person_add</span>
              </div>
              <h3 className="text-xl font-black mb-2">방문객 네트워크 보안</h3>
              <p className="text-on-surface-variant font-medium text-sm">
                내부 서버에는 접근 불가. <br/>인터넷만 허용하는 자동 격리 정책 적용.
              </p>
            </div>
            {/* Case 4 */}
            <div className="md:col-span-8 bg-surface-container-lowest rounded-2xl p-10 flex items-center gap-10 overflow-hidden">
              <div className="flex-1">
                <h3 className="text-2xl font-black mb-4">클라우드 네이티브 아키텍처</h3>
                <p className="text-on-surface-variant font-medium leading-relaxed">
                  AWS, Azure, Google Cloud 어디든 유연하게 통합됩니다. 하이브리드 클라우드 환경을 위한 가장 완벽한 보안 파트너.
                </p>
              </div>
              <div className="flex-1 hidden md:block">
                <img className="rounded-xl w-full h-40 object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500" alt="abstract glowing blue sphere with connecting dots and lines representing high tech digital infrastructure" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWymWfX_WvcqlenCA9iWMpGAwhSrsKlsoEDqNKQzI2f8WDw9CgGwPo8rgerYD7pSb2DXVg3DAF1rLkDWnUktyhJQEtioaK0LWhWNmzTmk9d6aNeKvrIBxELAm3vW2GpqwL9LOOFHjbzQQfoLtBfi83hE9aMg6nuzsmF55-Lb8wOTCGwGaxksat5i9K5g16dApzhaWuHF3ZkuUBiiAdj0di5VNCK8DjlIztkpqnduaJDLc9qh4K43UQOHd0kPDOgD_T8mUPRckaUR0" referrerPolicy="no-referrer" />
              </div>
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
