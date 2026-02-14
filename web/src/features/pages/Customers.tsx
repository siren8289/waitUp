import React, { useState } from 'react';
import { Search, Mail, MessageCircle, MoreVertical, Smartphone, User, Filter } from 'lucide-react';
import { toast } from 'sonner';
import { Modal } from '../components/ui/Modal';

interface Customer {
  id: string;
  name: string;
  phone: string;
  visits: number;
  lastVisit: string;
  noShows: number;
  totalSpent: string;
  tags: string[];
}

const mockCustomers: Customer[] = [
  { id: '1', name: '김민수', phone: '010-1234-5678', visits: 12, lastVisit: '2023-10-24', noShows: 0, totalSpent: '450,000원', tags: ['VIP', '단골'] },
  { id: '2', name: '이영희', phone: '010-9876-5432', visits: 3, lastVisit: '2023-10-20', noShows: 1, totalSpent: '85,000원', tags: [] },
  { id: '3', name: '박준호', phone: '010-5555-4444', visits: 8, lastVisit: '2023-09-15', noShows: 0, totalSpent: '210,000원', tags: ['직장인'] },
  { id: '4', name: '최지우', phone: '010-7777-8888', visits: 1, lastVisit: '2023-10-25', noShows: 0, totalSpent: '32,000원', tags: ['신규'] },
  { id: '5', name: '정우성', phone: '010-2222-3333', visits: 5, lastVisit: '2023-08-30', noShows: 2, totalSpent: '120,000원', tags: ['노쇼주의'] },
];

export default function Customers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [customers, setCustomers] = useState(mockCustomers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCustomerName, setNewCustomerName] = useState('');
  const [newCustomerPhone, setNewCustomerPhone] = useState('');

  const filteredCustomers = customers.filter(c => 
    c.name.includes(searchTerm) || c.phone.includes(searchTerm)
  );

  const handleRegisterCustomer = () => {
    if (!newCustomerName.trim() || !newCustomerPhone.trim()) {
      toast.error('이름과 전화번호를 모두 입력해주세요.');
      return;
    }

    const newCustomer: Customer = {
      id: Date.now().toString(),
      name: newCustomerName,
      phone: newCustomerPhone,
      visits: 0,
      lastVisit: '-',
      noShows: 0,
      totalSpent: '0원',
      tags: ['신규'],
    };

    setCustomers([newCustomer, ...customers]);
    setIsModalOpen(false);
    setNewCustomerName('');
    setNewCustomerPhone('');
    toast.success('고객이 등록되었습니다.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1D3557]">고객 및 메시지</h1>
          <p className="text-gray-500">고객 이력을 조회하고 마케팅 메시지를 관리하세요</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => toast.info('메시지 템플릿 관리 기능은 준비 중입니다')}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-[#1D3557] font-medium hover:bg-gray-50"
          >
            <MessageCircle size={18} />
            메시지 템플릿
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-[#1D3557] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#2A4A7F] transition-colors"
          >
            고객 등록
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="이름, 전화번호 검색" 
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D3557]/20 focus:border-[#1D3557]"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={() => toast.info('필터 기능은 준비 중입니다')}
          className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-[#1D3557]"
        >
          <Filter size={18} />
          <span>필터</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm">
              <th className="py-4 px-6 font-medium">고객명</th>
              <th className="py-4 px-6 font-medium">연락처</th>
              <th className="py-4 px-6 font-medium">방문 횟수</th>
              <th className="py-4 px-6 font-medium">최근 방문</th>
              <th className="py-4 px-6 font-medium">노쇼</th>
              <th className="py-4 px-6 font-medium">태그</th>
              <th className="py-4 px-6 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredCustomers.map((customer) => (
              <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                      <User size={16} />
                    </div>
                    <span className="font-medium text-[#1D3557]">{customer.name}</span>
                  </div>
                </td>
                <td className="py-4 px-6 text-gray-600">
                  <div className="flex items-center gap-2">
                    <Smartphone size={14} className="text-gray-400" />
                    {customer.phone}
                  </div>
                </td>
                <td className="py-4 px-6 text-gray-600">{customer.visits}회</td>
                <td className="py-4 px-6 text-gray-600">{customer.lastVisit}</td>
                <td className="py-4 px-6">
                  {customer.noShows > 0 ? (
                    <span className="text-red-500 font-medium">{customer.noShows}회</span>
                  ) : (
                    <span className="text-gray-400">-</span>
                  )}
                </td>
                <td className="py-4 px-6">
                  <div className="flex gap-1 flex-wrap">
                    {customer.tags.map(tag => (
                      <span key={tag} className={`px-2 py-0.5 rounded text-xs font-medium ${
                        tag === 'VIP' ? 'bg-purple-100 text-purple-700' :
                        tag === '노쇼주의' ? 'bg-red-100 text-red-700' :
                        tag === '단골' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-4 px-6 text-right">
                  <button 
                    onClick={() => toast.info('고객 관리 메뉴는 준비 중입니다')}
                    className="text-gray-400 hover:text-gray-600 p-1"
                  >
                    <MoreVertical size={20} />
                  </button>
                </td>
              </tr>
            ))}
            {filteredCustomers.length === 0 && (
              <tr>
                <td colSpan={7} className="py-8 text-center text-gray-500">
                  검색 결과가 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        title="신규 고객 등록"
        description="새로운 고객의 정보를 입력해주세요."
      >
        <div className="space-y-4 mt-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">고객명</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D3557]"
              placeholder="예: 홍길동"
              value={newCustomerName}
              onChange={(e) => setNewCustomerName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">연락처</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D3557]"
              placeholder="예: 010-1234-5678"
              value={newCustomerPhone}
              onChange={(e) => setNewCustomerPhone(e.target.value)}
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
              onClick={handleRegisterCustomer}
              className="px-4 py-2 bg-[#1D3557] text-white rounded-lg font-medium hover:bg-[#2A4A7F]"
            >
              등록하기
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
