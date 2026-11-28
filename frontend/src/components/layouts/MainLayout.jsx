// src/components/Layouts/MainLayout.jsx
import React from 'react'
import Sidebar from '../Sidebar';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className='layout'>
        {/* MainLayout */}
        <aside className='sidebar'>
            <Sidebar />
        </aside>
        <main className='content px-3 pt-3 pb-2'>
            <Outlet />
        </main>
    </div>
  )
}

export default MainLayout;
