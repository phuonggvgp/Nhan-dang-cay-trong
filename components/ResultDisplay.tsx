
import React from 'react';
import type { PlantInfo } from '../types';
import PlantIcon from './icons/PlantIcon';

interface ResultDisplayProps {
  plantInfo: PlantInfo;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ plantInfo }) => {
  return (
    <div className="animate-fade-in bg-white p-6 rounded-lg shadow-inner">
      <h3 className="text-2xl font-bold text-brand-green-800 mb-4 text-center">Kết Quả Phân Tích</h3>
      <div className="space-y-4">
        <div className="flex items-start p-4 bg-brand-green-50 rounded-lg">
          <div className="flex-shrink-0 w-8 h-8 bg-brand-green-200 rounded-full flex items-center justify-center mr-4">
             <PlantIcon className="w-5 h-5 text-brand-green-700" />
          </div>
          <div>
            <h4 className="font-semibold text-brand-green-800">Tên Cây</h4>
            <p className="text-brand-green-900 text-lg capitalize">{plantInfo.tenLoaiCay}</p>
          </div>
        </div>
        <div className="flex items-start p-4 bg-brand-green-50 rounded-lg">
          <div className="flex-shrink-0 w-8 h-8 bg-brand-green-200 rounded-full flex items-center justify-center mr-4">
             <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-brand-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 15.536c-1.171 1.952-3.07 1.952-4.242 0-1.172-1.953-1.172-5.119 0-7.072 1.171-1.952 3.07-1.952 4.242 0 1.172 1.953 1.172 5.119 0 7.072zM12 12h.01M4.879 4.879l1.414 1.414M17.697 17.697l1.414 1.414M1 12h2M21 12h2M4.879 19.121l1.414-1.414M17.697 6.303l1.414-1.414" />
             </svg>
          </div>
          <div>
            <h4 className="font-semibold text-brand-green-800">Hình Thức Gieo Trồng</h4>
            <p className="text-brand-green-900">{plantInfo.hinhThucGieoTrong}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
