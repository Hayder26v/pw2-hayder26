import React, { useState } from 'react';
import type { User } from '../types';

interface UserFormProps {
  onSubmit: (user: User) => void;
}

const UserForm: React.FC<UserFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<User>({
    firstName: '',
    lastName: '',
    document: '',
    phoneNumber: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.firstName && formData.lastName && formData.document && formData.phoneNumber) {
      if (!/^\d+$/.test(formData.phoneNumber)) {
        alert('Phone number must contain only numbers');
        return;
      }
      onSubmit(formData);
      setFormData({ firstName: '', lastName: '', document: '', phoneNumber: '' });
    } else {
      alert('All fields are mandatory');
    }
  };

  const inputClasses = "w-full bg-secondary-50 border border-secondary-200 rounded-xl py-2.5 px-4 text-secondary-900 leading-tight focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all";
  const labelClasses = "block text-secondary-700 text-xs font-bold mb-2 uppercase tracking-wider";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="firstName" className={labelClasses}>First Name</label>
        <input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} className={inputClasses} type="text" placeholder="John" required />
      </div>
      <div>
        <label htmlFor="lastName" className={labelClasses}>Last Name</label>
        <input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} className={inputClasses} type="text" placeholder="Doe" required />
      </div>
      <div>
        <label htmlFor="document" className={labelClasses}>Document</label>
        <input id="document" name="document" value={formData.document} onChange={handleChange} className={inputClasses} type="text" placeholder="12345678" required />
      </div>
      <div>
        <label htmlFor="phoneNumber" className={labelClasses}>Phone Number</label>
        <input id="phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className={inputClasses} type="text" placeholder="555123456" required pattern="[0-9]+" />
      </div>
      <div className="pt-2">
        <button className="btn-primary w-full" type="submit">
          Register User
        </button>
      </div>
    </form>
  );
};

export default UserForm;
