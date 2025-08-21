import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center p-5 backdrop-blur-md z-50">
        <h1 className="text-2xl font-bold">MyPortfolio</h1>
        <ul className="flex gap-6 text-lg">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="h-screen flex flex-col md:flex-row justify-center items-center px-6 gap-10">
        {/* Left - Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-xl"
        >
          <Image
            src="/profile.jpg" // Sawirkaaga ku rid public/profile.jpg
            alt="Profile Picture"
            width={400}
            height={400}
            className="object-cover w-full h-full"
          />
        </motion.div>

        {/* Right - Text */}
        <div className="text-center md:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: -50 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 1 }}
            className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent"
          >
            Hi, I'm a Web Developer 🚀
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-4 text-lg md:text-2xl text-gray-300"
          >
            I build modern, fast and beautiful websites.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="mt-8 flex gap-4 justify-center md:justify-start"
          >
            <Button className="px-6 py-3 text-lg rounded-2xl">View Projects</Button>
            <Button variant="outline" className="px-6 py-3 text-lg rounded-2xl">Contact Me</Button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-6"
        >
          About Me
        </motion.h2>
        <p className="text-lg text-gray-300 leading-relaxed">
          I'm a passionate developer with experience in creating high-quality web applications. I focus on writing clean, efficient code and delivering excellent user experiences.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-gray-900">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-10 text-center"
        >
          Skills
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {["React", "Next.js", "TailwindCSS", "Node.js", "TypeScript", "Python", "MongoDB", "Git"].map((skill, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1 }}
              className="p-6 bg-gray-800 rounded-2xl text-center text-xl shadow-lg"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-10 text-center"
        >
          Projects
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((p) => (
            <Card key={p} className="rounded-2xl overflow-hidden shadow-lg bg-gray-800">
              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold mb-4">Project {p}</h3>
                <p className="text-gray-400 mb-4">Description of project {p}. Built with modern tools and best practices.</p>
                <Button>View Details</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 text-center bg-gray-900">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-6"
        >
          Contact Me
        </motion.h2>
        <p className="text-gray-400 mb-8">Let's build something amazing together!</p>
        <div className="flex justify-center gap-6 text-3xl">
          <a href="#"><Github /></a>
          <a href="#"><Linkedin /></a>
          <a href="mailto:someone@example.com"><Mail /></a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500">
        © {new Date().getFullYear()} MyPortfolio. All rights reserved.
      </footer>
    </div>
  );
}
