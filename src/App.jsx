import { Routes, Route } from 'react-router-dom'

import { BlogProvider } from './context/BlogContext'

import Header from './components/Header'

import Home from './pages/Home'
import BlogForm from './pages/BlogForm'
import BlogDetails from './pages/BlogDetails'
import SearchResults from './pages/SearchResults'
import NotFound from './pages/NotFound'

import { AppShell } from './styles/Layout'

export default function App() {
  return (
    <BlogProvider>
      <AppShell>

        <Header />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/add" element={<BlogForm />} />

          <Route path="/edit/:id" element={<BlogForm />} />

          <Route path="/blog/:id" element={<BlogDetails />} />

          <Route path="/search" element={<SearchResults />} />

          <Route path="*" element={<NotFound />} />
        </Routes>

      </AppShell>
    </BlogProvider>
  )
}