import { Link } from 'react-router-dom'

import {
  FaBookOpen
} from 'react-icons/fa'

import {
  GradientButton
} from '../styles/Layout'

import {
  StatePanel
} from '../styles/Components'

export default function EmptyState({
  search = false
}) {

  return (

    <StatePanel>

      <div className="symbol">
        <FaBookOpen />
      </div>

      <h2>
        {search
          ? 'No Matching Blogs'
          : 'No Blogs Available'}
      </h2>

      <p>
        {search
          ? 'Try another keyword to find a blog.'
          : 'Be the first to share a blog!'}
      </p>

      <Link to="/add">

        <GradientButton>
          Add Blog &nbsp; +
        </GradientButton>

      </Link>

    </StatePanel>

  )

}