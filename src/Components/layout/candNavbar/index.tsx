import React from 'react'

const CandNavbar: React.FC = () => {
  return (
    <div
      style={{
        backgroundColor: 'whitesmoke',
        padding: '10px 20px',
        color: 'black',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        height: '50px',
      }}
    >
      <img
        src="/images/logo.webp"
        alt="Candidate Logo"
        className="logo-image"
      />
    </div>
  )
}

export default CandNavbar
