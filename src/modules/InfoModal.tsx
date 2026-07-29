import React from 'react'

const InfoModal = () => {
  return (
    <div>
      <div
        // className="tech-header"
        style={{
          display: 'flex',
          flexDirection: 'column',
          textAlign: 'left',
          padding: 1,
        }}
      >
        <h3 style={{ marginBottom: 0, marginTop: 12 }}>
          You need to fill below details to proceed :
        </h3>
        <ul style={{ paddingLeft: 20 }}>
          <li>In email '@' is missing</li>
          <li>Phone number should contain 10 digits</li>
          <li>Need to select correct option in question number 12</li>
        </ul>
      </div>
    </div>
  )
}

export default InfoModal
