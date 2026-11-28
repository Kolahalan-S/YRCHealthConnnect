import { createBrowserRouter, RouterProvider, Link } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Topics from './pages/Topics';
import TopicDetail from './pages/TopicDetail';
import Learn from './pages/Learn';
import Lifestyle from './pages/Lifestyle';
import Resources from './pages/Resources';
import About from './pages/About';

function NotFound() {
  return (
    <div className="container-site py-24 text-center space-y-4">
      <p className="section-label">404</p>
      <h1 className="font-display text-3xl font-bold text-text-primary">
        Page Not Found
      </h1>
      <p className="text-text-muted max-w-md mx-auto">
        The health module or page you are looking for could not be found.
      </p>
      <div className="pt-2">
        <Link to="/" className="btn-primary">
          Return Home
        </Link>
      </div>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'topics', element: <Topics /> },
      { path: 'topics/:topicId', element: <TopicDetail /> },
      { path: 'learn', element: <Learn /> },
      { path: 'lifestyle', element: <Lifestyle /> },
      { path: 'resources', element: <Resources /> },
      { path: 'about', element: <About /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
