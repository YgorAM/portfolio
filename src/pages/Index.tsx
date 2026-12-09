import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import TechSection from '@/components/sections/TechSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import AboutSection from '@/components/sections/AboutSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import Footer from '@/components/Footer';
const Index = () => <div className="min-h-screen bg-background"><Navigation /><main id="conteudo"><Hero /><AboutSection /><TechSection /><ProjectsSection /><ExperienceSection /></main><Footer /></div>;
export default Index;
