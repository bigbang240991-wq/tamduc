
import React from 'react';

const VisionCoreValues: React.FC = () => {
  const values = [
    { title: "Khách hàng & Người lao động là trung tâm", color: "bg-blue-100 text-blue-600" },
    { title: "Uy tín & Trách nhiệm", color: "bg-emerald-100 text-emerald-600" },
    { title: "Chuyên nghiệp & Hiệu quả", color: "bg-amber-100 text-amber-600" },
    { title: "Liên tục đổi mới", color: "bg-purple-100 text-purple-600" },
    { title: "Trách nhiệm với xã hội", color: "bg-pink-100 text-pink-600" }
  ];

  const missions = [
    "Kết nối người lao động và doanh nghiệp hợp tác hiệu quả.",
    "Cung cấp dịch vụ tuyển dụng, đào tạo nhân sự chất lượng cao.",
    "Giúp người lao động phát huy tiềm năng và đạt được mục tiêu nghề nghiệp.",
    "Mang giá trị thịnh vượng đến mỗi khách hàng."
  ];

  return (
    <section id="vision" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Hướng tới tương lai</h2>
            <h3 className="text-4xl font-extrabold text-blue-950 mb-8">Tầm Nhìn & Sứ Mệnh</h3>
            
            <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 mb-8">
              <h4 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Tầm Nhìn
              </h4>
              <p className="text-gray-700 text-lg leading-relaxed">
                Trở thành công ty cung ứng lao động uy tín và tin cậy hàng đầu Việt Nam, góp phần thúc đẩy sự phát triển thịnh vượng của kinh tế - xã hội.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Sứ Mệnh
              </h4>
              <div className="grid gap-4">
                {missions.map((m, i) => (
                  <div key={i} className="flex gap-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-600">{m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-4xl font-extrabold text-blue-950 mb-8">Giá Trị Cốt Lõi</h3>
            <div className="grid gap-4">
              {values.map((v, i) => (
                <div 
                  key={i} 
                  className={`flex items-center gap-6 p-6 rounded-2xl border transition-all hover:scale-[1.02] cursor-default bg-white border-gray-100 shadow-sm`}
                >
                  <div className={`w-12 h-12 rounded-xl ${v.color} flex items-center justify-center font-bold text-xl flex-shrink-0 shadow-inner`}>
                    {i + 1}
                  </div>
                  <span className="text-lg font-bold text-gray-800">{v.title}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 relative h-48 rounded-3xl overflow-hidden group">
              <img 
                src="https://picsum.photos/id/1025/600/400" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                alt="Core Values" 
              />
              <div className="absolute inset-0 bg-blue-900/40 flex items-center justify-center p-6 text-center">
                <p className="text-white font-bold text-xl uppercase tracking-widest">Gắn kết tâm hồn - Kiến tạo tương lai</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionCoreValues;
