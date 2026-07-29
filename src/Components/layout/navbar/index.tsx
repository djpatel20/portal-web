import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Drawer, Dropdown, Menu, message } from 'antd'
import {
  UserOutlined,
  // QuestionCircleOutlined,
  // LoginOutlined,
  LogoutOutlined,
} from '@ant-design/icons'
import { RiLockPasswordLine } from 'react-icons/ri'
import { useDispatch } from 'react-redux'
import { signOut, useSession } from 'next-auth/react'

import { routes } from 'src/util/helper'
import { AppThunkDispatch } from 'src/redux/store'
import { asyncLogOut } from 'src/redux/slices/authSlice'
import { ChangePasswordModal } from 'src/modules/admin'

interface NavbarProps {
  showNavLinks: boolean
}

const Navbar: React.FC<NavbarProps> = ({ showNavLinks }) => {
  const session = useSession()
  useEffect(() => {
    if (session.data?.access_token) {
      localStorage.setItem('token', session.data?.access_token ?? '')
    }
  }, [session])

  const [openModal, setOpenModal] = useState(false)
  const [showSidebar, setShowSidebar] = useState(false)
  const [isTabletView, setIsTabletView] = useState(false)
  const router = useRouter()
  const isActive = (pathname: string) => router.pathname === pathname

  const dispatch = useDispatch<AppThunkDispatch>()
  const [messageApi, contextHolder] = message.useMessage()

  const toggleSidebar = () => {
    setShowSidebar(!showSidebar)
  }

  const closeSidebar = () => {
    setShowSidebar(false)
  }

  useEffect(() => {
    const handleResize = () => {
      setIsTabletView(window.innerWidth <= 768)
    }
    window.addEventListener('resize', handleResize)
    handleResize()
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const handleLogOut = async () => {
    if (session.data?.access_token) {
      const Detail = session?.data?.user?.data?.email_address || ''
      await dispatch(asyncLogOut({ email: Detail }))
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .then(async (res: any) => {
          messageApi.open({
            type: 'success',
            content: res.payload?.data?.message || 'Logout successfully',
            duration: 5,
          })
          await signOut({
            callbackUrl: routes.login,
            redirect: false,
          }).then(() => {
            window.location.href = routes.login
            localStorage.clear()
          })
          router.push(routes.login)
        })
        .catch(async () => {
          await signOut({
            callbackUrl: routes.login,
            redirect: false,
          }).then(() => {
            window.location.href = routes.login
            localStorage.clear()
          })
        })
    } else {
      messageApi.open({
        type: 'error',
        content: 'Something went wrong',
        duration: 5,
      })
    }
  }

  const menu = (
    <Menu>
      <Menu.Item
        key="2"
        onClick={() => {
          setOpenModal(true)
        }}
      >
        <RiLockPasswordLine className="dropdown-icon" />
        Change Password
      </Menu.Item>
      <Menu.Item key="1" onClick={handleLogOut}>
        <LogoutOutlined className="dropdown-icon" />
        Logout
      </Menu.Item>
    </Menu>
  )

  return (
    <div className="navbar">
      {contextHolder}
      <div className="navbar-content">
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          ☰
        </button>
        <Link href={routes.assessment}>
          <img src="/images/logo.webp" alt="Logo" className="logo-image" />
        </Link>
        {showNavLinks && (
          <div className="nav-links">
            {session.data?.user?.data?.user_type === 2 && (
              <li
                className={`nav-item ${
                  isActive('/candidates') ? 'active' : ''
                }`}
              >
                <Link href={routes.candidateListing}>My Candidates</Link>
              </li>
            )}
            {session.data?.user?.data?.user_type === 1 && (
              <>
                <li
                  className={`nav-item ${
                    isActive('/assessments') ? 'active' : ''
                  }`}
                >
                  <Link href={routes.assessment}>My Assessments</Link>
                </li>
                <li
                  className={`nav-item ${
                    isActive('/candidates') ? 'active' : ''
                  }`}
                >
                  <Link href={routes.candidateListing}>My Candidates</Link>
                </li>
                {/* <li
              className={`nav-item ${
                isActive('/candidatelogin') ? 'active' : ''
              }`}
            >
              <Link href={routes.tests}>Tests</Link>
            </li> */}
                <li
                  className={`nav-item ${
                    isActive('/masterRecords') ? 'active' : ''
                  }`}
                >
                  <Link href={routes.masterRecords}>Master Records</Link>
                </li>
                <li
                  className={`nav-item ${
                    isActive('/recruiter') ? 'active' : ''
                  }`}
                >
                  <Link href={routes.recruiter}>Recruiters</Link>
                </li>
              </>
            )}
          </div>
        )}
      </div>
      {isTabletView ? (
        <div style={{ cursor: 'pointer', display: 'flex' }}>
          {/* <QuestionCircleOutlined style={{ marginRight: '8px' }} /> */}
          {session.data?.access_token && (
            <Dropdown overlay={menu} placement="bottomRight">
              <UserOutlined style={{ marginRight: '8px' }} />
            </Dropdown>
          )}
        </div>
      ) : (
        <div style={{ cursor: 'pointer', display: 'flex' }}>
          {/* <QuestionCircleOutlined style={{ marginRight: '8px' }} /> */}
          {session.data?.access_token && (
            <Dropdown overlay={menu} placement="bottomRight">
              <div>
                <UserOutlined style={{ marginRight: '8px' }} />
                {session?.data?.user?.data?.user_name || 'Username'}
              </div>
            </Dropdown>
          )}
        </div>
      )}
      <Drawer
        onClose={closeSidebar}
        visible={showSidebar}
        placement="left"
        className="sidebar-drawer"
        width={250}
      >
        <div className="">
          <div>
            <div>
              <Link href={routes.assessment}>
                <img
                  src="/images/logo.webp"
                  alt="Logo"
                  className="sidebar-logo-image"
                  onClick={closeSidebar}
                />
              </Link>
            </div>
            <ul className="">
              <div className="">
                {session.data?.user?.data?.user_type === 2 && (
                  <li
                    className={`nav-item ${
                      isActive('/candidates') ? 'active' : ''
                    }`}
                  >
                    <Link href={routes.candidateListing} onClick={closeSidebar}>
                      My Candidates
                    </Link>
                  </li>
                )}

                {session.data?.user?.data?.user_type === 1 && (
                  <>
                    <li
                      className={`nav-item ${
                        isActive('/assessments') ? 'active' : ''
                      }`}
                    >
                      <Link href={routes.assessment} onClick={closeSidebar}>
                        My Assessments
                      </Link>
                    </li>
                    <li
                      className={`nav-item ${
                        isActive('/candidates') ? 'active' : ''
                      }`}
                    >
                      <Link
                        href={routes.candidateListing}
                        onClick={closeSidebar}
                      >
                        My Candidates
                      </Link>
                    </li>
                    {/* <li
                  className={`nav-item ${isActive('/tests') ? 'active' : ''}`}
                >
                  <Link href={routes.tests} onClick={closeSidebar}>
                    Tests
                  </Link>
                </li> */}
                    <li
                      className={`nav-item ${
                        isActive('/masterRecords') ? 'active' : ''
                      }`}
                    >
                      <Link href={routes.masterRecords} onClick={closeSidebar}>
                        Master Records
                      </Link>
                    </li>
                    <li
                      className={`nav-item ${
                        isActive('/recruiter') ? 'active' : ''
                      }`}
                    >
                      <Link href={routes.recruiter} onClick={closeSidebar}>
                        Recruiters
                      </Link>
                    </li>
                  </>
                )}
              </div>
            </ul>
          </div>
        </div>
      </Drawer>
      {openModal && (
        <ChangePasswordModal
          openModal={openModal}
          setOpenModal={setOpenModal}
          messageApi={messageApi}
        />
      )}
    </div>
  )
}
export default Navbar
