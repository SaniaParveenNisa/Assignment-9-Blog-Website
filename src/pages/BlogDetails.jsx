import { useEffect, useState } from 'react'

import {
  Link,
  useNavigate,
  useParams
} from 'react-router-dom'

import {
  FaArrowLeft,
  FaEdit
} from 'react-icons/fa'

import { getBlog } from '../api/blogApi'

import { useBlogs } from '../context/BlogContext'

import {
  Page,
  Surface,
  OutlineButton,
  GradientButton
} from '../styles/Layout'

// Convert YouTube URL into embed URL

function youtubeEmbed(url = '') {

  try {

    const parsed = new URL(url)

    const id = parsed.hostname.includes('youtu.be')
      ? parsed.pathname.slice(1)
      : parsed.searchParams.get('v')

    return id
      ? `https://www.youtube.com/embed/${id}`
      : ''

  } catch {

    return ''

  }

}

export default function BlogDetails() {

  const { id } = useParams()

  const navigate = useNavigate()

  const { removeBlog } = useBlogs()

  const [blog, setBlog] = useState(null)

  const [error, setError] = useState('')

  useEffect(() => {

    getBlog(id)

      .then(({ data }) => {

        setBlog(data)

      })

      .catch(() => {

        setError(
          'This blog could not be found.'
        )

      })

  }, [id])

  // Delete blog

  const remove = async () => {

    if (!window.confirm(
      'Delete this blog permanently?'
    )) return

    try {

      await removeBlog(id)

      navigate('/')

    } catch {

      setError(
        'Unable to delete this blog.'
      )

    }

  }

  if (error) {

    return (

      <Page>

        <Surface style={{ padding: 30 }}>

          <h2>{error}</h2>

          <Link to="/">
            <OutlineButton>
              Back to blogs
            </OutlineButton>
          </Link>

        </Surface>

      </Page>

    )

  }

  if (!blog) {

    return (

      <Page>

        <Surface style={{ padding: 30 }}>
          Loading blog...
        </Surface>

      </Page>

    )

  }

  const video = youtubeEmbed(blog.videoUrl)

  return (

    <Page>

      <Surface style={{
        padding: 'clamp(20px,5vw,48px)'
      }}>

        <Link to="/">

          <OutlineButton>
            <FaArrowLeft />
            &nbsp; Back to blogs
          </OutlineButton>

        </Link>

        <p style={{
          color: '#7045b0',
          fontWeight: 700,
          marginTop: 28
        }}>

          {blog.category || 'General'}
          {' · '}
          {blog.date}

        </p>

        <h1 style={{
          fontFamily: 'Poppins',
          fontSize: 'clamp(27px,4vw,40px)',
          margin: '8px 0 22px'
        }}>

          {blog.title}

        </h1>

        {/* Blog Image */}

        {blog.image && (

          <img
            src={blog.image}
            alt={blog.title}
            style={{
              width: '100%',
              maxHeight: 430,
              objectFit: 'cover',
              borderRadius: 18,
              marginBottom: 25
            }}
          />

        )}

        {/* Blog Content */}

        <p style={{
          whiteSpace: 'pre-wrap',
          lineHeight: 1.9,
          color: '#4e4264'
        }}>

          {blog.content}

        </p>

        {/* YouTube Video */}

        {video && (

          <div style={{
            marginTop: 28,
            aspectRatio: '16/9'
          }}>

            <iframe
              title="Blog video"
              src={video}
              width="100%"
              height="100%"
              style={{
                border: 0,
                borderRadius: 14
              }}
              allowFullScreen
            />

          </div>

        )}

        {/* Actions */}

        <div style={{
          display: 'flex',
          gap: 10,
          marginTop: 30,
          flexWrap: 'wrap'
        }}>

          <Link to={`/edit/${id}`}>

            <GradientButton>
              <FaEdit />
              &nbsp; Edit Blog
            </GradientButton>

          </Link>

          <OutlineButton onClick={remove}>
            Delete Blog
          </OutlineButton>

        </div>

      </Surface>

    </Page>

  )

}