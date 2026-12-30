import { Routes, Route } from 'react-router';
import { Home } from './pages/home/Home';
import { Transactions } from './pages/transactions/Transactions';
import { Savings } from './pages/savings/Savings';
import { Accounts } from './pages/accounts/Accounts';
import { Profile } from './pages/profile/Profile';

function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="/transactions" element={<Transactions />} />
      <Route path="/savings" element={<Savings />} />
      <Route path="/accounts" element={<Accounts />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  )
}

export default App
