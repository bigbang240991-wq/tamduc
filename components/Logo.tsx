
import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  variant?: 'light' | 'dark' | 'full';
}

const Logo: React.FC<LogoProps> = ({ className = "h-12", showText = true, variant = 'full' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Container logo cố định giúp LadiPage nhận diện là 1 khối ảnh */}
      <div className="w-12 h-12 flex-shrink-0">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M40 85C60 75 75 50 75 25C75 45 65 70 45 90L40 85Z" fill="#00ADEF" />
          <circle cx="45" cy="25" r="10" fill="#E31E24" />
          <path d="M45 35C35 35 25 45 20 55C30 45 40 40 45 40C50 40 65 45 75 25C65 40 55 35 45 35Z" fill="#E31E24" />
          <path d="M45 40C45 40 50 55 40 85C45 75 50 60 45 40Z" fill="#E31E24" />
        </svg>
      </div>
      
      {showText && (
        <div className="flex flex-col">
          <span className={`font-black text-xl leading-none ${
            variant === 'light' ? 'text-white' : 'text-blue-900'
          }`}>
            <span className="text-red-600 uppercase">Tâm Đức</span>
          </span>
          <span className={`text-[10px] font-bold italic ${
            variant === 'light' ? 'text-blue-200' : 'text-blue-600'
          }`}>
            "Phụng sự cùng phát triển"
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
