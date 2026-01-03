import { Github, Instagram, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import React, { useState } from 'react'
import { cn } from '../lib/utils'
import { toast } from 'react-toastify'

const Contact = () => {
    const [isSubmitting,setIsSubmitting]=useState(false)
    const handleSubmit=(e)=>{
        e.preventDefault()
        setIsSubmitting(true)
        setTimeout(()=>{
            toast.success("Message Sent Successfully !")
            setIsSubmitting(false)

        },1500)

        
    }

    

  return (
    <section id='contact' className='py-24 px-4 relative bg-secondary/30'>
        <div className='container mx-auto max-w-5xl '>
            <h2 className='text-3xl md:text-4xl font-bold mb-4 text-center'>
                Get In <span className='text-primary'> Touch</span>

            </h2>

            <p className='text-center text-muted-foreground mb-12 max-w-2xl mx-auto'>
                Have a project in mind or want to Collaborate ? Feel free to reach out.
                I'm always open to discuss new opportunities.
            </p>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
                <div className='space-y-8'>
                    <h3 className='text-2xl font-semibold mb-6'>Contact Information</h3>
                    <div className='space-y-6 justify-center'>
                        <div className='flex items-start space-x-4'>
                            <div className='p-3 rounded-full bg-primary/10 '>
                                <Mail className='text-primary h-6 w-6'></Mail>
                            </div>
                            <div>
                                <h4 className='font-medium '>Email</h4>
                                <a href='mailto:harshvardhanpatel281005@gmail.com' className='text-muted-foreground hover:text-primary transition-colors'>
                                    harshvardhanpatel281005@gmail.com

                                </a>

                            </div>

                        </div>


                        <div className='flex items-start space-x-4'>
                            <div className='p-3 rounded-full bg-primary/10 '>
                                <Phone className='text-primary h-6 w-6'></Phone>
                            </div>
                            <div>
                                <h4 className='font-medium '>Phone</h4>
                                <a href='tel:+917024420377' className='text-muted-foreground hover:text-primary transition-colors'>
                                    +91 - 7024420377
                                </a>

                            </div>

                        </div>


                        <div className='flex items-start space-x-4'>
                            <div className='p-3 rounded-full bg-primary/10 '>
                                <MapPin className='text-primary h-6 w-6'></MapPin>
                            </div>
                            <div>
                                <h4 className='font-medium '>Location</h4>
                                <a className='text-muted-foreground hover:text-primary transition-colors'>
                                    Bhopal, Madhya Pradesh
                                </a>

                            </div>

                        </div>

                    </div>
                    <div className='pt-8'>
                        <h4 className='font-medium mb-4 '>Connect With Me</h4>
                        <div className='flex space-x-4 justify-center'>
                            <a href='https://www.linkedin.com/in/harshvp-patel/' target='_blank'>
                                <Linkedin></Linkedin>
                            </a>
                            <a target='_blank' href='https://www.instagram.com/harshvp_1238?igsh=MWhvaGdvODYwaThkMA=='>
                                <Instagram></Instagram>
                            </a>
                            <a href="https://github.com/harshvp-28/" target='_blank'>
                                <Github></Github>
                            </a>
                        </div>
                    </div>

                </div>

                <div className='bg-card p-8 rounded-lg shadow-xs'>
                    <h3 className='text-2xl font-semibold mb-6'>Send A Message</h3>
                    <form onSubmit={handleSubmit} className='space-y-6'>
                        <div>
                            <label htmlFor='name' className='block text-sm font-medium mb-2'>Your Name</label>
                            <input id='name' type='text' name='name' required className='w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary mt-2' placeholder='Harsh Vardhan...'></input>
                        </div>

                        <div>
                            <label htmlFor='email' className='block text-sm font-medium mb-2'>Your Email</label>
                            <input id='email' type='email' name='email' required className='w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary mt-2' placeholder='harshvardhan@gmail.com...'></input>
                        </div>

                        <div>
                            <label htmlFor='message' className='block text-sm font-medium mb-2'>Your Message</label>
                            <textarea id='message'  name='message' required className='w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary mt-2 resize-none' placeholder="Hello, I'd like to talk about..."></textarea>
                        </div>

                        <button disabled={isSubmitting} className={cn('cosmic-button w-full flex items-center justify-center gap-2 cursor-pointer')} type='submit'>
                            {isSubmitting ? "Sending..." : "Senc Message"}
                            <Send size={16}></Send>
                        </button>

                        

                    </form>

                </div>

            </div>
        </div>
        
    </section>
  )
}

export default Contact