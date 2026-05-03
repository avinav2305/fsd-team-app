import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function ViewMembers() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/members')
      .then(res => { setMembers(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={{ textAlign: 'center', marginTop: '120px', color: '#444', fontSize: '14px' }}>
      Loading members...
    </div>
  );

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '48px 24px' }}>
      <div style={{ marginBottom: '48px' }}>
        <p style={{ fontSize: '11px', letterSpacing: '3px', color: '#00e5ff', marginBottom: '12px', fontWeight: '600' }}>OUR TEAM</p>
        <h2 style={{ fontSize: '40px', fontWeight: '800', letterSpacing: '-1px', marginBottom: '8px' }}>Meet the Members</h2>
        <p style={{ color: '#444', fontSize: '14px' }}>{members.length} members · Full Stack Dev Group</p>
      </div>

      {members.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '80px' }}>
          <p style={{ color: '#333', fontSize: '16px', marginBottom: '16px' }}>No members yet.</p>
          <button onClick={() => navigate('/add')} style={{
            padding: '12px 24px', background: 'linear-gradient(135deg, #00e5ff, #7b61ff)',
            border: 'none', borderRadius: '8px', color: '#000', fontWeight: '700', fontSize: '13px'
          }}>Add First Member</button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          {members.map(member => (
            <div key={member._id} style={{
              backgroundColor: '#111',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid #1a1a1a',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.border = '1px solid #2a2a2a';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.4)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.border = '1px solid #1a1a1a';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                <img
                  src={member.image ? `http://localhost:5000/uploads/${member.image}` : `https://ui-avatars.com/api/?name=${member.name}&background=1a1a1a&color=00e5ff&size=200`}
                  alt={member.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  height: '60px',
                  background: 'linear-gradient(transparent, #111)',
                }} />
              </div>

              <div style={{ padding: '20px' }}>
                <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '4px' }}>{member.name}</h3>
                <p style={{ color: '#555', fontSize: '12px', marginBottom: '16px' }}>{member.degree} · Year {member.year} · Roll {member.roll}</p>
                
                <button onClick={async (e) => {
                  e.stopPropagation();
                  if (window.confirm('Delete this member?')) {
                    await axios.delete(`http://localhost:5000/api/members/${member._id}`);
                    setMembers(members.filter(m => m._id !== member._id));
                  }
                }} style={{
                  width: '100%', padding: '10px',
                  backgroundColor: 'transparent',
                  border: '1px solid rgba(255,50,50,0.2)',
                  color: '#ff4444', borderRadius: '8px',
                  fontSize: '12px', fontWeight: '600',
                  letterSpacing: '0.5px', marginBottom: '8px',
                }}>DELETE ×</button>

                <button onClick={() => navigate(`/member/${member._id}`)} style={{
                  width: '100%', padding: '10px',
                  background: 'linear-gradient(135deg, rgba(0,229,255,0.1), rgba(123,97,255,0.1))',
                  border: '1px solid rgba(0,229,255,0.2)',
                  color: '#00e5ff', borderRadius: '8px',
                  fontSize: '12px', fontWeight: '600', letterSpacing: '0.5px',
                }}>VIEW PROFILE →</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}