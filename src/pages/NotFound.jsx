import { Link } from 'react-router-dom'

import {
  Page,
  Surface,
  GradientButton
} from '../styles/Layout'

export default function NotFound() {

  return (

    <Page>

      <Surface style={{
        padding: 40,
        textAlign: 'center'
      }}>

        <h1>Page not found</h1>

        <p>
          Sorry! The page you are looking for
          does not exist.
        </p>

        <Link to="/">

          <GradientButton>
            Go to Home
          </GradientButton>

        </Link>

      </Surface>

    </Page>

  )

}