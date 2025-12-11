import React from 'react'
import ProfileSidebar from './ProfileSidebar'
import RightContainer from './RightContainer'

const MainArea = () => {
  return (
    <div className='flex flex-col md:flex-row gap-0 md:gap-4'>
      <div className='left-sidebar w-full md:w-auto'>
        <ProfileSidebar />
      </div>
      <div className='right-main-area ml-0 md:ml-0 hidden md:block flex-1'>
        <RightContainer />
      </div>
    </div>
  )
}

export default MainArea