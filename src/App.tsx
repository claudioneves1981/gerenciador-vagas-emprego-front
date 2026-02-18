import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './components/Auth/Login';
import { Register } from './components/Auth/Register'; 
import { ProtectedRoute } from './components/Auth/ProtectedRoute';
import { VagasList } from './components/Vaga/VagaList';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/vagas" element={<ProtectedRoute><VagasList /></ProtectedRoute>} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;