import { Trophy, Award, Target, Code } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Achievements = () => {
  const { elementRef, isVisible } = useIntersectionObserver();

  const achievements = [
    {
      icon: Award,
      title: 'UI/UX Excellence Award',
      organization: 'NxtWave',
      description: 'Recognized for outstanding user interface and user experience design skills',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Trophy,
      title: 'DSA Sprint Exam',
      organization: 'NxtWave',
      description: 'Achieved full marks demonstrating strong data structures and algorithms knowledge',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Target,
      title: 'Data Cleaning Automation',
      organization: 'GradTwin',
      description: 'Recognized for automating data cleaning workflows and improving efficiency',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Code,
      title: '200+ Coding Challenges',
      organization: 'Various Platforms',
      description: 'Successfully solved over 200 coding challenges demonstrating problem-solving expertise',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
      <div className="max-w-6xl mx-auto">
        <div
          ref={elementRef}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 text-gray-900">
            Achievements & Honors
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-12 rounded-full"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 bg-gradient-to-r ${achievement.color} rounded-lg flex-shrink-0`}>
                    <achievement.icon className="text-white" size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{achievement.title}</h3>
                    <p className="text-blue-600 font-semibold text-sm mb-2">{achievement.organization}</p>
                    <p className="text-gray-700 leading-relaxed">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl shadow-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4 text-center">Additional Accomplishments</h3>
            <ul className="space-y-3 max-w-3xl mx-auto">
              <li className="flex items-start gap-3">
                <span className="text-cyan-200 mt-1">✓</span>
                <span>Built Airport Information API with Node.js,and SQLite featuring relational schema design and secure endpoints</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-200 mt-1">✓</span>
                <span>Completed advanced training in Web Development, JavaScript, and DBMS</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-cyan-200 mt-1">✓</span>
                <span>Demonstrated strong analytical, UI design, and problem-solving skills across multiple projects</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
