import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import HomeSeo from './components/HomeSeo.jsx';
import Home from './pages/Home.jsx';
import ProjectPage from './pages/ProjectPage.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<><HomeSeo /><Home /></>} />
        <Route path="projects/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
