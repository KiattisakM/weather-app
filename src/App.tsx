import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { Search } from './pages/Search';
import { LocationDetail } from './pages/LocationDetail';
import { Settings } from './pages/Settings';
import { Favorites } from './pages/Favorites';
import { ROUTES } from './utils/constants';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        <Layout>
          <Routes>
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route path={ROUTES.SEARCH} element={<Search />} />
            <Route path={`${ROUTES.LOCATION}/:id`} element={<LocationDetail />} />
            <Route path={ROUTES.SETTINGS} element={<Settings />} />
            <Route path={ROUTES.FAVORITES} element={<Favorites />} />
          </Routes>
        </Layout>
      </div>
    </Router>
  );
}

export default App;
