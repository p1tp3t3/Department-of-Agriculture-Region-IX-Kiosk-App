import WelcomeHero from "@/Components/card/WelcomeHero"
import NewsCarousel from "@/Components/other/NewsCarousel"
import DepartmentDirectory from "@/Components/other/DepartmentDirectory"
import EventsCalendar from "@/Components/other/EventsCalendar"
import FAQ from "@/Components/other/FAQ"
import FormsLibrary from "@/Components/other/FormsLibrary"
import InteractiveMap from "@/Components/other/InteractiveMap"
import ServicesGrid from "@/Components/other/ServicesGrid"
import StaffDirectory from "@/Components/other/StaffDirectory"
import VideoTutorials from "@/Components/other/VideoTutorials"
import GuestLayout from "@/Layouts/guest-layout"
import { motion } from "framer-motion"

const Home = (props) => {
    return (
        <GuestLayout>
            <div>
                <section>
                    <WelcomeHero />
                </section>
                <section>
                    {/* News Section */}
                    <motion.section
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mb-8"
                    >
                        <NewsCarousel />
                    </motion.section>
                </section>
                <section>
                    <div className="w-full">
                        {/* Left Column - 2 columns wide */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="lg:col-span-2 space-y-8"
                        >
                            <ServicesGrid />
                            <InteractiveMap />
                            <DepartmentDirectory />
                            <StaffDirectory />
                            <FAQ />
                            <FormsLibrary />
                            <EventsCalendar />
                        </motion.div>
                    </div>
                </section>
                <section>
                    {/* Footer */}
                    <motion.footer
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-12 pb-8 text-center"
                    >
                        <p className="text-gray-400 text-sm">
                            This kiosk will reset after 2 minutes of inactivity
                        </p>
                        <p className="text-gray-300 text-xs mt-2">
                            © 2024 Department of Agriculture. All rights reserved.
                        </p>
                    </motion.footer>
                </section>
            </div>
        </GuestLayout>
    )
}

export default Home