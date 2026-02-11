
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Sau 5 giây ẩn thông báo
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-900/10 grid lg:grid-cols-2">
          <div className="p-8 md:p-16 space-y-12">
            <div>
              <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Kết nối với Tâm Đức</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-6">Liên Hệ Để Được Tư Vấn Miễn Phí</h3>
              <p className="text-gray-600">Đội ngũ của chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7. Đừng ngần ngại liên hệ!</p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Địa chỉ trụ sở:</h4>
                  <p className="text-gray-600">27 Trần Duy Hưng, Trung Hòa, Cầu Giấy, Hà Nội, Việt Nam</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Hotline tư vấn:</h4>
                  <p className="text-blue-600 font-extrabold text-2xl tracking-tighter">0569.555.155</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-600 p-8 md:p-16 text-white relative">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="w-20 h-20 bg-white text-blue-600 rounded-full flex items-center justify-center mb-6 shadow-2xl">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="text-2xl font-bold mb-4">Gửi yêu cầu thành công!</h4>
                <p className="text-blue-100">Cảm ơn bạn đã tin tưởng Tâm Đức. Chúng tôi sẽ liên hệ lại với bạn trong vòng 15 phút.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-blue-200 underline text-sm">Gửi yêu cầu khác</button>
              </div>
            ) : (
              <>
                <h4 className="text-2xl font-bold mb-8">Gửi thông tin cho chúng tôi</h4>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-blue-100">Họ và tên</label>
                      <input required type="text" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-blue-300 outline-none focus:ring-2 focus:ring-blue-400 transition-all" placeholder="Nguyễn Văn A" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2 text-blue-100">Số điện thoại</label>
                      <input required type="tel" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-blue-300 outline-none focus:ring-2 focus:ring-blue-400 transition-all" placeholder="0xxx-xxx-xxx" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-blue-100">Dịch vụ quan tâm</label>
                    <select className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-blue-400 transition-all appearance-none">
                      <option className="text-gray-900">Cung ứng lao động</option>
                      <option className="text-gray-900">Thuê lại nhân sự</option>
                      <option className="text-gray-900">Bốc xếp/Gia công</option>
                      <option className="text-gray-900">Tư vấn khác</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-blue-100">Nội dung yêu cầu</label>
                    <textarea rows={4} className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-blue-300 outline-none focus:ring-2 focus:ring-blue-400 transition-all" placeholder="Hãy cho chúng tôi biết nhu cầu của bạn..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-white text-blue-600 font-extrabold py-4 rounded-xl shadow-xl hover:bg-blue-50 transition-colors active:scale-95 transform">
                    GỬI YÊU CẦU NGAY
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
