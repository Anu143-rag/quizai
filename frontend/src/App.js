import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import QuizScreen from './components/QuizScreen';
import SocialHubScreen from './components/SocialHubScreen';
import DashboardScreen from './components/DashboardScreen';
import GameModeScreen from './components/GameModeScreen';
import CategoryScreen from './components/CategoryScreen';
import LobbyScreen from './components/LobbyScreen';
import MatchAnalysisScreen from './components/MatchAnalysisScreen';
import ProfileScreen from './components/ProfileScreen';
import LoginScreen from './components/LoginScreen';
import LeaderboardScreen from './components/LeaderboardScreen';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<QuizScreen />} />
          <Route path="/social" element={<SocialHubScreen />} />
          <Route path="/dashboard" element={<DashboardScreen />} />
          <Route path="/gamemode" element={<GameModeScreen />} />
          <Route path="/categories" element={<CategoryScreen />} />
          <Route path="/lobby" element={<LobbyScreen />} />
          <Route path="/analysis" element={<MatchAnalysisScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/leaderboard" element={<LeaderboardScreen />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
