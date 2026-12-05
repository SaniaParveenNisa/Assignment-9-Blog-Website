import { FaSpinner } from 'react-icons/fa'

import {
  StatePanel
} from '../styles/Components'

export default function LoadingState() {

  return (

    <StatePanel>

      <div className="symbol">

        <FaSpinner className="spin" />

      </div>

      <h2>Loading Blogs...</h2>

      <p>
        Please wait while we fetch the data.
      </p>

      <style>
        {`
          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }

          .spin {
            animation: spin 1s linear infinite;
          }
        `}
      </style>

    </StatePanel>

  )

}