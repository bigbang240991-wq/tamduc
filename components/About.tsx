
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Câu chuyện của chúng tôi</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-6">
            Đồng Hành Cùng Sự Phát Triển Công Nghiệp Hoá Việt Nam
          </h3>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed text-lg italic border-l-4 border-blue-600 pl-6">
              Việt Nam đang chuyển mình mạnh mẽ từ một quốc gia nông nghiệp sang công nghiệp hóa. Hàng loạt khu công nghiệp và nhà máy mọc lên thu hút các nhà đầu tư nước ngoài mở rộng quy mô.
            </p>
            
            <div className="grid gap-8 mt-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-blue-900 mb-2">Cho Doanh Nghiệp</h4>
                  <p className="text-gray-600">Chúng tôi giải quyết triệt để những khó khăn về nhân sự, tối ưu hóa chi phí vận hành và đảm bảo tiến độ sản xuất không bị gián đoạn do thiếu hụt nguồn lao động.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-blue-900 mb-2">Cho Người Lao Động</h4>
                  <p className="text-gray-600">Kiến tạo cơ hội việc làm ổn định cho lao động thất nghiệp, đa dạng ngành nghề để NLĐ lựa chọn, giúp họ dễ dàng tiếp cận với các nhà máy quy mô lớn.</p>
                </div>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row gap-6">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex-1">
                <span className="text-4xl font-extrabold text-blue-600 mb-1 block">2013</span>
                <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Thành lập công ty</span>
              </div>
              <div className="bg-blue-600 p-6 rounded-2xl border border-blue-500 flex-1 shadow-lg shadow-blue-200">
                <span className="text-4xl font-extrabold text-white mb-1 block">2020</span>
                <span className="text-sm font-semibold text-blue-100 uppercase tracking-wider">Chi nhánh Hà Nội</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/id/160/800/1000" 
                alt="Production Line" 
                className="w-full h-auto"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-900 p-8 text-white">
                <p className="text-lg font-medium">"Tại Tâm Đức, chúng tôi không chỉ cung ứng lao động, chúng tôi xây dựng sự gắn kết bền vững."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
