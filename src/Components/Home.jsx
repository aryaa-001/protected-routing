import React from 'react'

const Home = () => {

    const currentUser = JSON.parse(localStorage.getItem("authUser"))

  return (
    <div className='text-2xl'>Hello, {currentUser.username}</div>
  )
}

export default Home