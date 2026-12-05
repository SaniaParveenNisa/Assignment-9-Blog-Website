import { useState } from 'react'

import { useNavigate } from 'react-router-dom'

import {
  FaSearch,
  FaLaptopCode
} from 'react-icons/fa'

import { useBlogs } from '../context/BlogContext'

import BlogList from '../components/BlogList'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'

import {
  Page,
  Surface
} from '../styles/Layout'

import {
  Hero,
  SearchStrip
} from '../styles/Components'

export default function Home() {

  const {
    blogs,
    loading,
    error,
    refreshBlogs,
    removeBlog
  } = useBlogs()

  const [term, setTerm] = useState('')

  const navigate = useNavigate()

  const handleDelete = async (id) => {

    if (!window.confirm(
      'Are you sure you want to delete this blog?'
    )) return

    try {

      await removeBlog(id)

    } catch {

      alert(
        'Could not delete the blog. Please try again.'
      )

    }

  }

  const submit = (e) => {

    e.preventDefault()

    navigate(
      `/search?q=${encodeURIComponent(term.trim())}`
    )

  }

  return (

    <Page>

      <Surface>

        {/* Hero Section */}

        <Hero>

          <div>

            <h1>
              Welcome to
              <br />
              Our <span>Blog!</span>
            </h1>

            <p>
              Discover, Read and Share Amazing Ideas ♡
            </p>

          </div>

          <div className="hero-art">
            <FaLaptopCode />
          </div>

        </Hero>

        <div style={{ padding: '0 28px 30px' }}>

          {/* Search */}

          <SearchStrip onSubmit={submit}>

            <input
              value={term}
              onChange={e => setTerm(e.target.value)}
              placeholder="Search blogs by keyword..."
              aria-label="Search blogs by keyword"
            />

            <button aria-label="Search">
              <FaSearch />
            </button>

          </SearchStrip>

          {/* Blog States */}

          {loading ? (

            <LoadingState />

          ) : error ? (

            <ErrorState
              message={error}
              onRetry={refreshBlogs}
            />

          ) : blogs.length === 0 ? (

            <EmptyState />

          ) : (

            <BlogList
              blogs={blogs}
              onDelete={handleDelete}
            />

          )}

        </div>

      </Surface>

    </Page>

  )

}