import React from 'react'
import { Session } from 'next-auth'
import { getSession } from 'next-auth/react'
import { GetServerSidePropsContext } from 'next'

import {
  ExperienceListing,
  HiringStatusListing,
  TechnologyListing,
  QuestionTimeListing,
} from 'src/modules/admin/masterRecords'
import { userType } from 'src/util/helper'

const MasterRecords = () => {
  return (
    <div className="master-main">
      <div className="master-card">
        <TechnologyListing />
      </div>
      <div className="master-card">
        <ExperienceListing />
      </div>
      <div className="master-card" style={{ marginBottom: '15px' }}>
        <HiringStatusListing />
      </div>
      <div className="master-card" style={{ marginBottom: '15px' }}>
        <QuestionTimeListing />
      </div>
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

export default MasterRecords
