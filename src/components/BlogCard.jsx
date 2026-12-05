import { Link } from 'react-router-dom'

import {
  FaCalendarAlt,
  FaEye,
  FaEdit,
  FaTrash
} from 'react-icons/fa'

import {
  BlogCard as Card
} from '../styles/Components'


const excerpt = (text = '') => {
  const safeText = typeof text === 'string' ? text : '';

  return safeText.length > 105
    ? `${safeText.slice(0, 105).trim()}...`
    : safeText;
};




export default function BlogCard({ blog, onDelete }) {
  if (!blog) return null;
  return (

    <Card>

      <Link to={`/blog/${blog.id}`}>

        {blog.image ? (

          <img
            className="cover"
            src={blog.image}
            alt={blog.title}
          />

        ) : (

          <div className="cover" />

        )}

      </Link>

      <div className="body">

        <span className="category">
          {blog.category || 'General'}
        </span>

        <Link to={`/blog/${blog.id}`}>
          <h3>{blog.title}</h3>
        </Link>

        <p>{excerpt(blog.content)}</p>

        <div className="meta">

          <span>
            <FaCalendarAlt />
            &nbsp;{blog.date || 'Recently'}
          </span>

          <span>
            <FaEye />
            &nbsp;{blog.views || 0}
          </span>

          <div className="actions">

            <Link to={`/edit/${blog.id}`}>

              <button aria-label="Edit blog">
                <FaEdit />
              </button>

            </Link>

            <button
              className="delete"
              aria-label="Delete blog"
              onClick={() => onDelete(blog.id)}
            >
              <FaTrash />
            </button>

          </div>

        </div>

      </div>

    </Card>

  )

}