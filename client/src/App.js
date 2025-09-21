// import React, { useState, useEffect } from 'react';
import './App.css';
import SpeechToText from './SpeechToText';


function App() {
  // const [message, setMessage] = useState('');

  // useEffect(() => {
  //   // 백엔드 API 호출
  //   fetch('/api/test')
  //   .then(response => response.json())
  //   .then(data => setMessage(data.message))
  //   .catch(error => console.error('Error:', error));
  // }, []); // 컴포넌트가 처음 렌더링 될 때 한번만 실행

  return (
    <div className="App">
      <header className="App-header">
        <h1>음성 녹음 데모2</h1>
        <SpeechToText />
      </header>
    </div>
  );
}

export default App;
