import { FileText } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Publications = () => {
  const { elementRef, isVisible } = useIntersectionObserver();

  return (
    <section id="publications" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div
          ref={elementRef}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 text-gray-900">
            Publications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-12 rounded-full"></div>

          <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-6">
              <div className="p-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex-shrink-0">
                <FileText className="text-white" size={32} />
              </div>

              <div className="flex-1">
                <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-3">
                  IEEE Publication
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">
                  Intelligent Intravenous Fluid Monitoring System for Health Surveillance
                  Applications for Multiple Patients
                </h3>

                <p className="text-gray-700 leading-relaxed mb-4">
                  Published a research paper on an automated IV fluid monitoring system designed
                  for real-time health surveillance of multiple patients. The system enables timely
                  alerts, improves patient safety, and leverages embedded systems, sensors, and IoT
                  technologies.
                </p>

                <div className="flex flex-wrap gap-2">
                  {['IoT', 'Embedded Systems', 'Healthcare', 'Real-time Monitoring', 'Sensors'].map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-full text-sm text-gray-700 border border-blue-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Publications;
