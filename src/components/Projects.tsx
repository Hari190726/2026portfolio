import { Folder, ExternalLink } from "lucide-react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

const Projects = () => {
  const { elementRef, isVisible } = useIntersectionObserver();

  const projects = [
    {
      title: "Jobby App – Job Search & Career Management",
      description:
       "A React.js–based job search application that allows users to browse, filter, and apply for jobs through a clean, responsive, and user-friendly interface",
      technologies: ["React.js", "JavaScript", "HTML", "CSS"],
      period: "2025",
      color: "from-sky-500 to-indigo-500",
      image:
        "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg",
      live: "https://jobbyappmain.netlify.app",
      github: "https://github.com/Hari190726/Jobby-App-Nxt-Wave-main",
      credentials: {
        username: "rahul",
        password: "rahul@2021",
      },
    },
     {
      title: "Restaurant Landing Page",
      description:
        "A responsive restaurant landing page designed using HTML and CSS, featuring a clean layout and optimized for seamless viewing across all devices.",
      technologies: ["React.js", "JavaScript","HTML", "CSS", "Responsive Design"],
      period: "2025",
      color: "from-red-500 to-rose-500",
      image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg",
      live: "https://hprestaurant.netlify.app/",
      github: "https://github.com/Hari190726/HpRestuarant.git",
    },

    {
      title: "Todos Application",
      description:
        "A to-do application built using HTML, CSS, and JavaScript for efficient task management. Supports full CRUD operations with local storage for data persistence.",
      technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
      period: "2025",
      color: "from-orange-500 to-amber-500",
      image:
        "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
      live: "https://your-todos-live-demo-link.com",
      github: "https://github.com/Hari190726",
    },
   
    {
      title: "CGPA Calculator",
      description:
        "A simple and interactive CGPA calculator built using HTML, CSS, and JavaScript that allows users to calculate their CGPA accurately through a clean and user-friendly interface.",
      technologies: ["HTML", "CSS", "JavaScript"],
      period: "2025",
      color: "from-indigo-500 to-blue-500",
      image:
        "https://images.pexels.com/photos/4144222/pexels-photo-4144222.jpeg",
      live: "https://cgpacaluculator.ccbp.tech",
      github: "https://github.com/Hari190726/cgpacalculator",
    },

    {
      title: "Pharmacy Data Cleaning Automation",
      description:
        "Automated preprocessing of pharmacy datasets using Python, Pandas, and NumPy.",
      technologies: ["Python", "Pandas", "NumPy"],
      period: "Oct 2024 – Feb 2025",
      color: "from-green-500 to-emerald-500",
      image:
        "https://images.pexels.com/photos/139398/thermometer-headache-pain-pills-139398.jpeg",
      github: "https://github.com/Hari190726",
    },
    {
      title: "Airport Information API",
      description:
        "Built a secure REST API using Node.js, Express, and SQLite.",
      technologies: ["Node.js", "Express.js", "SQLite"],
      period: "2025",
      color: "from-purple-500 to-pink-500",
      image: "https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg",
      github: "https://github.com/Hari190726",
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-white/50">
      <div className="max-w-6xl mx-auto">
        <div
          ref={elementRef}
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden
                           hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* IMAGE */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {(project.live || project.github) && (
                    <a
                      href={project.live || project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`absolute top-3 right-3 p-2 rounded-lg
                                  bg-gradient-to-r ${project.color}
                                  opacity-0 group-hover:opacity-100 transition`}
                    >
                      <ExternalLink className="text-white" size={20} />
                    </a>
                  )}
                </div>

                {/* COLOR BAR */}
                <div className={`h-1 bg-gradient-to-r ${project.color}`}></div>

                {/* CONTENT */}
                <div className="p-6 flex flex-col flex-1">
                  <div
                    className={`w-fit p-3 rounded-lg bg-gradient-to-r ${project.color} mb-3`}
                  >
                    <Folder className="text-white" size={20} />
                  </div>

                  <h3 className="text-lg font-bold mb-1">{project.title}</h3>

                  <p className="text-sm text-gray-500 mb-3">{project.period}</p>

                  <p className="text-sm text-gray-700 mb-4 flex-1">
                    {project.description}
                  </p>

                  {/* TECH STACK */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full bg-gray-100 border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* LINKS */}
                  <div className="flex gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 text-sm border rounded-lg
                                   hover:border-blue-500 hover:text-blue-600 transition"
                      >
                        GitHub
                      </a>
                    )}

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`px-4 py-2 text-sm text-white rounded-lg
                                    bg-gradient-to-r ${project.color}
                                    hover:opacity-90 transition`}
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
