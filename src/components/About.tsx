import { GraduationCap, Calendar } from "lucide-react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

const About = () => {
  const { elementRef, isVisible } = useIntersectionObserver();

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div
          ref={elementRef}
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 text-gray-900">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-12 rounded-full"></div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-blue-100 rounded-lg">
                <GraduationCap className="text-blue-600" size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Education
                </h3>
                <p className="text-lg text-gray-800 font-semibold">
                  Bachelor of Engineering in Electronics and Communication
                </p>
                <p className="text-gray-600 mt-1">
                  S.A. Engineering College, Chennai, India
                </p>
                <div className="flex items-center gap-2 mt-2 text-gray-600">
                  <Calendar size={16} />
                  <span>January 2021 – April 2025</span>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4 text-gray-700 leading-relaxed">
              <p className="text-lg">
                I am an Electronics and Communication Engineering student with a
                strong foundation in full-stack web development I have hands-on experience with the MERN stack and
                Python through real-world projects and internships, and I enjoy
                building scalable web applications, automating workflows, and
                solving complex problems.
              </p>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
              <h4 className="font-semibold text-gray-900 mb-3">
                Relevant Coursework:
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  "Programming Foundations",
                  "Dynamic Web Applications",
                  "JavaScript Essentials",
                  "Responsive Web Design",
                  "Node.js",
                  "React.js",
                  "Database Management",
                ].map((course) => (
                  <span
                    key={course}
                    className="px-4 py-2 bg-white rounded-full text-sm text-gray-700 shadow-sm"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
