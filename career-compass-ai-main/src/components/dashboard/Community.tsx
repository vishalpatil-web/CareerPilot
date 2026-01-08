import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ThumbsUp, User, Globe, Heart, Share2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const posts = [
    {
        id: 1,
        author: "Sarah Chen",
        role: "Frontend Dev at Google",
        avatar: "SC",
        content: "Just landed my dream job! The interview coach feature here was a game changer. Make sure to practice the behavioral questions! 🚀",
        likes: 42,
        comments: 15,
        tag: "Success Story",
        time: "2h ago"
    },
    {
        id: 2,
        author: "Mike Ross",
        role: "Aspiring Data Scientist",
        avatar: "MR",
        content: "Anyone else finding the new React 19 server components tricky? Looking for some good resources or study buddies.",
        likes: 12,
        comments: 8,
        tag: "Question",
        time: "4h ago"
    },
    {
        id: 3,
        author: "Elena Rodriguez",
        role: "UX Designer",
        avatar: "ER",
        content: "Check out this portfolio template I made for junior designers. Feedback welcome!",
        likes: 89,
        comments: 24,
        tag: "Resource",
        time: "1d ago"
    }
];

const stories = [
    { name: "Alex K.", role: "Senior Dev", company: "Netflix", image: "AK" },
    { name: "Priya M.", role: "Product Manager", company: "Uber", image: "PM" },
    { name: "James L.", role: "Data Analyst", company: "Spotify", image: "JL" },
];

export default function Community() {
    const [activeFilter, setActiveFilter] = useState('All');

    return (
        <div className="space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 border-indigo-100 dark:border-indigo-500/20"
            >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="font-display text-2xl font-bold mb-2">Community Hub 🌍</h1>
                        <p className="text-muted-foreground">Connect with 10k+ career builders like you.</p>
                    </div>
                    <Button className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2">
                        <MessageSquare className="w-4 h-4" />
                        New Post
                    </Button>
                </div>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {/* Filters */}
                    <div className="flex gap-2 overflow-x-auto pb-2">
                        {['All', 'Success Story', 'Question', 'Resource', 'General'].map(filter => (
                            <Button
                                key={filter}
                                variant={activeFilter === filter ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => setActiveFilter(filter)}
                                className="rounded-full"
                            >
                                {filter}
                            </Button>
                        ))}
                    </div>

                    {/* Feed */}
                    <div className="space-y-4">
                        {posts.map((post, i) => (
                            <motion.div
                                key={post.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="glass-card p-6 hover:border-primary/20 transition-all group"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex gap-3">
                                        <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-400">
                                            {post.avatar}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-sm">{post.author}</h3>
                                            <p className="text-xs text-muted-foreground">{post.role}</p>
                                        </div>
                                    </div>
                                    <Badge variant="secondary" className="text-[10px]">{post.tag}</Badge>
                                </div>

                                <p className="text-sm leading-relaxed mb-4">{post.content}</p>

                                <div className="flex items-center gap-6 pt-4 border-t border-border/50 text-muted-foreground text-xs">
                                    <button className="flex items-center gap-1.5 hover:text-red-500 transition-colors">
                                        <Heart className="w-4 h-4" /> {post.likes}
                                    </button>
                                    <button className="flex items-center gap-1.5 hover:text-blue-500 transition-colors">
                                        <MessageCircle className="w-4 h-4" /> {post.comments}
                                    </button>
                                    <button className="flex items-center gap-1.5 hover:text-foreground transition-colors ml-auto">
                                        <Share2 className="w-4 h-4" /> Share
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Success Stories */}
                    <div className="glass-card p-6">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <Globe className="w-4 h-4 text-emerald-500" />
                            Recently Hired
                        </h3>
                        <div className="space-y-4">
                            {stories.map(story => (
                                <div key={story.name} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50">
                                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center font-bold text-emerald-700 text-xs">
                                        {story.image}
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm">{story.name}</p>
                                        <p className="text-xs text-muted-foreground">Joined {story.company}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-6 bg-primary/5 border-primary/10">
                        <h3 className="font-bold mb-2">Invite Friends</h3>
                        <p className="text-xs text-muted-foreground mb-4">Earn 500 XP for every friend who joins Career Pilot.</p>
                        <Button size="sm" variant="outline" className="w-full border-primary/20 text-primary hover:bg-primary/10">Copy Link</Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
