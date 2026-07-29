/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { ReactElement, ReactNode } from 'react'
import { SessionProvider } from 'next-auth/react'
import { AppProps } from 'next/app'
import { Provider } from 'react-redux'
import { store } from '../src/redux/store'
import { NextPage } from 'next'
import { ConfigProvider } from 'antd'
import '../style/global.less'
import Layout from 'src/Components/layout/layout'

type Page<P = {}> = NextPage<P> & {
  getLayout?: (page: ReactElement) => ReactNode
}
type Props = AppProps & {
  Component: Page
}

const Wrapper = ({
  children,
  pageProps,
}: {
  children: ReactNode
  pageProps: any
}) => {
  return (
    <SessionProvider session={pageProps?.session}>
      <Provider store={store}>{children}</Provider>
    </SessionProvider>
  )
}

export default function MyApp({ Component, pageProps }: Props) {
  if (Component.getLayout) {
    return (
      <Wrapper pageProps={pageProps}>
        <ConfigProvider>
          {Component.getLayout(<Component {...pageProps} />)}
        </ConfigProvider>
      </Wrapper>
    )
  } else {
    return (
      <Wrapper pageProps={pageProps}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </Wrapper>
    )
  }
}
