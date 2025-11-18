import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import JobCreationPage from './pages/JobCreationPage';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
// import ChatBot from './components/shared/ChatBot';
import { JobProvider } from './contexts/JobContext';

function App() {
  return (
    <JobProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/create-job" element={<JobCreationPage />} />
            </Routes>
          </main>
          <Footer />
          {/* <ChatBot /> */}
        </div>
      </Router>
    </JobProvider>
  );
}

export default App;