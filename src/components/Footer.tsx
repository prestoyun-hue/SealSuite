import { MapPin, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          {/* Left side: Company Name & Intro */}
          <div className="flex flex-col gap-4 max-w-sm">
            <div className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
              TREST
            </div>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 leading-relaxed break-keep">
              TЯEST는 단순한 보안 서비스를 넘어, 기술과 신뢰가 만나는 지점에서의 '안심(Rest)'을 제공합니다.
            </p>
          </div>

          {/* Right side: Contact Info */}
          <div className="flex flex-col gap-4 text-slate-600 dark:text-slate-400">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-2">Contact us</h3>
            
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-slate-500" />
              <span className="text-sm font-medium leading-relaxed">
                서울 송파구 송파대로 167, A동 504호
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 flex-shrink-0 text-slate-500" />
              <span className="text-sm font-medium">
                trest@trestu.com
              </span>
            </div>
            
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 mt-0.5 flex-shrink-0 text-slate-500" />
              <span className="text-sm font-medium leading-relaxed">
                기술지원: 평일 09:00 - 18:00<br />
                <span className="text-xs text-slate-500">(점심시간 12:00 - 13:00 | 주말/공휴일 휴무)</span>
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 w-full text-center md:text-left">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
            @2026 TREST. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
