'use client';

import React, { useState } from 'react';
import { Ticket, Plus, Calendar, Clock, MoreHorizontal, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Modal } from '../components/ui/Modal';

interface Promotion {
  id: string;
  name: string;
  code: string;
  discount: string;
  status: 'active' | 'scheduled' | 'expired';
  usageCount: number;
  period: string;
}

const initialPromotions: Promotion[] = [
  {
    id: '1',
    name: '점심시간 대기 고객 할인',
    code: 'LUNCH_WAIT_10',
    discount: '10%',
    status: 'active',
    usageCount: 142,
    period: '2023.10.01 ~ 2023.12.31'
  },
  {
    id: '2',
    name: '30분 이상 대기 감사 쿠폰',
    code: 'WAIT_30MIN',
    discount: '음료 1잔 무료',
    status: 'active',
    usageCount: 56,
    period: '상시'
  },
  {
    id: '3',
    name: '여름 시즌 프로모션',
    code: 'SUMMER_COOL',
    discount: '2,000원 할인',
    status: 'expired',
    usageCount: 890,
    period: '2023.06.01 ~ 2023.08.31'
  }
];

export default function Promotions() {
  const [promotions, setPromotions] = useState<Promotion[]>(initialPromotions);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPromoName, setNewPromoName] = useState('');
  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoDiscount, setNewPromoDiscount] = useState('');

  const handleAddPromotion = () => {
    if (!newPromoName.trim() || !newPromoCode.trim() || !newPromoDiscount.trim()) {
      toast.error('모든 필드를 입력해주세요.');
      return;
    }

    const newPromo: Promotion = {
      id: Date.now().toString(),
      name: newPromoName,
      code: newPromoCode.toUpperCase(),
      discount: newPromoDiscount,
      status: 'scheduled',
      usageCount: 0,
      period: '상시',
    };

    setPromotions([newPromo, ...promotions]);
    setIsModalOpen(false);
    setNewPromoName('');
    setNewPromoCode('');
    setNewPromoDiscount('');
    toast.success('새 프로모션이 생성되었습니다.');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#1D3557]">프로모션 및 쿠폰</h1>
          <p className="text-gray-500">대기 고객의 이탈을 줄이기 위한 혜택을 관리하세요</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-[#1D3557] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#2A4A7F] transition-colors"
        >
          <Plus size={18} />
          새 프로모션
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
                <th className="py-4 px-6 font-medium">프로모션명</th>
                <th className="py-4 px-6 font-medium">코드</th>
                <th className="py-4 px-6 font-medium">혜택</th>
                <th className="py-4 px-6 font-medium">기간</th>
                <th className="py-4 px-6 font-medium">사용 횟수</th>
                <th className="py-4 px-6 font-medium">상태</th>
                <th className="py-4 px-6 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {promotions.map((promo) => (
                <tr key={promo.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#FFC857]/20 flex items-center justify-center text-[#1D3557]">
                        <Ticket size={20} />
                      </div>
                      <span className="font-medium text-[#1D3557]">{promo.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 font-mono text-sm">{promo.code}</td>
                  <td className="py-4 px-6 text-blue-600 font-medium">{promo.discount}</td>
                  <td className="py-4 px-6 text-sm text-gray-500">{promo.period}</td>
                  <td className="py-4 px-6 text-sm text-gray-500">{promo.usageCount.toLocaleString()}회</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                      promo.status === 'active' ? 'bg-green-100 text-green-700' :
                      promo.status === 'scheduled' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {promo.status === 'active' ? <CheckCircle size={12} /> : 
                       promo.status === 'scheduled' ? <Clock size={12} /> : 
                       <XCircle size={12} />}
                      {promo.status === 'active' ? '진행 중' : 
                       promo.status === 'scheduled' ? '예정됨' : '종료됨'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button 
                      onClick={() => toast.info('프로모션 관리 메뉴는 준비 중입니다')}
                      className="text-gray-400 hover:text-gray-600 p-1"
                    >
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        title="새 프로모션 만들기"
        description="새로운 프로모션 쿠폰 정보를 입력하세요."
      >
        <div className="space-y-4 mt-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">프로모션명</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D3557]"
              placeholder="예: 가을 맞이 할인"
              value={newPromoName}
              onChange={(e) => setNewPromoName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">쿠폰 코드</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D3557] uppercase"
              placeholder="예: FALL2023"
              value={newPromoCode}
              onChange={(e) => setNewPromoCode(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">할인 혜택</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D3557]"
              placeholder="예: 10% 할인 또는 음료 무료"
              value={newPromoDiscount}
              onChange={(e) => setNewPromoDiscount(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2 mt-6">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-gray-500 hover:text-gray-700 font-medium"
            >
              취소
            </button>
            <button 
              onClick={handleAddPromotion}
              className="px-4 py-2 bg-[#1D3557] text-white rounded-lg font-medium hover:bg-[#2A4A7F]"
            >
              생성하기
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
