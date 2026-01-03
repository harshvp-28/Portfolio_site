import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import React from 'react'
const projects = [
    {
        id: 1,
        title: "AI Resume Builder",
        description: "An AI-powered Resume Builder which lets user to create and update their existing resumes",
        image: "/projects/ResumeBuilder.png",
        tags: ["React", "TailwindCSS", "NodeJS", "Express", "MongoDB"],
        demoUrl: "",
        githubUrl: "https://github.com/harshvp-28/Resume-Builder",
    },
    {
        id: 2,
        title: "AI Trip Planner",
        description:
            "A simple itinerary planner using AI which creates curated plans for travel lovers according to the budget constraints",
        image: "/projects/TripPlanner.png",
        tags: ["React", "TailwindCSS", "Gemini AI", "Firebase"],
        demoUrl: "https://trip-planner-three-plum.vercel.app/",
        githubUrl: "https://github.com/harshvp-28/trip-planner",
    },
    {
        id: 3,
        title: "E-commerce Platform",
        description:
            "Full-featured e-commerce platform with user authentication and payment processing.",
        image: "/projects/ECommerce.png",
        tags: ["React", "Node.js", "Stripe", "Razorpay", "Node JS", "Express", "MongoDB", "TailwindCSS"],
        demoUrl: "#",
        githubUrl: "https://github.com/harshvp-28/ECommerce",
    },
    {
        id: 4,
        title: "Word to Image Generator",
        description:
            "A platform which lets you create images using prompt with Credit Purchase system.",
        image: "/projects/WordToImage.png",
        tags: ["React", "Node.js", "Razorpay", "Node JS", "Express", "MongoDB", "TailwindCSS"],
        demoUrl: "#",
        githubUrl: "https://github.com/harshvp-28/imageGen",
    },
];
const Project = () => {
    return (
        <section id='projects' className='py-24 px-4 relative'>
            <div className='container mx-auto max-w-5xl'>
                <h2 className='text-3xl md:text-4xl font-bold mb-4 text-center'>
                    Featured <span className='text-primary'> Projects</span>
                </h2>
                <p className='text-center text-muted-foreground mb-12 max-w-2xl mx-auto'>
                    Here are some of my recent projects. Each project was carefully
                    crafted with attention to detail, performance, and user experience.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, key) => (
                        <div
                            key={project.id}
                            className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover flex flex-col h-full"
                        >
                            <div className="h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            <div className="p-6 flex flex-col grow">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag) => (
                                        <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                                    {project.description}
                                </p>
                                <div className="flex justify-between items-center mt-auto">
                                    <div className="flex items-center space-x-3 h-6">
                                        {project.demoUrl && project.demoUrl !== "#" ? (
                                            <a
                                                href={project.demoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-foreground/80 hover:text-primary transition-colors duration-300"
                                            >
                                                <ExternalLink size={20} />
                                            </a>
                                        ) : (
                                            <span className="relative group flex items-center">
                                                <ExternalLink
                                                    size={20}
                                                    className="text-muted-foreground/40 cursor-not-allowed"
                                                />

                                                {/* Tooltip */}
                                                <span
                                                    className="absolute bottom-full mb-2 left-99/100 -translate-x-1/2
        whitespace-nowrap bg-background border text-xs px-2 py-1
        rounded shadow-md opacity-0 group-hover:opacity-100 transition
        pointer-events-none z-50"
                                                >
                                                    Demo Link <br></br>
                                                    Coming soon
                                                </span>
                                            </span>
                                        )}

                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-foreground/80 hover:text-primary transition-colors duration-300"
                                        >
                                            <Github size={20} />
                                        </a>
                                    </div>


                                </div>
                            </div>
                        </div>
                    ))}
                </div>


                <div className="text-center mt-12">
                    <a
                        className="cosmic-button w-fit flex items-center mx-auto gap-2"
                        target="_blank"
                        href="https://github.com/harshvp-28/"
                    >
                        Check My Github <ArrowRight size={16} />
                    </a>
                </div>

            </div>


        </section>
    )
}

export default Project