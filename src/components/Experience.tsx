import { Briefcase, Calendar } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Experience = () => {
  const { elementRef, isVisible } = useIntersectionObserver();

  const experiences = [
    {
      title: 'Data Science Intern',
      company: 'GradTwin',
      location: 'Chennai',
      period: 'Oct 2024 – Feb 2025',
      description: 'Automated data preprocessing and cleaning; performed exploratory data analysis on pharmacy datasets to extract meaningful insights.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Frontend Development Intern',
      company: 'Lystloc',
      location: 'Chennai',
      period: 'Nov 2025',
      description: 'Worked with Next.js and developed multiple live landing pages deployed on the company\'s official website.',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      title: 'MERN Stack Trainee',
      company: 'Jerusalem College',
      location: 'Chennai',
      period: 'Sep 2024',
      description: 'Completed hands-on full-stack training using MongoDB, Express.js, React.js, and Node.js.',
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Technical Trainer',
      company: 'Talentz Edge Company',
      location: 'Chennai',
      period: 'Oct 2025',
      description: 'Delivered sessions on programming fundamentals, web development concepts, and problem-solving techniques.',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div
          ref={elementRef}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 text-gray-900">
            Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-12 rounded-full"></div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-cyan-600 hidden md:block"></div>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="md:pl-20">
                    <div className="absolute left-6 top-6 w-5 h-5 bg-white border-4 border-blue-600 rounded-full hidden md:block"></div>

                    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 bg-gradient-to-r ${exp.color} rounded-lg flex-shrink-0`}>
                          <Briefcase className="text-white" size={24} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-1">{exp.title}</h3>
                          <p className="text-lg text-blue-600 font-semibold mb-2">
                            {exp.company} {exp.location && `• ${exp.location}`}
                          </p>
                          {exp.period && (
                            <div className="flex items-center gap-2 text-gray-600 mb-3">
                              <Calendar size={16} />
                              <span className="text-sm">{exp.period}</span>
                            </div>
                          )}
                          <p className="text-gray-700 leading-relaxed">{exp.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
