import { Briefcase, Code, User } from 'lucide-react'
import React from 'react'

const AboutMe = () => {
  return (
    <section id='about' className='py-24 px-4 relative'>
        <div className='container mx-auto max-w-5xl '>
            <h2 className='text-3xl md:text-4xl font-bold mb-12 text-center'>
                About <span className='text-primary'> Me </span>
            </h2>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
                <div className='space-y-6 '>
                    <h3 className='text-xl font-semibold'>A CSE Enthusiast! </h3>
                    <p className='text-muted-foreground'>I’m a 3rd Year Computer Science Engineering Student with a strong foundation in Data Structures & Algorithms (in Java) and hands-on experience in Full-Stack Web Development.</p>

                    <p className='text-muted-foreground'>Currently, I’m focused on sharpening my problem-solving skills, contributing to real-world projects, and preparing for software engineering  roles where I can learn fast and create impact.</p>

                    <div className='flex flex-col sm:flex-row gap-4 pt-4 justify-center '>
                        <a href='#contact' className='cosmic-button'>
                            Get in Touch
                        </a>

                        <a href='https://drive.google.com/file/d/18WvdSZHlKk6MW2NirqrriIth-VmhQFBP/view?usp=drive_link' className='px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300'>
                            Download Resume
                        </a>

                    </div>

                </div>

                <div className='grid grid-cols-1 gap-6 '>
                    <div className='gradient-border p-6 card-hover'>
                        <div className='flex items-start gap-4 '>
                            <div className='p-3 rounded-full bg-primary/10'>
                                <Code className='h-6 w-6 text-primary'></Code>
                            </div>
                            <div className='text-left'>
                                <h4 className='font-semibold text-lg'>Web Development</h4>
                                <p className='text-muted-foregorund'>Creating responsive websites and web applications with modern frameworks</p>


                            </div>

                        </div>
                    </div>

                    <div className='gradient-border p-6 card-hover'>
                        <div className='flex items-start gap-4 '>
                            <div className='p-3 rounded-full bg-primary/10'>
                                <User className='h-6 w-6 text-primary'></User>
                            </div>

                            <div className='text-left'>
                                <h4 className='font-semibold text-lg'>Data Structures and Algorithms</h4>
                                <p className='text-muted-foregorund'>DSA-driven problem solver focused on efficiency, optimization, and clean logic.</p>


                            </div>

                        </div>

                    </div>

                    <div className='gradient-border p-6 card-hover'>
                        <div className='flex items-start gap-4 '>
                            <div className='p-3 rounded-full bg-primary/10'>
                                <Briefcase className='h-6 w-6 text-primary'></Briefcase>
                            </div>

                            <div className='text-left'>
                                <h4 className='font-semibold text-lg'>Machine Learning</h4>
                                <p className='text-muted-foregorund'>Exploring Machine Learning concepts with a focus on practical implementation and real-world use cases.</p>


                            </div>

                        </div>

                    </div>

                </div>


            </div>

        </div>
        
    </section>
  )
}

export default AboutMe