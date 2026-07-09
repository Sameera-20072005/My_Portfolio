"use client";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LoadingScreen } from "@/components/sections/LoadingScreen";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { CodingProfilesSection } from "@/components/sections/CodingProfilesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { AchievementsGallerySection } from "@/components/sections/AchievementsGallerySection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        {loading && <LoadingScreen key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <AuroraBackground />
          <Navbar />
          <main>
            {/* 1. Hero / Introduction */}
            <HeroSection />
            {/* 2. About */}
            <AboutSection />
            {/* 3. Education */}
            <EducationSection />
            {/* 4. Skills */}
            <SkillsSection />
            {/* 5. Coding Platforms */}
            <CodingProfilesSection />
            {/* 6. Projects */}
            <ProjectsSection />
            {/* 7. Internship */}
            <ExperienceSection />
            {/* 8. Achievements */}
            <AchievementsSection />
            {/* 9. Achievements Gallery */}
            <AchievementsGallerySection />
            {/* 10. Certifications */}
            <CertificationsSection />
            {/* 11. Contact */}
            <ContactSection />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
