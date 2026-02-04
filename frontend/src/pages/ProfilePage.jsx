import { useState, useEffect } from 'react';
import { userAPI } from '../services/api';
import { getUser, setUser as saveUser } from '../utils/auth';
import { validateEmail, validateRequired } from '../utils/validation';
import DashboardLayout from '../components/DashboardLayout';
import Alert from '../components/Alert';
import LoadingSpinner from '../components/LoadingSpinner';

const ProfilePage = () => {
  const [user, setUser] = useState(getUser());
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || ''
      });
    }
  }, [user]);

  const validate = () => {
    const newErrors = {};
    
    if (!validateRequired(formData.name)) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setIsLoading(true);
    
    try {
      const response = await userAPI.updateProfile(formData);
      const updatedUser = response.data.data.user;
      
      saveUser(updatedUser);
      setUser(updatedUser);
      setIsEditing(false);
      
      setAlert({ type: 'success', message: 'Profile updated successfully!' });
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update profile';
      setAlert({ type: 'error', message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user.name || '',
      email: user.email || ''
    });
    setErrors({});
    setIsEditing(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-3xl">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground mt-1">Manage your account settings</p>
        </div>

        <Alert type={alert?.type} message={alert?.message} onClose={() => setAlert(null)} />

        {/* Profile Card */}
        <div className="card">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-white text-3xl font-bold">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-foreground">{user?.name}</h2>
                <p className="text-muted-foreground">{user?.email}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Member since {new Date(user?.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </p>
              </div>
            </div>
            {!isEditing && (
              <button onClick={() => setIsEditing(true)} className="btn-secondary">
                Edit Profile
              </button>
            )}
          </div>

          {isEditing ? (
            <form onSubmit={handleSubmit} className="space-y-5 pt-6 border-t border-border">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`input-field ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
                  disabled={isLoading}
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`input-field ${errors.email ? 'border-red-500 focus:ring-red-500' : ''}`}
                  disabled={isLoading}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              <div className="flex gap-3 pt-4">
                <button type="submit" className="btn-primary" disabled={isLoading}>
                  {isLoading ? <LoadingSpinner size="small" /> : 'Save Changes'}
                </button>
                <button type="button" onClick={handleCancel} className="btn-secondary" disabled={isLoading}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="pt-6 border-t border-border space-y-4">
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Full Name</label>
                <p className="text-foreground font-medium">{user?.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Email Address</label>
                <p className="text-foreground font-medium">{user?.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Account ID</label>
                <p className="text-foreground font-mono text-sm">{user?.id}</p>
              </div>
            </div>
          )}
        </div>

        {/* Account Stats */}
        <div className="card">
          <h3 className="text-lg font-semibold text-foreground mb-4">Account Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Account Status</p>
              <p className="text-foreground font-semibold">Active</p>
            </div>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Account Type</p>
              <p className="text-foreground font-semibold">Free Plan</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProfilePage;
