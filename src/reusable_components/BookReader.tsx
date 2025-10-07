import { useState } from 'react';

interface BookReaderProps {
  filePath: string;
  title: string;
  onClose: () => void;
}

const BookReader = ({ filePath, title, onClose }: BookReaderProps) => {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100vw', height: '100vh',
        backgroundColor: 'rgba(0,0,0,0.75)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '80%',
          height: '90%',
          backgroundColor: '#1e1f23',
          borderRadius: '8px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '10px 15px',
          backgroundColor: '#2c2f36',
          color: '#32a852',
        }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{
            background: 'none',
            border: 'none',
            color: '#32a852',
            fontSize: '20px',
            cursor: 'pointer'
          }}>✕</button>
        </div>
        <iframe
          src={filePath}
          style={{ flex: 1, width: '100%', border: 'none' }}
          title={title}
        />
      </div>
    </div>
  );
};

export default BookReader;
