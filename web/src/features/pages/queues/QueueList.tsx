'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Users, Clock, ArrowRight, MoreHorizontal } from 'lucide-react';
import { toast } from 'sonner';
import { Modal } from '../../components/ui/Modal';

const initialQueues = [
  { id: '1', name: '메인 홀 (식사)', count: 12, avgWait: '24분', status: '운영 중', type: '매장 식사' },
  { id: '2', name: '테라스 좌석', count: 5, avgWait: '10분', status: '운영 중', type: '매장 식사' },
  { id: '3', name: '포장 / 픽업', count: 2, avgWait: '5분', status: '운영 중', type: '포장' },
  { id: '4', name: 'VIP 룸', count: 0, avgWait: '0분', status: '마감', type: '예약' },
];

export default function QueueList() {
  const router = useRouter();
  const [queues, setQueues] = useState(initialQueues);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newQueueName, setNewQueueName] = useState('');
  const [newQueueType, setNewQueueType] = useState('매장 식사');

  const handleCreateQueue = () => {
    if (!newQueueName.trim()) {
      toast.error('대기열 이름을 입력해주세요.');
      return;
    }

    const newQueue = {
      id: Date.now().toString(),
      name: newQueueName,
      count: 0,
      avgWait: '0분',
      status: '운영 중',
      type: newQueueType,
    };

    setQueues([...queues, newQueue]);
    setIsModalOpen(false);
    setNewQueueName('');
    toast.success('새 대기열이 생성되었습니다.');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-[#1D3557]">대기열 관리</h1>
          <p className="text-gray-500">관리할 대기열을 선택하세요</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-[#1D3557] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#2A4A7F] transition-colors"
        >
          + 새 대기열
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {queues.map((queue) => (
          <div 
            key={queue.id}
            onClick={() => router.push(`/queues/${queue.id}`)}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 cursor-pointer hover:shadow-md transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                queue.status === '운영 중' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
              }`}>
                {queue.status}
              </span>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  toast.info('대기열 설정 메뉴는 준비 중입니다');
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <MoreHorizontal size={20} />
              </button>
            </div>
            
            <h3 className="text-lg font-bold text-[#1D3557] mb-1 group-hover:text-[#2A4A7F]">{queue.name}</h3>
            <p className="text-sm text-gray-500 mb-6">{queue.type}</p>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Users size={16} />
                <span><span className="font-bold">{queue.count}</span> 팀 대기</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Clock size={16} />
                <span>{queue.avgWait}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between text-[#1D3557] font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
              <span>보드 열기</span>
              <ArrowRight size={16} />
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        title="새 대기열 만들기"
        description="새로운 대기열의 이름과 타입을 설정하세요."
      >
        <div className="space-y-4 mt-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">대기열 이름</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D3557]"
              placeholder="예: 2층 테라스"
              value={newQueueName}
              onChange={(e) => setNewQueueName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">타입</label>
            <select 
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D3557]"
              value={newQueueType}
              onChange={(e) => setNewQueueType(e.target.value)}
            >
              <option value="매장 식사">매장 식사</option>
              <option value="포장">포장</option>
              <option value="예약">예약</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 mt-6">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-gray-500 hover:text-gray-700 font-medium"
            >
              취소
            </button>
            <button 
              onClick={handleCreateQueue}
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
