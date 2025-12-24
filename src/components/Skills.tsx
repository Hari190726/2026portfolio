import {
  Code,
  Database,
  Wrench,
  TrendingUp,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useEffect, useState } from 'react';

const Skills = () => {
  const [current, setCurrent] = useState(0);

  const skillCategories = [
    {
      title: 'Languages',
      icon: Code,
      skills: ['Python', 'JavaScript', 'SQL']
    },
    {
      title: 'Web Development',
      icon: Code,
      skills: ['HTML', 'CSS', 'Bootstrap', 'React.js', 'Node.js', 'Express.js', 'Next.js']
    },
    {
      title: 'Data Science',
      icon: TrendingUp,
      skills: ['NumPy', 'Pandas', 'Matplotlib', 'Data Cleaning', 'Data Analysis']
    },
    {
      title: 'Databases',
      icon: Database,
      skills: ['MySQL', 'SQLite', 'MongoDB']
    },
    {
      title: 'Tools & Others',
      icon: Wrench,
      skills: ['Git', 'GitHub', 'Figma']
    }
  ];

  // Auto slide every 2 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === skillCategories.length - 1 ? 0 : prev + 1
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="skills" className="py-24 bg-gray-50 overflow-hidden">
      <h2 className="text-4xl font-bold text-center mb-14">Skills</h2>

      <div className="relative max-w-4xl mx-auto overflow-hidden">
        {/* Slider Track */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="min-w-full px-6"
            >
              <div className="bg-white rounded-3xl shadow-xl p-10">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="p-4 bg-blue-100 rounded-2xl">
                    <category.icon size={30} className="text-blue-600" />
                  </div>
                  <h3 className="text-3xl font-bold">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-6 py-3 bg-gray-100 rounded-full text-sm font-medium
                      hover:bg-blue-600 hover:text-white transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Arrows */}
        <button
          onClick={() =>
            setCurrent(current === 0 ? skillCategories.length - 1 : current - 1)
          }
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white shadow-lg rounded-full hover:bg-blue-600 hover:text-white transition"
        >
          <ChevronLeft />
        </button>

        <button
          onClick={() =>
            setCurrent(
              current === skillCategories.length - 1 ? 0 : current + 1
            )
          }
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white shadow-lg rounded-full hover:bg-blue-600 hover:text-white transition"
        >
          <ChevronRight />
        </button>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-8">
          {skillCategories.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition ${
                current === index
                  ? 'bg-blue-600 scale-125'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
