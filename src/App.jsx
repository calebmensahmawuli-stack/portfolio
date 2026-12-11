import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import HomeSeo from './components/HomeSeo.jsx';
import Home from './pages/Home.jsx';
import ProjectPage from './pages/ProjectPage.jsx';
import Journal from './pages/Journal.jsx';
import PostPage from './pages/PostPage.jsx';
import Roadmap from './pages/Roadmap.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<><HomeSeo /><Home /></>} />
        <Route path="projects/:slug" element={<ProjectPage />} />
        <Route path="journal" element={<Journal />} />
        <Route path="journal/:slug" element={<PostPage />} />
        <Route path="roadmap" element={<Roadmap />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
