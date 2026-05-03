import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

export default function MemberDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/members/${id}`)
      .then(res => { setMember(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '120px', color: '#444', fontSize: '14px' }}>Loading...</div>;
  if (!member) return <div style={{ textAlign: 'center', marginTop: '120px', color: '#444' }}>Member not found.</div>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '48px 24px' }}>
      <button onClick={() => navigate('/view')} style={{
        marginBottom: '32px', background: 'none',
        border: '1px solid #1f1f1f', color: '#555',
        padding: '8px 16px', borderRadius: '8px', fontSize: '12px',
        letterSpacing: '0.5px',
      }}>← BACK</button>

      <div style={{ backgroundColor: '#0f0f0f', borderRadius: '20px', overflow: 'hidden', border: '1px solid #1a1a1a' }}>
        
        {/* Hero Image */}
        <div style={{ position: 'relative', height: '320px' }}>
          <img
            src={member.image ? `http://localhost:5000/uploads/${member.image}` : `https://ui-avatars.com/api/?name=${member.name}&background=111&color=00e5ff&size=400`}
            alt={member.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, transparent 40%, #0f0f0f 100%)',
          }} />
          <div style={{ position: 'absolute', bottom: '24px', left: '32px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: '800', letterSpacing: '-1px', marginBottom: '4px' }}>{member.name}</h2>
            <p style={{ color: '#888', fontSize: '14px' }}>{member.degree} · Year {member.year}</p>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '32px' }}>

          {/* Top badges */}
          <div style={{ display: 'flex', gap: '10px', marginBottom: '32px', flexWrap: 'wrap' }}>
            {[member.roll && `Roll: ${member.roll}`, member.degree, `Year ${member.year}`].filter(Boolean).map(tag => (
              <span key={tag} style={{
                padding: '6px 14px', borderRadius: '20px', fontSize: '11px',
                fontWeight: '600', letterSpacing: '0.5px',
                backgroundColor: 'rgba(0,229,255,0.08)',
                border: '1px solid rgba(0,229,255,0.15)',
                color: '#00e5ff',
              }}>{tag}</span>
            ))}
          </div>

          {/* Info grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            {[
              { label: 'PROJECT', value: member.project },
              { label: 'CERTIFICATE', value: member.certificate },
              { label: 'INTERNSHIP', value: member.internship },
              { label: 'HOBBIES', value: member.hobbies },
            ].filter(i => i.value).map(item => (
              <div key={item.label} style={{
                backgroundColor: '#141414', padding: '20px',
                borderRadius: '12px', border: '1px solid #1f1f1f',
              }}>
                <p style={{ fontSize: '10px', color: '#444', letterSpacing: '2px', marginBottom: '8px', fontWeight: '600' }}>{item.label}</p>
                <p style={{ fontSize: '14px', color: '#ccc', lineHeight: 1.5 }}>{item.value}</p>
              </div>
            ))}
          </div>

          {/* About Aim - full width */}
          {member.aboutAim && (
            <div style={{
              backgroundColor: '#141414', padding: '20px',
              borderRadius: '12px', border: '1px solid #1f1f1f',
            }}>
              <p style={{ fontSize: '10px', color: '#444', letterSpacing: '2px', marginBottom: '8px', fontWeight: '600' }}>ABOUT & AIM</p>
              <p style={{ fontSize: '14px', color: '#ccc', lineHeight: 1.7 }}>{member.aboutAim}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}