
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState
} from 'react';

import {
  getBlogs,
  createBlog,
  updateBlog,
  deleteBlog
} from '../api/blogApi';

const BlogContext = createContext(null);

export function BlogProvider({ children }) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // READ ALL BLOGS
  const refreshBlogs = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await getBlogs();

      setBlogs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Fetch blogs error:', err);
      setError(
        'Something went wrong. Please check your API connection.'
      );
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshBlogs();
  }, [refreshBlogs]);

  // CREATE BLOG
  const addBlog = async (blog) => {
    const newBlog = await createBlog(blog);

    setBlogs(current => [
      newBlog,
      ...current
    ]);

    return newBlog;
  };

  // UPDATE BLOG
  const editBlog = async (id, blog) => {
    const updatedBlog = await updateBlog(id, blog);

    setBlogs(current =>
      current.map(item =>
        String(item.id) === String(id)
          ? updatedBlog
          : item
      )
    );

    return updatedBlog;
  };

  // DELETE BLOG
  const removeBlog = async (id) => {
    await deleteBlog(id);

    setBlogs(current =>
      current.filter(
        item => String(item.id) !== String(id)
      )
    );
  };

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
  );
}

export const useBlogs = () => {
  const value = useContext(BlogContext);

  if (!value) {
    throw new Error(
      'useBlogs must be used inside BlogProvider'
    );
  }

  return value;
};
