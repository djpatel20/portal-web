import React from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import Navbar from 'src/Components/layout/navbar'
import CandNavbar from './candNavbar'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const router = useRouter()

  const isLoginRoute =
    router.pathname.startsWith('/auth') &&
    !router.pathname.startsWith('/auth/candidatelogin')
  const isCandLogin =
    router.pathname === '/auth/candidatelogin' ||
    router.pathname.startsWith('/auth/candidatelogin/')
  const isCandidatRoute = router.pathname.startsWith('/candidate')
  const isAdminRoute = router.pathname.startsWith('/admin')

  const isTestRoute = router.pathname === '/candidate/tests'
  const isHomeRoute = router.pathname === '/'

  return (
    <>
      <Head>
        <title>Sigma - Interview Tool</title>
        <meta charSet="UTF-8" />
        <meta
          name="description"
          content="The ultimate collection of design-agnostic, flexible and accessible React UI Components."
        />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <meta property="og:type" content="website"></meta>

        <meta property="og:ttl" content="604800"></meta>
        <link
          rel="icon"
          href={`/images/company-logo.png`}
          type="image/x-icon"
        ></link>
      </Head>
      <div style={{ height: 'calc(100vh - 70px)' }}>
        {(isCandLogin || (isCandidatRoute && !isTestRoute)) && <CandNavbar />}
        {isLoginRoute && <Navbar showNavLinks={false} />}
        {(isAdminRoute || isHomeRoute) && <Navbar showNavLinks={true} />}
        {children}
      </div>
    </>
  )
}

export default Layout
