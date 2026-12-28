import { Routes, Route } from 'react-router';
import { Home } from './pages/home/Home';
import { Transactions } from './pages/Transactions';

function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="/transactions" element={<Transactions />} />
    </Routes>
  )
}

export default App
