

import React from 'react';

function Content() {
 
  const contentStyle = {
    padding: '50px 20px',
    textAlign: 'center', 
    backgroundColor: '#f4f4f4', 
    minHeight: '400px' 
  };

  return (
    <div style={contentStyle}>
      This is Main Content
    </div>
  );
}

export default Content;