import { useState } from 'react'

import { Link, useNavigate } from 'react-router-dom'

import {
  FaBookOpen,
  FaSearch
} from 'react-icons/fa'

import {
  HeaderBar,
  Brand,
  Nav,
  SearchBox
} from '../styles/Components'

export default function Header() {

  const [term, setTerm] = useState('')

  const navigate = useNavigate()

  const submit = (e) => {

    e.preventDefault()

    navigate(
      `/search?q=${encodeURIComponent(term.trim())}`
    )

  }

  return (

    <HeaderBar>

      <Link to="/">
        <Brand>
          <FaBookOpen />
          <span>Blog</span>Sphere
        </Brand>
      </Link>

      <Nav>

        <Link to="/">Home</Link>

        <Link to="/add">Add Blog</Link>

        <SearchBox onSubmit={submit}>

          <input
            aria-label="Search blogs"
            value={term}
            onChange={e => setTerm(e.target.value)}
            placeholder="Search blogs..."
          />

          <button aria-label="Search">
            <FaSearch />
          </button>

        </SearchBox>

      </Nav>

    </HeaderBar>

  )

}