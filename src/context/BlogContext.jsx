import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from 'react'

import {
  getBlogs,
  createBlog,
  updateBlog,
  deleteBlog
} from '../api/blogApi'

const BlogContext = createContext(null)

export function BlogProvider({ children }) {

  const [blogs, setBlogs] = useState([])

  const [loading, setLoading] = useState(true)

  const [error, setError] = useState('')

  const refreshBlogs = useCallback(async () => {

    setLoading(true)
    setError('')

    try {

      const response = await getBlogs()

      setBlogs(response.data)

    } catch (err) {

      setError(
        'Something went wrong. Please check that JSON Server is running, then try again.'
      )

    } finally {

      setLoading(false)

    }

  }, [])

  useEffect(() => {
    refreshBlogs()
  }, [refreshBlogs])

  // CREATE
  const addBlog = async (blog) => {

    const response = await createBlog(blog)

    setBlogs(current => [
      response.data,
      ...current
    ])

    return response.data
  }

  // UPDATE
  const editBlog = async (id, blog) => {

    const response = await updateBlog(id, blog)

    setBlogs(current =>
      current.map(item =>
        String(item.id) === String(id)
          ? response.data
          : item
      )
    )

    return response.data
  }

  // DELETE
  const removeBlog = async (id) => {

    await deleteBlog(id)

    setBlogs(current =>
      current.filter(
        item => String(item.id) !== String(id)
      )
    )

  }

  return (
    <BlogContext.Provider
      value={{
        blogs,
        loading,
        error,
        refreshBlogs,
        addBlog,
        editBlog,
        removeBlog
      }}
    >
      {children}
    </BlogContext.Provider>
  )

}

export const useBlogs = () => {

  const value = useContext(BlogContext)

  if (!value) {
    throw new Error(
      'useBlogs must be used inside BlogProvider'
    )
  }

  return value
}