import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import Home from './pages/Home';
import Programme from './pages/Programme';
import Exercices from './pages/Exercices';
import ExerciceDetail from './pages/ExerciceDetail';
import Tutos from './pages/Tutos';
import Nutrition from './pages/Nutrition';
import Progression from './pages/Progression';
import Motivation from './pages/Motivation';
import Astuces from './pages/Astuces';
import AstuceDetail from './pages/AstuceDetail';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programme" element={<Programme />} />
          <Route path="/exercices" element={<Exercices />} />
          <Route path="/exercices/:id" element={<ExerciceDetail />} />
          <Route path="/tutos" element={<Tutos />} />
          <Route path="/nutrition" element={<Nutrition />} />
          <Route path="/progression" element={<Progression />} />
          <Route path="/motivation" element={<Motivation />} />
          <Route path="/astuces" element={<Astuces />} />
          <Route path="/astuces/:id" element={<AstuceDetail />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
