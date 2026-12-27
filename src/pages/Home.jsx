import { Navbar } from '../components/Navbar';
import { Header } from '../components/Header';
import { Content } from '../components/Content';
import './Home.css';

export function Home() {
  return (
    <main className="home">
      <Navbar />
      <div className="home-main">
        <Header />
        <Content />
      </div>
    </main>
  )
}