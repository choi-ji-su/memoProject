import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    // 백엔드 API 호출
    fetch('/api/test')
    .then(response => response.json())
    .then(data => setMessage(data.message))
    .catch(error => console.error('Error:', error));
  }, []); // 컴포넌트가 처음 렌더링 될 때 한번만 실행

  return (
    <div className="App">
      <header className="App-header">
        <p>{message ? message : '백엔드에 연결 중...'}</p>
      </header>
    </div>
  );
}

export default App;
