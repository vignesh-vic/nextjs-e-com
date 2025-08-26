import Secondnavber from '@/Nav-section/Secondnavber'
import React from 'react'
import Navbar from '@/Nav-section/Navbar'

export default function MergeNav() {
    return (
        <div>
        <nav className="hidden md:block ">
        <Navbar />
        </nav>
        <nav className="sticky top-0 bg-white z-50">
            <Secondnavber/>
        </nav>
      </div>         
    )
}
