import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import Layout from './components/layout/Layout';
import LandingPage from './pages/LandingPage';
import StatePage from './pages/StatePage';
import CommunityPage from './pages/CommunityPage';

function App() {
  return (
    <Router>
      <Toaster position="top-center" richColors />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/state/:stateId" element={<StatePage />} />
          <Route path="/state/:stateId/:communityId" element={<CommunityPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
