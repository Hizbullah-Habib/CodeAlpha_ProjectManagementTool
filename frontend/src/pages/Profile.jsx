import React, { useEffect, useState, useContext } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';

const Profile = () => {
  const { user: authUser } = useContext(AuthContext);
  const [profileData, setProfileData] = useState(authUser || null);
  const [loading, setLoading] = useState(!authUser);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await API.get('/users/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProfileData(res.data.user || res.data);
      } catch (err) {
        console.error('Error fetching profile:', err);
      } finally {
        setLoading(false);
      }
    };

    if (!authUser) {
      fetchProfile();
    }
  }, [authUser]);

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Loading profile...</div>;
  }

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f3f4f6' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Navbar />
        <main style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', maxWidth: '400px', border: '1px solid #e5e7eb' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px', color: '#1f2937' }}>User Profile</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p style={{ color: '#374151', margin: 0 }}><strong>Username:</strong> {profileData?.username || 'N/A'}</p>
              <p style={{ color: '#374151', margin: 0 }}><strong>Email:</strong> {profileData?.email || 'N/A'}</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profile;