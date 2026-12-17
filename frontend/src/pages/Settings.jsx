import { useState, useRef } from 'react';
import { FiCamera, FiCheckCircle } from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { updateUserProfile, uploadUserProfileImage } from '../services/userService';

export default function Settings() {
  const { user, updateUser } = useAuth();
  const fileInputRef = useRef(null);

  const [name, setName] = useState(user?.name || '');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    if (name.trim().length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }
    setSaving(true);
    try {
      const updated = await updateUserProfile(name.trim());
      updateUser(updated);
      setMessage('Profile updated successfully.');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessage('');
    setError('');
    setUploading(true);
    try {
      const updated = await uploadUserProfileImage(file);
      updateUser(updated);
      setMessage('Profile image updated.');
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <DashboardLayout title="Settings">
      <div className="max-w-3xl mx-auto space-y-6">
        {message && (
          <div className="p-3.5 rounded-xl bg-success/15 border border-success/40 text-xs text-success flex items-center gap-2">
            <FiCheckCircle className="w-4 h-4 shrink-0" />
            <span>{message}</span>
          </div>
        )}
        {error && (
          <div className="p-3.5 rounded-xl bg-error/15 border border-error/40 text-xs text-error">
            {error}
          </div>
        )}

        {/* Profile Image & Info */}
        <div className="p-6 rounded-2xl bg-card-background border border-outline-variant space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-primary-purple to-secondary-blue flex items-center justify-center text-xl font-bold text-white overflow-hidden shrink-0">
              {user?.profileImage ? (
                <img src={user.profileImage} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                user?.name?.slice(0, 2).toUpperCase() || 'PA'
              )}
            </div>
            <div>
              <h2 className="text-base font-semibold text-main-text">{user?.name}</h2>
              <p className="text-xs text-secondary-text">{user?.email}</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={handleImageChange}
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="mt-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-surface-container-high border border-outline text-xs font-medium text-main-text hover:border-primary-purple/60 disabled:opacity-50"
              >
                <FiCamera className="w-3.5 h-3.5" />
                {uploading ? 'Uploading...' : 'Change Avatar'}
              </button>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4 pt-4 border-t border-outline-variant">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-secondary-text mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline text-sm text-main-text focus:outline-none focus:border-primary-purple"
                />
              </div>
              <div>
                <label className="block text-xs text-secondary-text mb-1">Email</label>
                <input
                  type="email"
                  disabled
                  value={user?.email || ''}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline text-sm text-secondary-text opacity-70"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 rounded-xl bg-primary-purple text-white text-sm font-semibold hover:opacity-90 disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                onClick={() => setName(user?.name || '')}
                className="px-4 py-2.5 rounded-xl bg-surface-container-high text-xs font-medium text-secondary-text hover:text-main-text"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Account Details */}
        <div className="p-6 rounded-2xl bg-card-background border border-outline-variant space-y-3">
          <h2 className="text-base font-semibold text-main-text">Account Overview</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3 rounded-xl bg-surface-container-high">
              <span className="text-secondary-text block">Auth Provider</span>
              <span className="text-main-text font-semibold capitalize mt-1 block">{user?.authProvider || 'local'}</span>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-high">
              <span className="text-secondary-text block">Available Credits</span>
              <span className="text-primary-purple font-semibold mt-1 block">{user?.credits ?? 0} Credits</span>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-high">
              <span className="text-secondary-text block">Role</span>
              <span className="text-main-text font-semibold capitalize mt-1 block">{user?.role || 'user'}</span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
