import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AddMember() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', roll: '', year: '', degree: '',
    project: '', hobbies: '', certificate: '',
    internship: '', aboutAim: ''
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.roll || !form.year || !form.degree) {
      alert('Please fill all required fields');
      return;
    }
    setLoading(true);
    const formData = new FormData();
    Object.keys(form).forEach(key => formData.append(key, form[key]));
    if (image) formData.append('image', image);
    try {
      await axios.post('http://localhost:5000/api/members', formData);
      navigate('/view');
    } catch (err) {
      alert('Error adding member');
    }
    setLoading(false);
  };

  const inputStyle = {
    width: '100%', padding: '12px 16px',
    backgroundColor: '#111', border: '1px solid #1f1f1f',
    borderRadius: '10px', color: '#fff', fontSize: '14px',
    outline: 'none', transition: 'border 0.2s',
    fontFamily: 'Inter, sans-serif',
  };

  const labelStyle = {
    fontSize: '11px', color: '#444', fontWeight: '600',
    marginBottom: '8px', display: 'block', letterSpacing: '1.5px',
  };

  const fields = [
    { label: 'FULL NAME', name: 'name', required: true },
    { label: 'ROLL NUMBER', name: 'roll', required: true },
    { label: 'YEAR', name: 'year', required: true },
    { label: 'DEGREE', name: 'degree', required: true },
    { label: 'PROJECT', name: 'project' },
    { label: 'CERTIFICATE', name: 'certificate' },
    { label: 'INTERNSHIP', name: 'internship' },
  ];

  return (
    <div style={{ maxWidth: '640px', margin: '0 auto', padding: '48px 24px' }}>
      
      <p style={{ fontSize: '11px', letterSpacing: '3px', color: '#00e5ff', marginBottom: '12px', fontWeight: '600' }}>NEW MEMBER</p>
      <h2 style={{ fontSize: '36px', fontWeight: '800', letterSpacing: '-1px', marginBottom: '8px' }}>Add to Team</h2>
      <p style={{ color: '#444', fontSize: '14px', marginBottom: '40px' }}>Fill in the details below</p>

      <form onSubmit={handleSubmit}>

        {/* Image upload */}
        <div style={{ marginBottom: '32px', textAlign: 'center' }}>
          <div style={{
            width: '120px', height: '120px', borderRadius: '50%',
            margin: '0 auto 16px',
            backgroundColor: '#111', border: '2px dashed #2a2a2a',
            overflow: 'hidden', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
            onClick={() => document.getElementById('imgInput').click()}
          >
            {preview
              ? <img src={preview} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : <span style={{ color: '#333', fontSize: '28px' }}>+</span>
            }
          </div>
          <input id="imgInput" type="file" accept="image/*" onChange={handleImage} style={{ display: 'none' }} />
          <p style={{ color: '#444', fontSize: '12px' }}>Click to upload photo</p>
        </div>

        {/* Grid fields */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          {fields.map(field => (
            <div key={field.name} style={{ gridColumn: field.name === 'name' ? 'span 2' : 'span 1' }}>
              <label style={labelStyle}>{field.label} {field.required && <span style={{ color: '#00e5ff' }}>*</span>}</label>
              <input
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                style={inputStyle}
                placeholder={field.label.toLowerCase()}
                onFocus={e => e.target.style.borderColor = '#00e5ff'}
                onBlur={e => e.target.style.borderColor = '#1f1f1f'}
              />
            </div>
          ))}
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={labelStyle}>HOBBIES</label>
          <textarea name="hobbies" value={form.hobbies} onChange={handleChange}
            style={{ ...inputStyle, height: '80px', resize: 'vertical' }}
            placeholder="your hobbies"
            onFocus={e => e.target.style.borderColor = '#00e5ff'}
            onBlur={e => e.target.style.borderColor = '#1f1f1f'}
          />
        </div>

        <div style={{ marginBottom: '32px' }}>
          <label style={labelStyle}>ABOUT & AIM</label>
          <textarea name="aboutAim" value={form.aboutAim} onChange={handleChange}
            style={{ ...inputStyle, height: '100px', resize: 'vertical' }}
            placeholder="your goals and aim"
            onFocus={e => e.target.style.borderColor = '#00e5ff'}
            onBlur={e => e.target.style.borderColor = '#1f1f1f'}
          />
        </div>

        <button type="submit" disabled={loading} style={{
          width: '100%', padding: '16px',
          background: loading ? '#1a1a1a' : 'linear-gradient(135deg, #00e5ff, #7b61ff)',
          color: loading ? '#444' : '#000',
          border: 'none', borderRadius: '12px',
          fontSize: '14px', fontWeight: '800',
          letterSpacing: '1px',
        }}>
          {loading ? 'ADDING...' : 'ADD MEMBER →'}
        </button>
      </form>
    </div>
  );
}