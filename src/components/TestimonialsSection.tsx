import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        content: "Thanks to this platform I've landed a few interviews and accepted an offer within 1 week of interviewing!!",
        author: "Tracy C.",
        role: "Sr. Digital Marketing Manager",
        avatar: "https://i.pravatar.cc/150?u=tracy"
    },
    {
        content: "You must check out CareerPilot. It has been saving me hours in my job search! I'm blown away at how easy it is to use!!",
        author: "Tyler S.",
        role: "Instructional Designer",
        avatar: "https://i.pravatar.cc/150?u=tyler"
    },
    {
        content: "CareerPilot has transformed my job hunt! The resources available are top-notch and the support team is always ready to help.",
        author: "Chelsea L.",
        role: "Senior Recruiter",
        avatar: "https://i.pravatar.cc/150?u=chelsea"
    },
    {
        content: "I love the personalized career roadmap. It gave me a clear path to follow and the confidence to switch industries.",
        author: "Marcus J.",
        role: "Software Engineer",
        avatar: "https://i.pravatar.cc/150?u=marcus"
    },
    {
        content: "The AI interview coach is a game changer. I felt so much more prepared for my technical interviews.",
        author: "Sarah K.",
        role: "Product Designer",
        avatar: "https://i.pravatar.cc/150?u=sarah"
    },
    {
        content: "Seamless experience from start to finish. The skill gap analysis helped me focus on what actually matters.",
        author: "David R.",
        role: "Data Analyst",
        avatar: "https://i.pravatar.cc/150?u=david"
    }
];

export default function TestimonialsSection() {
    // Duplicate testimonials for seamless infinite scroll
    const duplicatedTestimonials = [...testimonials, ...testimonials];

    return (
        <section className="py-24 bg-background overflow-hidden relative">
            <div className="container mx-auto px-4 mb-16 relative z-10">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-6xl font-extrabold mb-4 font-['Outfit']">
                        1,250,000+
                        <br />
                        <span className="text-primary italic">HAPPY USERS’</span> LOVE
                    </h2>
                    <div className="flex justify-center mt-4">
                        <div className="w-16 h-16 text-pink-400 opacity-20">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative flex overflow-hidden">
                <motion.div
                    className="flex gap-6 w-max px-4"
                    animate={{
                        x: ["0%", "-50%"],
                    }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 40,
                            ease: "linear",
                        },
                    }}
                >
                    {duplicatedTestimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="w-[350px] md:w-[450px] glass-card p-8 flex flex-col justify-between hover:shadow-lg transition-all border-border/50 bg-card/50 backdrop-blur-sm"
                        >
                            <div>
                                <Quote className="w-8 h-8 text-primary mb-6 opacity-20" />
                                <p className="text-lg text-foreground/90 font-medium leading-relaxed mb-8">
                                    "{testimonial.content}"
                                </p>
                            </div>

                            <div className="flex items-center gap-4">
                                <img
                                    src={testimonial.avatar}
                                    alt={testimonial.author}
                                    className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                                />
                                <div>
                                    <p className="font-bold text-foreground">{testimonial.author}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Gradient Overlays */}
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
            </div>
        </section>
    );
}
