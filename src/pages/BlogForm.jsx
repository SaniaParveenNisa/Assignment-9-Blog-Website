import { useEffect, useState } from 'react'

import {
  useNavigate,
  useParams
} from 'react-router-dom'

import {
  FaPlusCircle,
  FaPen,
  FaCloudUploadAlt
} from 'react-icons/fa'

import { useBlogs } from '../context/BlogContext'

import { getBlog } from '../api/blogApi'

import { countWords } from '../utils/wordCount'

import {
  Page,
  GradientButton,
  OutlineButton
} from '../styles/Layout'

import {
  FormSurface,
  Field,
  UploadBox,
  FormActions
} from '../styles/Components'

const blank = {
  title: '',
  content: '',
  image: '',
  videoUrl: '',
  category: 'General'
}

export default function BlogForm() {

  const { id } = useParams()

  const editing = Boolean(id)

  const navigate = useNavigate()

  const {
    addBlog,
    editBlog
  } = useBlogs()

  const [form, setForm] = useState(blank)

  const [loading, setLoading] = useState(editing)

  const [saving, setSaving] = useState(false)

  const [error, setError] = useState('')

  // Fetch existing blog when editing

  useEffect(() => {

    if (!editing) return

    getBlog(id)

      .then(({ data }) => {

        setForm({
          ...blank,
          ...data
        })

      })

      .catch(() => {

        setError(
          'Unable to load this blog. Please go back and try again.'
        )

      })

      .finally(() => {

        setLoading(false)

      })

  }, [id, editing])

  // Handle input changes

  const update = (e) => {

    setForm(current => ({
      ...current,
      [e.target.name]: e.target.value
    }))

  }

  // Handle image upload

  const handleImage = (e) => {

    const file = e.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {

      setError('Please choose a valid image file.')

      return

    }

    if (file.size > 1.5 * 1024 * 1024) {

      setError(
        'Image must be smaller than 1.5 MB.'
      )

      return

    }

    const reader = new FileReader()

    reader.onload = () => {

      setForm(current => ({
        ...current,
        image: reader.result
      }))

    }

    reader.readAsDataURL(file)

    setError('')

  }

  // Submit blog

  const submit = async (e) => {

    e.preventDefault()

    setError('')

    if (
      !form.title.trim() ||
      !form.content.trim()
    ) {

      setError(
        'Title and content are required.'
      )

      return

    }

    if (countWords(form.content) > 1000) {

      setError(
        'Blog content cannot exceed 1000 words.'
      )

      return

    }

    setSaving(true)

    const payload = {

      ...form,

      title: form.title.trim(),

      content: form.content.trim(),

      date: editing
        ? (form.date || new Date().toISOString().slice(0, 10))
        : new Date().toISOString().slice(0, 10),

      views: form.views || 0

    }

    try {

      if (editing) {

        await editBlog(id, payload)

      } else {

        await addBlog(payload)

      }

      navigate('/')

    } catch {

      setError(
        'Could not save your blog. Make sure JSON Server is running.'
      )

    } finally {

      setSaving(false)

    }

  }

  if (loading) {

    return (

      <Page>

        <FormSurface>
          <h1>Loading blog...</h1>
        </FormSurface>

      </Page>

    )

  }

  return (

    <Page>

      <FormSurface>

        <h1>

          {editing ? (

            <>
              <FaPen />
              &nbsp; Edit Blog
            </>

          ) : (

            <>
              <FaPlusCircle
                style={{ color: '#6735b5' }}
              />
              &nbsp; Add New Blog
            </>

          )}

        </h1>

        <p className="subtitle">

          {editing
            ? 'Update your blog details'
            : 'Share your thoughts with the world ✨'}

        </p>

        <form onSubmit={submit}>

          {/* Title */}

          <Field>

            Title <span style={{ color: '#e34b59' }}>*</span>

            <input
              name="title"
              value={form.title}
              onChange={update}
              placeholder="Enter blog title..."
              required
              maxLength={120}
            />

          </Field>

          {/* Content */}

          <Field>

            Content <span style={{ color: '#e34b59' }}>*</span>

            <small>
              (Max 1000 words · {countWords(form.content)}/1000)
            </small>

            <textarea
              name="content"
              value={form.content}
              onChange={update}
              placeholder="Write your blog content here..."
              required
            />

          </Field>

          {/* Category */}

          <Field>

            Category <small>(Optional)</small>

            <input
              name="category"
              value={form.category}
              onChange={update}
              placeholder="e.g. Tech, Lifestyle"
            />

          </Field>

          {/* Image Preview */}

          {form.image && (

            <img
              src={form.image}
              alt="Blog preview"
              style={{
                width: '180px',
                height: '110px',
                objectFit: 'cover',
                borderRadius: 10,
                marginBottom: 12
              }}
            />

          )}

          {/* Image Upload */}

          <Field>

            Image <small>(Optional · JPG, PNG, WEBP up to 1.5 MB)</small>

            <UploadBox>

              <FaCloudUploadAlt size={27} />

              <strong>
                Drag & drop or click to upload
              </strong>

              <span>
                Choose an image from your device
              </span>

              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
              />

            </UploadBox>

          </Field>

          {/* Video URL */}

          <Field>

            Video URL <small>(Optional · YouTube link)</small>

            <input
              name="videoUrl"
              value={form.videoUrl}
              onChange={update}
              placeholder="Enter YouTube video URL..."
            />

          </Field>

          {/* Error */}

          {error && (

            <p
              role="alert"
              style={{
                color: '#bd2450',
                fontSize: 13
              }}
            >
              {error}
            </p>

          )}

          {/* Buttons */}

          <FormActions>

            <OutlineButton
              type="button"
              onClick={() => navigate('/')}
            >
              Cancel
            </OutlineButton>

            <GradientButton
              type="submit"
              disabled={saving}
            >

              {saving
                ? 'Saving...'
                : editing
                  ? 'Update Blog ↻'
                  : 'Publish Blog →'}

            </GradientButton>

          </FormActions>

        </form>

      </FormSurface>

    </Page>

  )

}