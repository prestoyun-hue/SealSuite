import React, { useState } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      company: formData.get('company'),
      employees: formData.get('employees'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('https://script.google.com/macros/s/AKfycbyctbPhlLmCfdKVBSk4-bytsoeZWLsIqS8HVFR7FNexBSxVX1BZBEFWgxKdbJUUziZXqg/exec', {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert('신청이 완료되었습니다. 담당자가 확인 후 연락드리겠습니다.');
        onClose();
      } else {
        alert('오류가 발생했습니다. 다시 시도해주세요.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-surface w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-4 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-lowest">
          <h2 className="text-xl font-extrabold text-on-surface">문의 / 상담 신청</h2>
          <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface transition-colors" disabled={isSubmitting}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="p-6 overflow-y-auto max-h-[70vh]">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-bold text-on-surface mb-1">이름 / 직급</label>
              <input type="text" name="name" required className="w-full px-4 py-2 rounded-lg border border-outline-variant/30 bg-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="홍길동 대리" disabled={isSubmitting} />
            </div>
            <div>
              <label className="block text-sm font-bold text-on-surface mb-1">회사명</label>
              <input type="text" name="company" required className="w-full px-4 py-2 rounded-lg border border-outline-variant/30 bg-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="주식회사 트레스트" disabled={isSubmitting} />
            </div>
            <div>
              <label className="block text-sm font-bold text-on-surface mb-1">직원수</label>
              <select name="employees" required defaultValue="" className="w-full px-4 py-2 rounded-lg border border-outline-variant/30 bg-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface" disabled={isSubmitting}>
                <option value="" disabled>직원수를 선택해주세요</option>
                <option value="1-50">1 - 50명</option>
                <option value="51-200">51 - 200명</option>
                <option value="201-500">201 - 500명</option>
                <option value="501-1000">501 - 1,000명</option>
                <option value="1000+">1,000명 이상</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-on-surface mb-1">이메일</label>
              <input type="email" name="email" required className="w-full px-4 py-2 rounded-lg border border-outline-variant/30 bg-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="example@company.com" disabled={isSubmitting} />
            </div>
            <div>
              <label className="block text-sm font-bold text-on-surface mb-1">연락처</label>
              <input type="tel" name="phone" required className="w-full px-4 py-2 rounded-lg border border-outline-variant/30 bg-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" placeholder="010-0000-0000" disabled={isSubmitting} />
            </div>
            <div>
              <label className="block text-sm font-bold text-on-surface mb-1">문의 내용</label>
              <textarea name="message" required rows={4} className="w-full px-4 py-2 rounded-lg border border-outline-variant/30 bg-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none" placeholder="도입 문의, 견적 요청 등 상세 내용을 적어주세요." disabled={isSubmitting}></textarea>
            </div>
            <div className="pt-4">
              <button type="submit" disabled={isSubmitting} className="w-full py-3 bg-primary text-on-primary font-extrabold rounded-xl hover:bg-primary/90 transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2">
                {isSubmitting ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span>
                    제출 중...
                  </>
                ) : (
                  '신청서 제출하기'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
