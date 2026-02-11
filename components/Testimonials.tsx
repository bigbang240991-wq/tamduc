
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Nguyễn Minh Tuấn",
      role: "Quản lý nhân sự cấp cao",
      company: "Samsung Electronics VN",
      content: "Tâm Đức là đối tác chiến lược quan trọng của chúng tôi trong việc giải quyết bài toán nhân sự mùa cao điểm. Sự tận tâm và quy trình tuyển dụng khắt khe của họ mang lại sự an tâm tuyệt đối.",
      avatar: "https://i.pravatar.cc/150?u=tuan"
    },
    {
      name: "Trần Thị Lan Anh",
      role: "Trưởng phòng vận hành",
      company: "Vinhomes",
      content: "Chúng tôi đánh giá cao tốc độ phản hồi và khả năng cung ứng lao động số lượng lớn của Tâm Đức. Chỉ trong vòng 24h, họ đã điều phối đủ nhân lực cho dự án khẩn cấp của chúng tôi.",
      avatar: "https://i.pravatar.cc/150?u=lananh"
    },
    {
      name: "Hoàng Văn Nam",
      role: "Giám đốc dự án",
      company: "Grotek Group",
      content: "Hợp tác với Tâm Đức từ năm 2020, chúng tôi hoàn toàn hài lòng về chất lượng lao động có tay nghề. Đội ngũ của họ không chỉ giỏi chuyên môn mà còn có kỷ luật rất cao.",
      avatar: "https://i.pravatar.cc/150?u=nam"
    }
  ];

  const partners = [
    { name: "Sunworld", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Logo_Sun_World.png/800px-Logo_Sun_World.png", color: "bg-red-600" },
    { name: "InterContinental", logo: "https://logos-world.net/wp-content/uploads/2021/08/InterContinental-Logo.png", color: "bg-white" },
    { name: "Mövenpick", logo: "https://logos-world.net/wp-content/uploads/2022/12/Movenpick-Logo.png", color: "bg-white" },
    { name: "Goertek", logo: "https://www.goertek.com/images/logo.png", color: "bg-white" },
    { name: "VinHomes", logo: "https://upload.wikimedia.org/wikipedia/vi/thumb/d/d1/Vinhomes_logo.svg/1200px-Vinhomes_logo.svg.png", color: "bg-blue-700" },
    { name: "The Supra", logo: "https://thesupra.com/wp-content/uploads/2023/06/Logo-Supra-Red.png", color: "bg-white" },
    { name: "Honoto", logo: "https://www.honoto.com/images/logo.png", color: "bg-white" },
    { name: "Foxconn", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Foxconn_logo.svg/2560px-Foxconn_logo.svg.png", color: "bg-white" },
    { name: "Transon", logo: "https://www.transon.vn/wp-content/uploads/2021/08/logo-transon.png", color: "bg-white" }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Đánh giá & Đối tác</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-blue-950 mb-6 italic">"Đối Tác Tin Cậy - Thành Công Bền Vững"</h3>
          <p className="text-gray-600 text-lg">Hàng ngàn doanh nghiệp đã tin tưởng và đồng hành cùng Tâm Đức. Sự hài lòng của khách hàng là thước đo giá trị của chúng tôi.</p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {reviews.map((rev, idx) => (
            <div key={idx} className="bg-blue-50/50 p-8 rounded-3xl border border-blue-100 relative group hover:bg-white hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500">
              <div className="absolute top-0 right-0 p-6 text-blue-200 group-hover:text-blue-600 transition-colors">
                <svg className="w-12 h-12 fill-current" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V3L14.017 2H19.017C20.1216 2 21.017 2.89543 21.017 4V15C21.017 18.3137 18.3307 21 15.017 21H14.017ZM3 21L3 18C3 16.8954 3.89543 16 5 16H8C8.55228 16 9 15.5523 9 15V9C9 8.44772 8.55228 8 8 8H5C3.89543 8 3 7.10457 3 6V3L3 2H8C9.10457 2 10 2.89543 10 4V15C10 18.3137 7.31371 21 4 21H3Z" /></svg>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <img src={rev.avatar} alt={rev.name} className="w-16 h-16 rounded-full border-2 border-white shadow-md" />
                <div>
                  <h4 className="font-bold text-blue-950">{rev.name}</h4>
                  <p className="text-sm text-blue-600 font-medium">{rev.company}</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed italic">"{rev.content}"</p>
            </div>
          ))}
        </div>

        {/* Partner Logo Section inspired by provided image */}
        <div className="bg-blue-700 rounded-[3rem] p-12 md:p-16 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-blue-900/20 pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-12">
              <div className="inline-block px-8 py-3 bg-white border-2 border-white rounded-md mb-8">
                <h4 className="text-blue-900 font-extrabold text-2xl md:text-3xl tracking-tight uppercase">Đối Tác Tin Cậy Tập Đoàn Lớn</h4>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {partners.map((partner, idx) => (
                <div key={idx} className={`aspect-square ${partner.color} border-4 border-amber-400 p-6 flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-300`}>
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="max-h-full max-w-full object-contain filter drop-shadow-sm" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                      const parent = (e.target as HTMLElement).parentElement;
                      if (parent) {
                        const span = document.createElement('span');
                        span.innerText = partner.name;
                        span.className = `font-black text-xl text-center uppercase ${partner.color === 'bg-white' ? 'text-gray-800' : 'text-white'}`;
                        parent.appendChild(span);
                      }
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Logo and Slogan footer within the blue box - REFINED TO MATCH UPLOADED LOGO */}
            <div className="mt-16 text-center border-t border-white/20 pt-10">
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-3">
                  <div className="relative w-16 h-16 bg-amber-400 rounded-full flex items-center justify-center shadow-lg overflow-hidden border-2 border-white">
                     <svg viewBox="0 0 100 100" className="h-full w-full p-2" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M40 85C60 75 75 50 75 25C75 45 65 70 45 90L40 85Z" fill="#00ADEF" />
                      <circle cx="45" cy="25" r="10" fill="#E31E24" />
                      <path d="M45 35C35 35 25 45 20 55C30 45 40 40 45 40C50 40 65 45 75 25C65 40 55 35 45 35Z" fill="#E31E24" />
                      <path d="M45 40C45 40 50 55 40 85C45 75 50 60 45 40Z" fill="#E31E24" />
                    </svg>
                  </div>
                  <span className="text-white font-black text-3xl tracking-widest italic drop-shadow-md">TAM DUC CO.,LTD</span>
                </div>
                <p className="text-amber-300 font-bold text-2xl italic tracking-wide drop-shadow">"Phụng sự cùng phát triển"</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
