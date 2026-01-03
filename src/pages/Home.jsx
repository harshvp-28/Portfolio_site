import React from 'react'
import ThemeToggle from '../component/ThemeToggle'
import Starbg from '../component/Starbg'
import Navbar from '../component/Navbar'
import Hero from '../component/Hero'
import AboutMe from '../component/AboutMe'
import Skills from '../component/Skills'
import Project from '../component/Project'
import Contact  from '../component/Contact'
import Footer from '../component/Footer'

const Home = () => {
  return (
    <div className='min-h-screen bg-background text-foreground overflow-x-hidden'>
        {/* Theme Toggle */}
        <ThemeToggle></ThemeToggle>

        {/* BG effects */}
        <Starbg></Starbg>
        

        {/* Navbar */}
        <Navbar></Navbar>


        {/* Main site */}
        <main>
            <Hero></Hero>
            <AboutMe></AboutMe>
            <Skills></Skills>
            <Project></Project>
            <Contact></Contact>
        </main>

        {/* Footer */}
        <Footer></Footer>
    </div>
  )
}

export default Home