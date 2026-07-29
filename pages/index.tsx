import React from 'react'
import Assessments from './admin/assessments'
import { getSession } from 'next-auth/react'
import { Session } from 'next-auth'
import { GetServerSidePropsContext } from 'next'

import { userType } from 'src/util/helper'

const Home = () => {
  return (
    <div>
      <Assessments />
    </div>
  )
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  const session: Session | null = await getSession(context)
  if (
    !session ||
    !session.access_token ||
    session.user.data?.user_type === userType.recruiter
  ) {
    return {
      redirect: {
        destination: '/auth/login',
        permanent: false,
      },
    }
  }
  return {
    props: {},
  }
}

export default Home
