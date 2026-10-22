'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function TechStack() {
  const categories = [
    {
      title: "Frontend & Web",
      description: "Modern, high-performance web interfaces & frameworks",
      skills: [
        { name: "Next.js", icon: "/tech_svg/nextdotjs-color.svg", link: "https://nextjs.org/" },
        { name: "Vite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vite/vite-original.svg", link: "https://vitejs.dev/" },
        { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
        { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg", link: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
        { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg", link: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      ]
    },
    {
      title: "AI, ML & Data Science",
      description: "Deep learning models, computer vision & generative AI pipelines",
      skills: [
        { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg", link: "https://www.tensorflow.org/" },
        { name: "Keras", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/keras/keras-original.svg", link: "https://keras.io/" },
        { name: "LangChain", icon: "/tech_svg/langchain-color.svg", link: "https://www.langchain.com/" },
        { name: "LangGraph", icon: "/tech_svg/langgraph-color.svg", link: "https://www.langchain.com/langgraph" },
        { name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg", link: "https://opencv.org/" },
        { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg", link: "https://pandas.pydata.org/" },
        { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg", link: "https://numpy.org/" },
        { name: "Matplotlib", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg", link: "https://matplotlib.org/" },
      ]
    },
    {
      title: "Backend & Databases",
      description: "Robust APIs, asynchronous architectures & database management",
      skills: [
        { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", link: "https://www.python.org/" },
        { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg", link: "https://fastapi.tiangolo.com/" },
        { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original-wordmark.svg", link: "https://www.mongodb.com/" },
        { name: "Mongoose", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongoose/mongoose-original-wordmark.svg", link: "https://mongoosejs.com/" },
        { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg", link: "https://www.mysql.com/" },
        { name: "Cloudinary", icon: "/tech_svg/cloudinary-color.svg", link: "https://cloudinary.com/" },
      ]
    },
    {
      title: "Systems, Tools & DevOps",
      description: "Version control, containerization & game engines",
      skills: [
        { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg", link: "https://www.docker.com/" },
        { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg", link: "https://git-scm.com/" },
        { name: "GitHub", icon: "/tech_svg/github-color.svg", link: "https://github.com/" },
        { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg", link: "https://isocpp.org/" },
        { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg", link: "https://learn.microsoft.com/en-us/dotnet/csharp/" },
        { name: "Unity", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unity/unity-original.svg", link: "https://unity.com/" },
      ]
    }
  ];

  return (
    <section className="relative w-full py-28 px-4 sm:px-6 lg:px-12 bg-[#030305] text-white overflow-hidden">
      {/* Background glow accent */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-violet-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center">
            <span className="px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-[0.2em] text-violet-300 bg-violet-950/40 border border-violet-800/40">
              TOOLS & TECHNOLOGIES
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Software Expertise
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base font-normal">
            Mastery begins with knowing your tools inside out. A curated overview of technologies I build with.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative p-6 sm:p-8 rounded-3xl cosmic-card flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2">
                  {category.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mb-6 font-normal">
                  {category.description}
                </p>

                {/* Tech Pills Cluster */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <a
                      key={skill.name}
                      href={skill.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/pill flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/90 border border-white/[0.08] hover:border-violet-500/40 hover:bg-zinc-800/90 transition-all duration-200 cursor-pointer shadow-sm hover:scale-[1.03]"
                    >
                      <div className="relative w-4 h-4 flex-shrink-0">
                        <Image
                          src={skill.icon}
                          alt={skill.name}
                          fill
                          sizes="16px"
                          className="object-contain"
                          unoptimized
                        />
                      </div>
                      <span className="text-xs font-medium text-zinc-300 group-hover/pill:text-white transition-colors">
                        {skill.name}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
