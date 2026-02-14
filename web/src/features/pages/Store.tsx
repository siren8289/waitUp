'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { Save, MapPin, Clock, Phone, Store as StoreIcon, ChevronDown } from 'lucide-react';
import { toast } from 'sonner';

export default function Store() {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: '메인 스트리트 비스트로',
      address: '서울시 강남구 맛집로 123',
      phone: '02-1234-5678',
      category: '양식 / 파스타',
      openTime: '10:00',
      closeTime: '22:00',
      maxCapacity: '50',
      depositRequired: false
    }
  });

  const onSubmit = (data: any) => {
    console.log(data);
    toast.success('매장 설정이 저장되었습니다');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#1D3557]">매장 설정</h1>
          <p className="text-gray-500">매장 프로필 및 운영 규칙 관리</p>
        </div>
        <button 
          onClick={handleSubmit(onSubmit)}
          className="bg-[#1D3557] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#2A4A7F] flex items-center gap-2"
        >
          <Save size={18} /> 변경 사항 저장
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50">
          <h2 className="font-bold text-lg text-[#1D3557] flex items-center gap-2">
            <StoreIcon size={20} /> 기본 정보
          </h2>
        </div>
        
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">매장명</label>
              <input 
                {...register('name')}
                type="text" 
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D3557] focus:border-transparent outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">카테고리</label>
              <div className="relative">
                <select 
                  {...register('category')}
                  className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg appearance-none focus:ring-2 focus:ring-[#1D3557] focus:border-transparent outline-none pr-10"
                >
                  <option>한식 / 고기구이</option>
                  <option>양식 / 파스타</option>
                  <option>카페 / 디저트</option>
                  <option>일식 / 초밥</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">전화번호</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  {...register('phone')}
                  type="text" 
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D3557] focus:border-transparent outline-none"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">주소</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-gray-400" size={16} />
                <textarea 
                  {...register('address')}
                  rows={3}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D3557] focus:border-transparent outline-none resize-none"
                />
              </div>
            </div>
            
             <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">오픈 시간</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input 
                      {...register('openTime')}
                      type="time" 
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D3557] focus:border-transparent outline-none"
                    />
                  </div>
               </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">마감 시간</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input 
                      {...register('closeTime')}
                      type="time" 
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D3557] focus:border-transparent outline-none"
                    />
                  </div>
               </div>
             </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50">
          <h2 className="font-bold text-lg text-[#1D3557] flex items-center gap-2">
            <StoreIcon size={20} /> 운영 규칙
          </h2>
        </div>
        <div className="p-8">
           <div className="flex items-center gap-4 mb-4">
             <input 
               {...register('depositRequired')} 
               type="checkbox" 
               id="deposit"
               className="w-5 h-5 text-[#1D3557] rounded border-gray-300 focus:ring-[#1D3557]"
             />
             <label htmlFor="deposit" className="text-gray-700 font-medium">원격 줄서기 보증금 설정</label>
           </div>
           <p className="text-sm text-gray-500 ml-9">
             활성화 시, 고객이 원격으로 줄을 설 때 보증금을 결제해야 합니다. 이는 노쇼를 줄이는 데 도움이 됩니다.
           </p>
        </div>
      </div>
    </div>
  );
}
