import { Routes, Route } from 'react-router-dom'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css'
import Layout from './components/Layout';
import Homepage from './pages/homepage';
import TrendingNews from './pages/trending';
import Gallery from './pages/gallery';
import About from './pages/about';
// import NewsArticlePage from './pages/id/pages.jsx'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Homepage /> },
      { path: "/trending", element: <TrendingNews /> },
      { path: "/gallery", element: <Gallery /> },
      { path: "/about", element: <About /> },
      // { path: "/trending/:id", element: <NewsArticlePage /> }
    ]
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App
