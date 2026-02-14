import React from 'react';
import { useForm } from 'react-hook-form';
import { Save, MapPin, Clock, DollarSign, QrCode } from 'lucide-react';

export function StoreSettings() {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: 'Tasty Burger',
      address: '123 Gangnam-daero, Seoul',
      category: 'Western / Burger',
      openTime: '11:00',
      closeTime: '22:00',
      maxPartySize: 8,
      depositEnabled: false,
    }
  });

  const onSubmit = (data: any) => {
    console.log(data);
    alert('Settings saved!');
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-[#1D3557]">Store Settings</h1>
          <p className="text-gray-500 mt-2">Manage your store profile and operational rules.</p>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Info */}
          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-[#1D3557] mb-4 flex items-center gap-2">
              <MapPin className="text-[#FFC857]" /> Basic Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Store Name</label>
                <input 
                  {...register('name')} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D3557] focus:border-transparent outline-none transition-all" 
                />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <input 
                  {...register('address')} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D3557] focus:border-transparent outline-none transition-all" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select 
                  {...register('category')} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-[#1D3557] outline-none"
                >
                  <option>Western / Burger</option>
                  <option>Korean / BBQ</option>
                  <option>Japanese / Sushi</option>
                  <option>Cafe / Dessert</option>
                </select>
              </div>
            </div>
          </section>

          {/* Operation Hours */}
          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-[#1D3557] mb-4 flex items-center gap-2">
              <Clock className="text-[#FFC857]" /> Operation Hours
            </h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Open Time</label>
                <input 
                  type="time" 
                  {...register('openTime')} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D3557] outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Close Time</label>
                <input 
                  type="time" 
                  {...register('closeTime')} 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D3557] outline-none" 
                />
              </div>
            </div>
          </section>

          {/* Rules */}
          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-[#1D3557] mb-4 flex items-center gap-2">
              <DollarSign className="text-[#FFC857]" /> Rules & Deposit
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div>
                  <h3 className="font-medium text-gray-900">Enable Deposit</h3>
                  <p className="text-sm text-gray-500">Require payment to join queue</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" {...register('depositEnabled')} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1D3557]"></div>
                </label>
              </div>

              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Max Party Size</label>
                 <input 
                    type="number" 
                    {...register('maxPartySize')} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1D3557] outline-none max-w-xs" 
                  />
              </div>
            </div>
          </section>
          
          <div className="flex justify-end gap-4 sticky bottom-6 pt-4 bg-gray-50/80 backdrop-blur-sm border-t border-gray-200">
            <button type="button" className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-6 py-2 bg-[#1D3557] text-white rounded-lg font-bold hover:bg-[#2a4a75] shadow-lg flex items-center gap-2 transition-transform active:scale-95">
              <Save size={18} /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
