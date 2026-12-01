import Sidebar from '../components/layout/Sidebar.jsx';
import Header from '../components/layout/Header.jsx';
import './MainLayout.css';

function MainLayout({ children, activePage, onSelectPage }) {
  return (
    <div className="main__layout">
      <Sidebar activeItem={activePage} onSelectItem={onSelectPage} />

      <div className="main__layout-right">
        <Header />

        <main className="main__layout-content">
          {children}
        </main>
      </div>
    </div>
  );
}

export default MainLayout;