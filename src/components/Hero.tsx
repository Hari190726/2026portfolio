import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Download,
  ExternalLink,
} from "lucide-react";
import { useEffect, useState } from "react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/hariprakash2026.pdf";
    link.download = "HariPrakash_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div
            className={`flex-1 space-y-6 transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="inline-block">
              <span className="text-blue-600 font-semibold text-lg animate-pulse">
                Hello, I'm
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Hari Prakash N
            </h1>

            <p className="text-xl sm:text-2xl text-gray-600 font-medium">
              Frontend Developer
            </p>

            <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
              Electronics and Communication Engineering student with expertise
              in MERN stack, Python, and Data Science. Passionate about building
              innovative web applications and solving complex problems.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={handleDownloadResume}
                className="group px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                <Download size={20} className="group-hover:animate-bounce" />
                Download Resume
              </button>

              <a
                href="#contact"
                className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300"
              >
                Contact Me
              </a>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/Hari190726"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 text-gray-700 hover:text-blue-600"
              >
                <Github size={24} />
              </a>
              <a
                href="https://portfoliohp1907.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 text-gray-700 hover:text-blue-600"
              >
                <ExternalLink size={24} />
              </a>
              <a
                href="mailto:hp138644@gmail.com"
                className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 text-gray-700 hover:text-blue-600"
              >
                <Mail size={24} />
              </a>
              <a
                href="tel:+917598948804"
                className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 text-gray-700 hover:text-blue-600"
              >
                <Phone size={24} />
              </a>
            </div>
          </div>

          <div
            className={`flex-1 flex justify-center lg:justify-end transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>

              <div
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 
                  bg-gradient-to-br from-blue-600 via-cyan-500 to-blue-700 
                  rounded-full flex items-center justify-center shadow-2xl animate-float overflow-hidden"
              >
                <img
                  src="/Hp.jpg"
                  alt="Hari Prakash"
                  className="w-full h-full object-cover scale-125"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
