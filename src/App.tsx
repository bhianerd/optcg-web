import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import DeckEditor from './components/deck/DeckEditor';
import TestGame from './components/game/TestGame';
import MenuPage from './components/menu/MenuPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect root to menu */}
        <Route path="/" element={<Navigate to="/menu" replace />} />
        
        {/* Main menu */}
        <Route path="/menu" element={<MenuPage />} />
        
        {/* Deck editor */}
        <Route path="/deck-editor" element={<DeckEditor />} />
        
        {/* Game board */}
        <Route path="/game" element={<TestGame />} />
      </Routes>
    </Router>
  );
}

export default App;
