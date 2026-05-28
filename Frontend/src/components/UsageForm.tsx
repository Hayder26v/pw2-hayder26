import React, { useState } from 'react';
import type { User, UsageRecord, Application } from '../types';

interface UsageFormProps {
  users: User[];
  applications: Application[];
  onSubmit: (record: UsageRecord) => void;
}

const UsageForm: React.FC<UsageFormProps> = ({
  users,
  applications,
  onSubmit
}) => {

  const [formData, setFormData] = useState<UsageRecord>({
    userId: '',
    applicationId: '',
    days: 0,
    hours: 0,
    minutes: 0,
    usagePeriod: 'Morning',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {

    const { name, value } = e.target;

    const val =
      name === 'days' ||
      name === 'hours' ||
      name === 'minutes'
        ? parseInt(value)
        : value;

    setFormData({
      ...formData,
      [name]: val
    });
  };

  const handleSubmit = (e: React.FormEvent) => {

    e.preventDefault();

    console.log(formData);

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>

      <div>
        <label>User</label>

        <select
          name="userId"
          value={formData.userId}
          onChange={handleChange}
        >
          <option value="">Select User</option>

          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.firstName} {u.lastName}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Application</label>

        <select
          name="applicationId"
          value={formData.applicationId}
          onChange={handleChange}
        >
          <option value="">Select Application</option>

          {applications.map((app) => (
            <option key={app.id} value={app.id}>
              {app.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Days</label>

        <input
          type="number"
          name="days"
          value={formData.days}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Hours</label>

        <input
          type="number"
          name="hours"
          value={formData.hours}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Minutes</label>

        <input
          type="number"
          name="minutes"
          value={formData.minutes}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Usage Period</label>

        <select
          name="usagePeriod"
          value={formData.usagePeriod}
          onChange={handleChange}
        >
          <option value="Morning">Morning</option>
          <option value="Afternoon">Afternoon</option>
          <option value="Night">Night</option>
        </select>
      </div>

      <button type="submit">
        Register Usage
      </button>

    </form>
  );
};

export default UsageForm;