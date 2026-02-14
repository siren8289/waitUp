'use client';

import React from 'react';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-[#E9F1E5] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 p-8 text-center">
        <h1 className="text-2xl font-bold text-[#1D3557] mb-2">회원가입</h1>
        <p className="text-gray-500 mb-6">준비 중입니다.</p>
        <Link href="/login" className="text-[#1D3557] font-medium underline hover:no-underline">
          로그인으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
