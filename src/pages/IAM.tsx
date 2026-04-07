import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import ContactModal from '../components/ContactModal';

export default function IAM() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <div className="bg-surface font-body text-on-background antialiased overflow-x-hidden min-h-screen flex flex-col">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-outline-variant/10">
        <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <div className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 flex items-center gap-2">
            <Link to="/" className="hover:opacity-80 transition-opacity"><img src="https://www.sealsuite.com/optimized/640-sealsuite-logo-w-name.d7ad34d0.png" alt="SealSuite" className="h-8" referrerPolicy="no-referrer" /></Link>
            <span className="text-slate-400 text-lg font-medium">&gt;</span>
            <span>IAM</span>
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

      <main className="pt-16 flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-surface py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="z-10 lg:col-span-7">
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-primary uppercase bg-primary/10 rounded-full">IDENTITY &amp; ACCESS MANAGEMENT</span>
              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-on-surface mb-8 leading-[1.1]">
                인사 관리부터 앱 접속까지, <br/><span className="text-gradient">스마트한 IAM 솔루션</span>
              </h1>
              <p className="text-xl text-on-surface-variant mb-12 max-w-xl leading-relaxed">
                직원의 입사부터 퇴사까지, 씰스위트 하나로 모든 계정 생애 주기를 자동화하고 안전하게 제어하세요.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-primary text-on-primary rounded-xl font-bold text-lg shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all duration-300">
                  제안서 다운로드
                </button>
                <button onClick={() => setIsContactModalOpen(true)} className="px-8 py-4 bg-surface-container-highest text-primary rounded-xl font-bold text-lg hover:bg-surface-container-high transition-all duration-300">
                  상담 신청하기
                </button>
              </div>
            </div>
            <div className="relative group lg:col-span-5">
              <div className="absolute -inset-4 bg-primary/5 blur-3xl rounded-full group-hover:bg-primary/10 transition-all duration-700"></div>
              <img alt="IAM Security Visualization" className="relative w-full h-auto object-contain" src="https://www.sealsuite.com/optimized/home-product-summary-1.0298ad2a.png"/>
            </div>
          </div>
        </section>

        {/* Key Features Section (Bento Grid) */}
        <section className="py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface mb-4">빈틈없는 보안의 시작, 씰스위트 IAM</h2>
              <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Feature 1 */}
              <div className="md:col-span-7 bg-surface-container-lowest p-10 rounded-3xl hover:translate-y-[-4px] transition-all duration-300 border border-transparent hover:border-primary/10">
                <div className="w-14 h-14 bg-surface-container-high rounded-full flex items-center justify-center mb-8 security-pulse">
                  <span className="material-symbols-outlined text-primary text-3xl">sync_alt</span>
                </div>
                <h3 className="text-2xl font-bold text-on-surface mb-4 tracking-tight">인사 시스템(HR) 연동 자동화</h3>
                <p className="text-on-surface-variant text-lg leading-relaxed font-normal">
                  Workday, 인사 시스템 등과 실시간 동기화되어 직원의 입사 시 계정 생성부터 권한 부여, 퇴사 시 즉각적인 회수까지 모든 과정을 완벽히 자동화합니다.
                </p>
              </div>
              {/* Feature 2 */}
              <div className="md:col-span-5 bg-surface-container-lowest p-10 rounded-3xl hover:translate-y-[-4px] transition-all duration-300 border border-transparent hover:border-primary/10">
                <div className="w-14 h-14 bg-surface-container-high rounded-full flex items-center justify-center mb-8">
                  <span className="material-symbols-outlined text-primary text-3xl">vpn_key</span>
                </div>
                <h3 className="text-2xl font-bold text-on-surface mb-4 tracking-tight">1,000+ 기업용 SaaS SSO</h3>
                <p className="text-on-surface-variant text-lg leading-relaxed font-normal">
                  단 한 번의 로그인으로 Slack, Salesforce, Google Workspace 등 모든 업무 앱에 안전하게 접속하세요.
                </p>
              </div>
              {/* Feature 3 */}
              <div className="md:col-span-5 bg-surface-container-lowest p-10 rounded-3xl hover:translate-y-[-4px] transition-all duration-300 border border-transparent hover:border-primary/10">
                <div className="w-14 h-14 bg-surface-container-high rounded-full flex items-center justify-center mb-8">
                  <span className="material-symbols-outlined text-primary text-3xl">admin_panel_settings</span>
                </div>
                <h3 className="text-2xl font-bold text-on-surface mb-4 tracking-tight">세분화된 접근 제어 (RBAC)</h3>
                <p className="text-on-surface-variant text-lg leading-relaxed font-normal">
                  부서, 역할, 직급에 따른 정교한 권한 관리를 통해 내부 데이터 보안을 강화하고 불필요한 노출을 방지합니다.
                </p>
              </div>
              {/* Feature 4 */}
              <div className="md:col-span-7 bg-surface-container-lowest p-10 rounded-3xl hover:translate-y-[-4px] transition-all duration-300 border border-transparent hover:border-primary/10">
                <div className="w-14 h-14 bg-surface-container-high rounded-full flex items-center justify-center mb-8 security-pulse">
                  <span className="material-symbols-outlined text-primary text-3xl">fingerprint</span>
                </div>
                <h3 className="text-2xl font-bold text-on-surface mb-4 tracking-tight">강력한 다중 인증 (MFA)</h3>
                <p className="text-on-surface-variant text-lg leading-relaxed font-normal">
                  생체 인증, OTP, 모바일 푸시 등 최신 인증 기술을 통해 피싱 및 계정 탈취 위협으로부터 비즈니스를 보호합니다. 단순한 비밀번호 그 이상의 보안을 경험하세요.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Integration Section */}
        <section className="py-24 bg-surface overflow-hidden">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16">
              <p className="text-primary font-bold tracking-[0.2em] text-sm uppercase mb-4">INTEGRATIONS</p>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-on-surface">기존에 사용하던 모든 앱과 완벽하게 조화됩니다</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
              <div className="flex flex-col items-center p-6 bg-white rounded-2xl grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 shadow-sm">
                <img alt="Slack" className="w-12 h-12 mb-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmKqzPImIlphUwmUeroRjyJCH5PS0gzL_rMXjuf8S0prlx_ZO13qFjoIHjhWL49yxiFoqIrVVykSj4G458rqvzlWlul_zZ8g3b0YaXqbYOwI8D66a6AXVxaA9ZEYojOmwM-lSUPa6AS7n_y16o-KumSP2iDAaF-xtxS7YuhYH0eFsRofJ85Stbqh1iNVndG6nHWhS2FeZc-baJBZ3qtwNlRAUTuDPlMCpLlHKueJlO3W1kiD1wZvi0UPlqJYxzHCe870dRI1GFv_M"/>
                <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest">Slack</span>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-2xl grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 shadow-sm">
                <img alt="Google" className="w-12 h-12 mb-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdGegPNz7riDJNjgURuLkNdDx97AZ55UDAhuLo4lBkxsfeM5NTZS5RsQX6FL_uPL_MhJpmv_wTTOpOw5gw1Zs_-u8daGB-evAr3O3Jsg5__0GyI6O1vMFM4uJCidvqgSs64VdbKTcbHqhW5h_HurhAr4ay74EuqFBjkfML3JOYxwk7b7dwdxmkz4pRzn06L_Qrof5AH_k2Vqod0vxS3h6zB4qOxFa_C2lLhR3UWdOwbrpKVceXAnneSPcvap8LZCHQJ4-doB_aKMo"/>
                <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest text-center">Google Workspace</span>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-2xl grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 shadow-sm">
                <img alt="Jira" className="w-12 h-12 mb-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJ7tO6cOC7gjp5AzN1Px5d3s59h8ZeLqAEHY0eo6cZTaDRXcCYXuZHyaiLl3p427UgV9gKCJwd43L_KT6nJViTtS2PEzZMqmUy_ZbvL9vLQPJG9Q0ceru-pZzR3hrKIZSghGBsWr9zfJSeBI2eYyx8xC0ysTBJsBFjxCEytJF4iqu-imGPmAMp5eHId3g5K5VgEbr2juEst2ODAetPgQh1ywKTo3eCze8eWmmEDfC-s9Frxx_EzRIFrPvDlEZdxb6uN2nrMEJXwYU"/>
                <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest">Jira</span>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-2xl grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 shadow-sm">
                <img alt="Salesforce" className="w-12 h-12 mb-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMbLCY52HVYsVpi2r5Kk_hsPjuFjGW8YQYeizKtqMdc6G2V-euPKxVACVJUlmrSYVyPnocDE3OPpw116IY9ZzwUZjX4FnE72MXB7MkC6G0L8X83XDIJs7QCtgiGnKak94eRs10LPYgdgDWJMybkQbTG5kRY-AoFjzLdW7WVElAL8bvTpOgPzYZvNu1Se5Xn7Fat5T_WNvNpL8olzkLETTidEjZptrjCmD870WrX-3h3pk9l4ecleZ4eXm0IeQl_Ff2GQyrfLUP5Ws"/>
                <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest">Salesforce</span>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-2xl grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 shadow-sm">
                <img alt="Zoom" className="w-12 h-12 mb-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk5aJJ6amUXGh8o8I-a3hf_KObN27ePMdrMbmnXtkPwgWx6DH74ffbenzifZifKZ6UmUPD6rUVYHFLHuGp_Ps8KnyWVp5EScGAXekfucPliMrHx6P2ltHj-o3LY3N-rojvWBgtO7Z4hyQWOA14LOY3QiyQRS4H0mn8Pe_oC0SzoO2Qyun3gxvzeDP8_lelLnJrAvsLS3As52kk1OUIbuOuuKsi1HlIwSNVAI_uHIZny25X3WRukox3e1D2hRNXaU1329YaiR_Pmys"/>
                <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest">Zoom</span>
              </div>
              <div className="flex flex-col items-center p-6 bg-white rounded-2xl grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 shadow-sm">
                <img alt="Microsoft 365" className="w-12 h-12 mb-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdu6Rtwhti0V9qCzf4wBmJOQY0HwbIcOt7IHAfSe-z9QMpmnwLATK-Jzrta4iPWD1wJoKbW0OBiKIoL8i_Xxs143hulq24xV8A-riK39u9US_dk6I2GQGcrba8AF7KcVvbbrumVRXkFk2_wQPJGnXs7rFE-f3fQuN5AGEECK-sFTezEbyTX4_3-afvi5gjNoqW8JPfYYJ2eO1ud1E-DYtoT1wwmV7exWpAyjv3v3PRqHW5QCVP7rzbq_WkKO0rQYvn7a5bOvWiGTQ"/>
                <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest text-center">Microsoft 365</span>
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
