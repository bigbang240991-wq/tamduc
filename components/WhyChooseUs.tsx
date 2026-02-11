
import React from 'react';

const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-24 bg-blue-950 text-white relative overflow-hidden">
      {/* Abstract Background patterns */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-blue-800 rounded-full blur-[120px] opacity-20 -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-emerald-500 rounded-full blur-[100px] opacity-10 -ml-20 -mb-20"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">Tại sao nên chọn chúng tôi?</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
              Sứ Mệnh Từ Chữ "Tâm" <br />
              Khẳng Định Chữ "Tín"
            </h3>
            
            <div className="space-y-12 mt-12">
              <div className="relative pl-16">
                <span className="absolute left-0 top-0 w-12 h-12 bg-blue-500/20 text-blue-400 rounded-xl flex items-center justify-center font-bold text-2xl border border-blue-400/30">1</span>
                <h4 className="text-xl font-bold mb-3 text-white">Kinh Nghiệm & Uy Tín Vững Chắc</h4>
                <p className="text-blue-100/70 leading-relaxed">
                  Với bề dày 5 năm hoạt động tại Hà Nội, Tâm Đức tự hào là đối tác chiến lược cho các tập đoàn hàng đầu như Samsung, Vinhome, Sungroup, Grotek. Chúng tôi hiểu rõ nhu cầu khắt khe của các nhà máy và KCN, đảm bảo cung cấp giải pháp nhân sự ổn định.
                </p>
              </div>

              <div className="relative pl-16">
                <span className="absolute left-0 top-0 w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center font-bold text-2xl border border-emerald-400/30">2</span>
                <h4 className="text-xl font-bold mb-3 text-white">Mạng Lưới Phủ Sóng Toàn Quốc</h4>
                <p className="text-blue-100/70 leading-relaxed">
                  Tâm Đức sở hữu 9 chi nhánh trải dài từ Bắc vào Nam. Năng lực điều phối nhân sự linh hoạt, cam kết đáp ứng nguồn lao động số lượng lớn trong thời gian ngắn nhất (24h - 48h) cho bất kỳ dự án nào. Ở đâu cần người, ở đó có Tâm Đức.
                </p>
              </div>

              <div className="relative pl-16">
                <span className="absolute left-0 top-0 w-12 h-12 bg-amber-500/20 text-amber-400 rounded-xl flex items-center justify-center font-bold text-2xl border border-amber-400/30">3</span>
                <h4 className="text-xl font-bold mb-3 text-white">Đội Ngũ Chuyên Nghiệp & Tận Tâm</h4>
                <p className="text-blue-100/70 leading-relaxed">
                  Đội ngũ chuyên viên giàu kinh nghiệm, am hiểu luật lao động. Chúng tôi còn thực hiện Hướng nghiệp & Đào tạo kỹ năng trước khi nhận việc, đảm bảo nhân sự có thái độ tốt, kỷ luật cao và tay nghề vững vàng.
                </p>
              </div>

              <div className="relative pl-16">
                <span className="absolute left-0 top-0 w-12 h-12 bg-pink-500/20 text-pink-400 rounded-xl flex items-center justify-center font-bold text-2xl border border-pink-400/30">4</span>
                <h4 className="text-xl font-bold mb-3 text-white">Trách Nhiệm Xã Hội & Nhân Văn</h4>
                <p className="text-blue-100/70 leading-relaxed">
                  Tâm Đức luôn song hành kinh doanh với các hoạt động thiện nguyện, quà Tết và an sinh xã hội. Chúng tôi chăm lo đời sống tinh thần để người lao động yên tâm cống hiến lâu dài cho doanh nghiệp đối tác.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-32 space-y-8">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl text-center">
                <div className="text-5xl font-extrabold text-blue-400 mb-2">9</div>
                <div className="text-sm font-semibold uppercase text-blue-200">Chi nhánh toàn quốc</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl text-center">
                <div className="text-5xl font-extrabold text-emerald-400 mb-2">24h</div>
                <div className="text-sm font-semibold uppercase text-emerald-200">Thời gian phản hồi</div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-3xl shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-white/10 translate-x-full group-hover:translate-x-0 transition-transform duration-500 skew-x-12"></div>
              <h4 className="text-2xl font-bold mb-4 relative z-10">Bạn cần tư vấn giải pháp nhân sự?</h4>
              <p className="text-blue-100 mb-8 relative z-10">Hãy để lại thông tin, đội ngũ chuyên gia của chúng tôi sẽ liên hệ tư vấn lộ trình tối ưu chi phí cho doanh nghiệp của bạn.</p>
              <a 
                href="tel:0569555155" 
                className="inline-block bg-white text-blue-900 px-8 py-3 rounded-full font-bold shadow-lg relative z-10"
              >
                Gọi ngay: 0569.555.155
              </a>
            </div>

            <div className="flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-3xl">
              <img 
                src="https://picsum.photos/id/1012/100/100" 
                className="w-16 h-16 rounded-full object-cover border-2 border-blue-400"
                alt="Partner logo" 
              />
              <div>
                <p className="italic text-blue-200">"Tâm Đức là đối tác chiến lược tin cậy, giúp chúng tôi ổn định nguồn nhân lực trong suốt các năm qua."</p>
                <p className="mt-2 text-sm font-bold">— Đại diện Tập đoàn Grotek</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
