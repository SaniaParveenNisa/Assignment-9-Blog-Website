import {
  useMemo,
  useState
} from 'react'

import {
  Link,
  useSearchParams
} from 'react-router-dom'

import {
  FaSearch,
  FaArrowLeft
} from 'react-icons/fa'

import { useBlogs } from '../context/BlogContext'

import BlogList from '../components/BlogList'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'

import {
  Page,
  Surface,
  OutlineButton
} from '../styles/Layout'

import {
  SearchStrip
} from '../styles/Components'

export default function SearchResults() {

  const [params, setParams] = useSearchParams()

  const [term, setTerm] = useState(
    params.get('q') || ''
  )

  const {
    blogs,
    loading,
    error,
    refreshBlogs,
    removeBlog
  } = useBlogs()

  // Filter blogs

  const results = useMemo(() => {

    const query = (
      params.get('q') || ''
    ).trim().toLowerCase()

    if (!query) return blogs

    return blogs.filter(blog => {

      return `${blog.title} ${blog.content} ${blog.category || ''}`
        .toLowerCase()
        .includes(query)

    })

  }, [blogs, params])

  // Search submit

  const submit = (e) => {

    e.preventDefault()

    setParams({
      q: term.trim()
    })

  }

  // Delete blog

  const remove = async (id) => {

    if (!window.confirm('Delete this blog?')) {
      return
    }

    try {

      await removeBlog(id)

    } catch {

      alert('Could not delete blog.')

    }

  }

  return (

    <Page>

      <Surface style={{ padding: '28px' }}>

        <h2 style={{
          fontFamily: 'Poppins',
          margin: '0 0 8px'
        }}>

          <FaSearch />

          &nbsp; Search Results for
          “{params.get('q') || ''}”

        </h2>

        {/* Search Input */}

        <SearchStrip onSubmit={submit}>

          <input
            value={term}
            onChange={e => setTerm(e.target.value)}
            placeholder="Search blogs by keyword..."
          />

          <button aria-label="Search">
            <FaSearch />
          </button>

        </SearchStrip>

        {/* Results */}

        {loading ? (

          <LoadingState />

        ) : error ? (

          <ErrorState
            message={error}
            onRetry={refreshBlogs}
          />

        ) : results.length ? (

          <BlogList
            blogs={results}
            onDelete={remove}
          />

        ) : (

          <EmptyState search />

        )}

        {/* Back Button */}

        <div style={{ marginTop: 22 }}>

          <Link to="/">

            <OutlineButton>
              <FaArrowLeft />
              &nbsp; Back to All Blogs
            </OutlineButton>

          </Link>

        </div>

      </Surface>

    </Page>

  )

}