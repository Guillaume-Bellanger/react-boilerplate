//

import { Outlet } from 'react-router-dom'
import ScrollToTop from './ScrollToTop'

const Layout = () => {
  return (
    <>
      <ScrollToTop />
      {/* Header à ajouter ici */}
      <main>
        <Outlet />
      </main>
      {/* Footer à ajouter ici */}
    </>
  )
}

export default Layout