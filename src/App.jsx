import { Routes, Route } from 'react-router';
import { Home } from './pages/home/Home';
import { Transactions } from './pages/transactions/Transactions';
import { Savings } from './pages/Savings';

function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="/transactions" element={<Transactions />} />
      <Route path="/savings" element={<Savings />} />
    </Routes>
  )
}

export default App
