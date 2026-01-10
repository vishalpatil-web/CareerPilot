import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import UnifiedSearch from '@/components/UnifiedSearch';
import { motion } from 'framer-motion';

const Jobs = () => {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-20">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <UnifiedSearch />
                </motion.div>
            </main>
            <Footer />
        </div>
    );
};

export default Jobs;
