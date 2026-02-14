'use client';

import React, { useState } from 'react';
import { Shield, Plus, MoreHorizontal, Mail, Check } from 'lucide-react';
import { toast } from 'sonner';
import { Modal } from '../components/ui/Modal';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'manager' | 'staff';
  status: 'active' | 'invited' | 'inactive';
  lastActive: string;
}

const initialTeamMembers: TeamMember[] = [
  { id: '1', name: '홍길동', email: 'owner@waitup.com', role: 'owner', status: 'active', lastActive: '방금 전' },
  { id: '2', name: '김철수', email: 'manager@waitup.com', role: 'manager', status: 'active', lastActive: '1시간 전' },
  { id: '3', name: '이영희', email: 'staff01@waitup.com', role: 'staff', status: 'active', lastActive: '3시간 전' },
  { id: '4', name: '박지민', email: 'staff02@waitup.com', role: 'staff', status: 'invited', lastActive: '-' },
];

export default function Team() {
  const [members, setMembers] = useState<TeamMember[]>(initialTeamMembers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<'manager' | 'staff'>('staff');

  const handleInviteMember = () => {
    if (!newMemberName.trim() || !newMemberEmail.trim()) {
      toast.error('이름과 이메일을 입력해주세요.');
      return;
    }

    const newMember: TeamMember = {
      id: Date.now().toString(),
      name: newMemberName,
      email: newMemberEmail,
      role: newMemberRole,
      status: 'invited',
      lastActive: '-',
    };

    setMembers([...members, newMember]);
    setIsModalOpen(false);
    setNewMemberName('');
    setNewMemberEmail('');
    setNewMemberRole('staff');
    toast.success('멤버 초대가 발송되었습니다.');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#1D3557]">팀 및 권한 관리</h1>
          <p className="text-gray-500">직원 계정을 관리하고 역할을 할당하세요</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-[#1D3557] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#2A4A7F] transition-colors"
        >
          <Plus size={18} />
          멤버 초대
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-bold text-lg text-[#1D3557]">팀 멤버</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {members.map((member) => (
                <div key={member.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${
                      member.role === 'owner' ? 'bg-[#1D3557]' :
                      member.role === 'manager' ? 'bg-[#457B9D]' :
                      'bg-gray-400'
                    }`}>
                      {member.name[0]}
                    </div>
                    <div>
                      <h4 className="font-medium text-[#1D3557]">{member.name}</h4>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Mail size={12} />
                        {member.email}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium mb-1 ${
                        member.role === 'owner' ? 'bg-purple-100 text-purple-700' :
                        member.role === 'manager' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {member.role === 'owner' ? '소유자' : member.role === 'manager' ? '매니저' : '직원'}
                      </span>
                      <p className="text-xs text-gray-400">
                        {member.status === 'invited' ? '초대 중' : `최근 활동: ${member.lastActive}`}
                      </p>
                    </div>
                    <button 
                      onClick={() => toast.info('팀원 관리 메뉴는 준비 중입니다')}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <MoreHorizontal size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg text-[#1D3557] mb-4">역할 권한 안내</h3>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Shield size={14} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#1D3557]">소유자 (Owner)</h4>
                  <p className="text-sm text-gray-500 mt-1">모든 권한을 가집니다. 결제 관리 및 팀원 초대가 가능합니다.</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Shield size={14} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#1D3557]">매니저 (Manager)</h4>
                  <p className="text-sm text-gray-500 mt-1">대기열 설정, 통계 확인, 직원 관리가 가능합니다.</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="w-6 h-6 rounded bg-gray-100 text-gray-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Shield size={14} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#1D3557]">직원 (Staff)</h4>
                  <p className="text-sm text-gray-500 mt-1">대기열 운영 및 고객 응대만 가능합니다.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#1D3557] text-white p-6 rounded-xl shadow-sm">
            <h3 className="font-bold text-lg mb-2">보안 팁</h3>
            <p className="text-blue-100 text-sm mb-4">
              직원의 퇴사 시 즉시 계정을 비활성화하여 보안을 유지하세요. 모든 접속 기록은 90일간 저장됩니다.
            </p>
            <button 
              onClick={() => toast.info('보안 감사 로그는 준비 중입니다')}
              className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors"
            >
              보안 감사 로그 보기
            </button>
          </div>
        </div>
      </div>

      <Modal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        title="팀 멤버 초대"
        description="이메일로 새로운 팀원을 초대하세요."
      >
        <div className="space-y-4 mt-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">이름</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D3557]"
              placeholder="예: 박민수"
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">이메일</label>
            <input 
              type="email" 
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D3557]"
              placeholder="예: staff@waitup.com"
              value={newMemberEmail}
              onChange={(e) => setNewMemberEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">역할</label>
            <select 
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D3557]"
              value={newMemberRole}
              onChange={(e) => setNewMemberRole(e.target.value as 'manager' | 'staff')}
            >
              <option value="staff">직원 (Staff)</option>
              <option value="manager">매니저 (Manager)</option>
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
              onClick={handleInviteMember}
              className="px-4 py-2 bg-[#1D3557] text-white rounded-lg font-medium hover:bg-[#2A4A7F]"
            >
              초대하기
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
