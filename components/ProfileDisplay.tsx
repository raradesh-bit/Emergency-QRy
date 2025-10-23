
import React from 'react';
import type { ProfileData } from '../types';
import { UserIcon, PhoneIcon, MedicalIcon, LocationIcon, BloodIcon, EditIcon } from './icons';

interface ProfileDisplayProps {
  profileData: ProfileData;
  onEdit: () => void;
}

interface InfoFieldProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  isLink?: boolean;
  linkType?: 'tel' | 'mailto';
  highlight?: boolean;
}

const InfoField: React.FC<InfoFieldProps> = ({ icon, label, value, isLink, linkType, highlight = false }) => {
  const valueClasses = highlight
    ? 'text-xl md:text-2xl font-bold text-red-600'
    : 'text-lg md:text-xl text-gray-800';

  const renderValue = () => {
    if (!value) {
      return <span className="text-gray-400 italic">Not provided</span>;
    }
    if (isLink) {
      return (
        <a href={`${linkType}:${value}`} className={`${valueClasses} hover:underline`}>
          {value}
        </a>
      );
    }
    return <p className={valueClasses}>{value}</p>;
  };

  return (
    <div className="flex items-start space-x-4 pb-4">
      <div className="flex-shrink-0 text-gray-500 mt-1">{icon}</div>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-500">{label}</p>
        {renderValue()}
      </div>
    </div>
  );
};

const ProfileDisplay: React.FC<ProfileDisplayProps> = ({ profileData, onEdit }) => {
  return (
    <div className="bg-white rounded-lg shadow-xl overflow-hidden">
      <div className="p-6 bg-red-600 text-white">
        <div className="flex items-center space-x-4">
          <UserIcon className="w-12 h-12" />
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">{profileData.fullName || 'Name not set'}</h1>
            <p className="text-red-200">{profileData.age ? `${profileData.age} years old` : 'Age not set'}</p>
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray-200">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 uppercase tracking-wider">Emergency Contacts</h2>
          <div className="space-y-4">
            <InfoField
              icon={<PhoneIcon className="w-6 h-6 text-red-500" />}
              label="Emergency Contact 1"
              value={profileData.emergencyContact1}
              isLink={!!profileData.emergencyContact1}
              linkType="tel"
              highlight
            />
            <InfoField
              icon={<PhoneIcon className="w-6 h-6 text-red-500" />}
              label="Emergency Contact 2"
              value={profileData.emergencyContact2}
              isLink={!!profileData.emergencyContact2}
              linkType="tel"
              highlight
            />
          </div>
        </div>

        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 uppercase tracking-wider">Medical Information</h2>
          <div className="space-y-4">
            <InfoField icon={<MedicalIcon className="w-6 h-6 text-blue-500" />} label="Medical Aid" value={profileData.medicalAidScheme && profileData.medicalAidNumber ? `${profileData.medicalAidScheme} - ${profileData.medicalAidNumber}`: ''} />
            <InfoField icon={<BloodIcon className="w-6 h-6 text-red-500" />} label="Blood Type" value={profileData.bloodType} />
            <InfoField icon={<MedicalIcon className="w-6 h-6 text-yellow-500" />} label="Allergies" value={profileData.allergies} />
          </div>
        </div>

        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4 uppercase tracking-wider">Personal Details</h2>
          <div className="space-y-4">
            <InfoField icon={<LocationIcon className="w-6 h-6 text-green-500" />} label="Suburb" value={profileData.suburb} />
          </div>
        </div>
      </div>

      <div className="p-4 bg-gray-50 text-right">
        <button
          onClick={onEdit}
          className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          <EditIcon />
          Edit Information
        </button>
      </div>
    </div>
  );
};

export default ProfileDisplay;
