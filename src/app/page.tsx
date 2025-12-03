// app/page.tsx
import React from 'react';

export default function HomePage() {
  return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
        {/* Victoria Tech 로고 컨셉: 미니멀하고 기하학적인 형태 */}
        <div className="flex items-center space-x-2 mb-8">
          {/* 'V' 형태의 아이콘 (예시) */}
          <div className="w-8 h-8 bg-blue-500 transform skew-y-12"></div>
          <div className="w-8 h-8 bg-purple-600 transform -skew-y-12"></div>
          {/* 텍스트 로고 */}
          <h1 className="text-5xl font-extrabold tracking-tight">
            <span className="text-blue-400">Victoria</span>{' '}
            <span className="text-purple-400">Tech</span>
          </h1>
        </div>

        <p className="text-xl text-gray-300 mb-4">
          혁신적인 기술로 미래를 선도합니다.
        </p>
        <p className="text-lg text-gray-400">
          당신의 아이디어를 현실로 만듭니다.
        </p>

        <div className="mt-12 text-gray-500 text-sm">
          <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline text-blue-400"
          >
            Powered by Vercel
          </a>
        </div>
      </div>
  );
}