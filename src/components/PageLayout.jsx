import { Header } from './Header';
import { Navbar } from './Navbar';
import './PageLayout.css';

export function PageLayout({ children, mainClassName = '', mainLabel }) {
  return (
    <div className="page-layout">
      <Navbar />
      <Header />
      <main className={`page-main ${mainClassName}`} aria-label={mainLabel}>
        {children}
      </main>
    </div>
  );
}
