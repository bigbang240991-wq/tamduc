
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Layer - LadiPage sẽ nhận diện đây là ảnh nền Section */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1920" 
          alt="Nhân sự chuyên nghiệp Tâm Đức" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 via-blue-900/70 to-blue-900/30"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-white space-y-6 md:space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/30 px-4 py-2 rounded-full text-amber-300 text-xs md:text-sm font-bold backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-pulse"></span>
            GIẢI PHÁP NHÂN SỰ UY TÍN TỪ 2013
          </div>
          
          <h1 className="text-4xl md:text-7xl font-extrabold leading-[1.1]">
            Cung Ứng Nhân Lực <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200">
              Tâm Đức - Chữ Tín Hàng Đầu
            </span>
          </h1>
          
          <p className="text-base md:text-xl text-blue-100 max-w-xl leading-relaxed opacity-90">
            Đối tác chiến lược của Samsung, Vinhome, Sungroup. Chúng tôi kết nối nguồn nhân lực chất lượng cao với các doanh nghiệp hàng đầu Việt Nam.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a 
              href="#contact" 
              className="px-10 py-5 bg-amber-500 hover:bg-amber-600 text-blue-950 rounded-2xl font-black text-lg shadow-2xl shadow-amber-900/20 transition-all hover:-translate-y-1 active:scale-95 text-center uppercase tracking-wider"
            >
              Nhận báo giá ngay
            </a>
            <a 
              href="#services" 
              className="px-10 py-5 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-2xl font-bold text-lg backdrop-blur-sm transition-all hover:-translate-y-1 text-center"
            >
              Xem các dịch vụ
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4 md:gap-8 pt-8 border-t border-white/10">
            <div>
              <div className="text-2xl md:text-3xl font-black text-amber-400">11+ Năm</div>
              <div className="text-blue-200 text-[10px] md:text-xs uppercase tracking-widest font-bold">Kinh nghiệm</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-black text-amber-400">9+</div>
              <div className="text-blue-200 text-[10px] md:text-xs uppercase tracking-widest font-bold">Chi nhánh</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-black text-amber-400">24h</div>
              <div className="text-blue-200 text-[10px] md:text-xs uppercase tracking-widest font-bold">Đáp ứng</div>
            </div>
          </div>
        </div>

        {/* Floating Image Layer for LadiPage Effect */}
        <div className="hidden lg:block relative">
          <div className="absolute -inset-10 bg-blue-400 rounded-full blur-[100px] opacity-20 animate-pulse"></div>
          <div className="relative bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-[2.5rem] shadow-3xl">
            <img 
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=800" 
              alt="Đội ngũ Tâm Đức" 
              className="rounded-[1.5rem] object-cover w-full aspect-[4/5] shadow-inner"
            />
          </div>
          
          <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-[2rem] shadow-2xl flex items-center gap-5 border border-blue-50">
            <div className="bg-blue-600 w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <div className="font-black text-blue-950 text-xl leading-none">100% Cam Kết</div>
              <div className="text-sm text-gray-500 font-medium mt-1">Đúng tiến độ & Chất lượng</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
