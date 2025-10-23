
import React, { useState } from 'react';
import type { ProfileData } from '../types';
import { BloodType } from '../types';

interface ProfileFormProps {
  initialData: ProfileData;
  onSave: (data: ProfileData) => void;
  onCancel: () => void;
}

interface FormFieldProps {
    label: string;
    id: keyof ProfileData;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
    placeholder?: string;
    type?: string;
    required?: boolean;
    as?: 'textarea' | 'select';
}

const FormField: React.FC<FormFieldProps> = ({ label, id, value, onChange, placeholder, type = 'text', required = false, as }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <div className="mt-1">
            {as === 'textarea' ? (
                <textarea
                    id={id}
                    name={id}
                    rows={3}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="shadow-sm focus:ring-red-500 focus:border-red-500 block w-full sm:text-sm border-gray-300 rounded-md"
                />
            ) : as === 'select' ? (
                <select
                    id={id}
                    name={id}
                    value={value}
                    onChange={onChange}
                    className="shadow-sm focus:ring-red-500 focus:border-red-500 block w-full sm:text-sm border-gray-300 rounded-md"
                >
                    <option value="">Select Blood Type</option>
                    {Object.values(BloodType).map(bt => <option key={bt} value={bt}>{bt}</option>)}
                </select>
            ) : (
                <input
                    type={type}
                    id={id}
                    name={id}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    className="shadow-sm focus:ring-red-500 focus:border-red-500 block w-full sm:text-sm border-gray-300 rounded-md"
                />
            )}
        </div>
    </div>
);

const ProfileForm: React.FC<ProfileFormProps> = ({ initialData, onSave, onCancel }) => {
  const [formData, setFormData] = useState<ProfileData>(initialData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-xl overflow-hidden">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900">Edit Emergency Information</h1>
        <p className="mt-1 text-sm text-gray-500">Keep your details up to date.</p>
      </div>

      <div className="px-6 py-4 space-y-6 border-t border-gray-200">
        <h2 className="text-lg font-medium text-gray-900">Personal Details</h2>
        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
                <FormField label="Full Name" id="fullName" value={formData.fullName} onChange={handleChange} placeholder="Jane Doe" required />
            </div>
            <FormField label="Age" id="age" value={formData.age} onChange={handleChange} placeholder="30" type="number" required />
            <FormField label="Suburb" id="suburb" value={formData.suburb} onChange={handleChange} placeholder="Sandton" required />
        </div>

        <h2 className="text-lg font-medium text-gray-900 pt-6 border-t border-gray-200/50">Emergency Contacts</h2>
        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
            <FormField label="Contact 1 Phone Number" id="emergencyContact1" value={formData.emergencyContact1} onChange={handleChange} placeholder="082 123 4567" type="tel" required />
            <FormField label="Contact 2 Phone Number" id="emergencyContact2" value={formData.emergencyContact2} onChange={handleChange} placeholder="083 765 4321" type="tel" />
        </div>
        
        <h2 className="text-lg font-medium text-gray-900 pt-6 border-t border-gray-200/50">Medical Details</h2>
        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
            <FormField label="Medical Aid Scheme" id="medicalAidScheme" value={formData.medicalAidScheme} onChange={handleChange} placeholder="Discovery" />
            <FormField label="Medical Aid Number" id="medicalAidNumber" value={formData.medicalAidNumber} onChange={handleChange} placeholder="123456789" />
            <div className="sm:col-span-2">
                <FormField label="Blood Type" id="bloodType" value={formData.bloodType} onChange={handleChange} as="select" />
            </div>
            <div className="sm:col-span-2">
                <FormField label="Allergies" id="allergies" value={formData.allergies} onChange={handleChange} placeholder="e.g., Penicillin, Peanuts" as="textarea" />
            </div>
        </div>
      </div>
      
      <div className="px-4 py-3 bg-gray-50 text-right sm:px-6 flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          Save Information
        </button>
      </div>
    </form>
  );
};

export default ProfileForm;
