import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../context/UserInfoProvider'
import { useNavigate } from 'react-router-dom'

function UserProtectWrapper({
    children
}) {
    const {userData} = useContext(AuthContext)
    const navigate = useNavigate();
    if (!user.email) {
        navigate('/login')
    }

  return (
    <>{children}</>
  )
}

export default UserProtectWrapper