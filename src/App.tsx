import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import WelcomeScreen from './components/WelcomeScreen';
import MenuScreen from './components/MenuScreen';
import PaymentScreen from './components/PaymentScreen';
import './App.css';

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<WelcomeScreen />} />
            <Route path="/menu" element={<MenuScreen />} />
            <Route path="/payment" element={<PaymentScreen />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
};

export default App;
