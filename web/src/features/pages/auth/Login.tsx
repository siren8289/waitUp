'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

export default function Login() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    
    try {
      // TODO: Connect with Supabase Auth
      // This is a temporary mock login for demonstration
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
      
      console.log('Login attempt:', data);
      
      // Temporary mock validation (Allow any email for now or specific one)
      // In production, this would be handled by Supabase Auth
      if (data.email && data.password) {
        toast.success('환영합니다! 관리자님.');
        router.push('/dashboard');
      } else {
        throw new Error('이메일과 비밀번호를 입력해주세요.');
      }
    } catch (error) {
      toast.error('로그인에 실패했습니다. 다시 시도해주세요.');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E9F1E5] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
        <div className="bg-[#1D3557] p-8 text-center">
          <h1 className="text-3xl font-bold text-[#FFC857] mb-2">Waitup</h1>
          <p className="text-blue-200">관리자 대시보드 접속</p>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">이메일</label>
            <input 
              {...register('email', { 
                required: '이메일을 입력해주세요',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "유효한 이메일 주소를 입력해주세요"
                }
              })}
              type="email" 
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1D3557] focus:border-transparent outline-none transition-shadow ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="admin@waitup.com"
              disabled={isLoading}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email.message as string}</p>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">비밀번호</label>
            <input 
              {...register('password', { required: '비밀번호를 입력해주세요' })}
              type="password" 
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#1D3557] focus:border-transparent outline-none transition-shadow ${
                errors.password ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="••••••••"
              disabled={isLoading}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">{errors.password.message as string}</p>
            )}
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-[#1D3557] text-white py-3 rounded-lg font-bold hover:bg-[#2A4A7F] transition-colors shadow-md hover:shadow-lg transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                로그인 중...
              </>
            ) : (
              '로그인'
            )}
          </button>
          
          <div className="text-center text-sm text-gray-500">
            <a href="#" className="hover:text-[#1D3557] underline">비밀번호를 잊으셨나요?</a>
          </div>
        </form>
      </div>
    </div>
  );
}