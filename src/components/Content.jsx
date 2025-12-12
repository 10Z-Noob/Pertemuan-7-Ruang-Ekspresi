import React, { useEffect, useRef } from 'react';
import { Calendar, Clock, MessageCircle, BookOpen, Code, User } from 'lucide-react';

export default function Content() {
  const sectionRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionRefs.current.forEach((section) => {
      if (section) {
        section.classList.add('opacity-0', 'translate-y-6', 'transition-all', 'duration-700', 'ease-out');
        observer.observe(section);
      }
    });

    return () => {
      sectionRefs.current.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <div className="bg-white py-2">
      {/* Bagian 1: Judul & Deskripsi */}
      <div
        ref={(el) => (sectionRefs.current[0] = el)}
        className="container mx-auto px-4 py-8"
      >
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Jadwal & <span className="text-sky-700">Program Kegiatan</span>
        </h1>
        <p className="text-center mt-4 text-gray-600 max-w-2xl mx-auto">
          Program terstruktur yang dirancang untuk mengoptimalkan pembelajaran dan pengembangan skill Setiap Sabtu
        </p>
      </div>

      {/* Bagian 2: Jadwal Setiap Sabtu */}
      <div
        ref={(el) => (sectionRefs.current[1] = el)}
        className="container rounded-b-md shadow-md mx-auto px-8 py-8"
      >
        <div className="flex items-center justify-center mb-6 ">
          <Calendar className="w-6 h-6 text-sky-700 mr-2" />
          <h2 className="text-xl font-semibold text-sky-700">Setiap Sabtu</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sesi Pagi */}
          <div className=" from-yellow-200 to-green-200 p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-start">
              <div className=" w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                <Clock className="w-7 h-7 text-sky-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Sesi Pagi</h3>
                <p className="text-xl font-bold text-sky-700 mt-1">09.00 - 12.00 WIB</p>
                <p className="text-sm text-gray-700 mt-2">
                  Workshop, Career Talks, dan Extra Classes intensif
                </p>
              </div>
            </div>
          </div>

          {/* Sesi Sore */}
          <div className="rounded-lg  from-yellow-200 to-green-200 p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-start">
              <div className=" w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                <Clock className="w-7 h-7 text-sky-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Sesi Sore</h3>
                <p className="text-xl font-bold text-sky-700 mt-1">16.00 - 19.00 WIB</p>
                <p className="text-sm text-gray-700 mt-2">
                  Project Work, Mentoring, dan Collaboration Session
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bagian 3: Program Kegiatan */}
      <div
        ref={(el) => (sectionRefs.current[2] = el)}
        className="container mx-auto px-4 py-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Career Talks',
              desc: 'Sesi sharing dari praktisi industri dan alumni sukses',
              bgColor: 'bg-yellow-200',
              iconBg: 'bg-yellow-300',
              iconColor: 'text-yellow-700',
              icon: <MessageCircle className="h-6 w-6" />,
            },
            {
              title: 'Extra Classes',
              desc: 'Kelas tambahan skill development dan workshop teknis',
              bgColor: 'bg-green-200',
              iconBg: 'bg-green-300',
              iconColor: 'text-green-700',
              icon: <BookOpen className="h-6 w-6" />,
            },
            {
              title: 'Project Work',
              desc: 'Mengerjakan project nyata dengan bimbingan mentor',
              bgColor: 'bg-blue-200',
              iconBg: 'bg-blue-300',
              iconColor: 'text-blue-700',
              icon: <Code className="h-6 w-6" />,
            },
            {
              title: 'Mentoring',
              desc: 'Sesi konsultasi personal dengan mentor berpengalaman',
              bgColor: 'bg-pink-200',
              iconBg: 'bg-pink-300',
              iconColor: 'text-pink-700',
              icon: <User className="h-6 w-6" />,
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`${item.bgColor} rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1`}
            >
              <div className={`${item.iconBg} w-10 h-10 rounded-full flex items-center justify-center mb-4`}>
                <span className={item.iconColor}>{item.icon}</span>
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
