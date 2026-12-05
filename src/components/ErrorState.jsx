import {
  FaExclamationTriangle
} from 'react-icons/fa'

import {
  GradientButton
} from '../styles/Layout'

import {
  StatePanel
} from '../styles/Components'

export default function ErrorState({
  message,
  onRetry
}) {

  return (

    <StatePanel>

      <div
        className="symbol"
        style={{ color: '#c02b61' }}
      >
        <FaExclamationTriangle />
      </div>

      <h2>Failed to Load Blogs</h2>

      <p>{message}</p>

      <GradientButton onClick={onRetry}>
        ↻ &nbsp; Try Again
      </GradientButton>

    </StatePanel>

  )

}