// src/App.tsx
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import YoComptaAI from './components/YoComptaAI'; 

function Home() {
  return (
    <div>
      <h1>Home Page</h1>
      <Link to="/yocompta">Go to YoComptaAI</Link>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/yocompta" element={<YoComptaAI />} />
        {/* Add other routes here */}
      </Routes>
    </Router>
  );
}

export default App;