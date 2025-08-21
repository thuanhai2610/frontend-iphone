// src/app/unauthorized/page.tsx
import Link from 'next/link';

export default function Unauthorized() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundColor: '#f5f5f5',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        maxWidth: '400px',
        width: '100%',
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '48px', color: '#dc2626', marginBottom: '1rem' }}>
          ⚠️
        </div>
        
        <h1 style={{ 
          fontSize: '24px', 
          fontWeight: 'bold', 
          color: '#111', 
          marginBottom: '1rem' 
        }}>
          Không có quyền truy cập
        </h1>
        
        <p style={{ 
          color: '#666', 
          marginBottom: '2rem',
          lineHeight: '1.5' 
        }}>
          Bạn không có quyền truy cập vào trang này. Chỉ admin mới có thể truy cập.
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Link
            href="/"
            style={{
              display: 'block',
              backgroundColor: '#2563eb',
              color: 'white',
              padding: '12px 24px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: '500',
              transition: 'background-color 0.2s'
            }}
          >
            Về trang chủ
          </Link>
          
          <Link
            href="/login"
            style={{
              display: 'block',
              backgroundColor: '#e5e7eb',
              color: '#374151',
              padding: '12px 24px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: '500',
              transition: 'background-color 0.2s'
            }}
          >
            Đăng nhập lại
          </Link>
        </div>
      </div>
    </div>
  );
}