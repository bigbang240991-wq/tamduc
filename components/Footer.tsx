
import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-950 text-white pt-24 pb-12 overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2 space-y-8">
            <Logo className="h-16" variant="light" />
            
            <p className="text-blue-200/60 leading-relaxed max-w-md">
              Tự hào là đơn vị hàng đầu trong lĩnh vực giải pháp nhân sự tại Việt Nam. Chúng tôi cam kết mang lại giá trị thực cho doanh nghiệp và sự an tâm cho người lao động.
            </p>

            <div className="flex gap-4">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-black transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.6-4.12-1.31a8.313 8.313 0 0 1-1.87-1.41v9.2c0 2.22-.63 4.54-2.25 6.13a7.12 7.12 0 0 1-5.11 2.45c-2.31.06-4.66-.72-6.23-2.42-1.61-1.74-2.18-4.32-1.57-6.57.54-2.07 2.05-3.82 3.99-4.74a7.07 7.07 0 0 1 5.41-.2c.02.13.04.26.06.39l-1.46.33c-.76.15-1.53.4-2.22.78-1.47.8-2.52 2.34-2.59 4.02-.07 1.74.88 3.42 2.39 4.29 1.4.82 3.19.86 4.58.11 1.48-.8 2.22-2.53 2.22-4.19V0h.01z"></path></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505a3.017 3.017 0 0 0-2.122 2.136C0 8.055 0 12 0 12s0 3.945.501 5.814a3.017 3.017 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.945 24 12 24 12s0-3.945-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-12 after:h-1 after:bg-blue-500">Dịch vụ</h4>
            <ul className="space-y-4 text-blue-200/70">
              <li><a href="#services" className="hover:text-white transition-colors">Cho thuê lao động</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Cung ứng tay nghề</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Gia công & Đóng gói</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Nhà thầu phụ</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Hướng nghiệp đào tạo</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-12 after:h-1 after:bg-blue-500">Thông tin</h4>
            <ul className="space-y-4 text-blue-200/70">
              <li><a href="#about" className="hover:text-white transition-colors">Về chúng tôi</a></li>
              <li><a href="#why-us" className="hover:text-white transition-colors">Vì sao chọn Tâm Đức</a></li>
              <li><a href="#vision" className="hover:text-white transition-colors">Tầm nhìn sứ mệnh</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Liên hệ báo giá</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-blue-200/40">
          <p>© 2024 Công Ty Cung Ứng Lao Động Tâm Đức. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Chính sách bảo mật</a>
            <a href="#" className="hover:text-white">Điều khoản sử dụng</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
