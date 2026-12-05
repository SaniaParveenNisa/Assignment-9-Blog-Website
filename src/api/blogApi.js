import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5000'
})

// READ all blogs
export const getBlogs = () =>
  api.get('/blogs?_sort=date&_order=desc')

// READ single blog
export const getBlog = (id) =>
  api.get(`/blogs/${id}`)

// CREATE blog
export const createBlog = (blog) =>
  api.post('/blogs', blog)

// UPDATE blog
export const updateBlog = (id, blog) =>
  api.put(`/blogs/${id}`, blog)

// DELETE blog
export const deleteBlog = (id) =>
  api.delete(`/blogs/${id}`)

export default api