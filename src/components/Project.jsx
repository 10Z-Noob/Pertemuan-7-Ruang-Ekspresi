import React from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

export default function Project() {
  const projects = [
    {
      title: "Creative Portfolio Platform",
      desc: "Platform showcase karya mahasiswa dengan sistem rating dan feedback komunitas",
      tag: "UI/UX Design",
      team: [
        { name: "Budi Santoso", role: "Frontend Developer" },
        { name: "Siti Aminah", role: "UI/UX Designer" },
        { name: "Agus Wijaya", role: "Backend" },
      ],
      img: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg",
    },
    {
      title: "Smart Classroom App",
      desc: "Aplikasi monitoring kelas berbasis IoT.",
      tag: "Product",
      team: [
        { name: "Dewi Lestari", role: "Product" },
        { name: "Riko Pratama", role: "Fullstack" },
      ],
      img: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg",
    },
    {
      title: "AI Study Assistant",
      desc: "Asisten belajar berbasis kecerdasan buatan.",
      tag: "AI",
      team: [
        { name: "Andi Kurniawan", role: "Data Analyst" },
        { name: "Maya R.", role: "Frontend" },
      ],
      img: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg",
    },
  ];

  const [index, setIndex] = React.useState(0);
  const [anim, setAnim] = React.useState(false);

  const changeSlide = (newIndex) => {
    if (newIndex === index) return;
    setAnim(true);
    setTimeout(() => {
      setIndex(newIndex);
      setAnim(false);
    }, 300);
  };

  const next = () => changeSlide((index + 1) % projects.length);
  const prev = () => changeSlide((index - 1 + projects.length) % projects.length);

  const p = projects[index];

  const initials = (name) =>
    name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('');

  return (
    <section className="py-16 px-6 md:px-10 bg-pink-50">
      <div className="max-w-6xl mx-auto text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
          Showcase <span className="text-sky-700">Student Projects</span>
        </h2>
        <p className="text-sm text-gray-500 mt-2">Karya-karya inovatif yang telah dihasilkan oleh mahasiswa dalam program Ruang Ekspresi</p>
      </div>

      <div className="relative">
        {/* left nav outside card */}
        <button
          onClick={prev}
          aria-label="Previous"
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-20 w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:scale-105"
        >
          <ChevronLeft className="w-5 h-5 text-gray-700" />
        </button>

        <div className="mx-auto max-w-6xl bg-white rounded-2xl p-6 md:p-10 shadow-lg overflow-hidden">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Left column */}
            <div className={`md:w-1/2 transition-all duration-300 ${anim ? 'opacity-0 translate-x-6' : 'opacity-100 translate-x-0'}`}>
              <span className="inline-block bg-sky-100 text-sky-700 text-xs px-3 py-1 rounded-full mb-4">{p.tag}</span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800 mb-3">{p.title}</h3>
              <p className="text-gray-600 mb-5 max-w-md">{p.desc}</p>

              <div className="mb-5">
                <p className="text-sm font-semibold text-gray-700 mb-3">Tim Pembuat :</p>
                <ul className="space-y-3">
                  {p.team.map((t, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-700 shadow-sm">
                        {initials(t.name)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-800">{t.name}</div>
                        <div className="text-xs text-gray-500">{t.role}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#"
                className="inline-flex items-center gap-2 bg-sky-700 text-white px-4 py-2 rounded-md shadow hover:bg-sky-800"
              >
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            </div>

            {/* Right column (image) */}
            <div className={`md:w-1/2 flex justify-center md:justify-end transition-all duration-300 ${anim ? 'opacity-0 -translate-x-6' : 'opacity-100 translate-x-0'}`}>
              <div className="rounded-xl overflow-hidden p-1">
                <img src={p.img} alt={p.title} className="w-[520px] max-w-full h-auto rounded-xl object-cover" />
              </div>
            </div>
          </div>
        </div>

        {/* right nav outside card */}
        <button
          onClick={next}
          aria-label="Next"
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-20 w-10 h-10 bg-white rounded-full shadow flex items-center justify-center hover:scale-105"
        >
          <ChevronRight className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      {/* dots */}
      <div className="flex justify-center mt-6 gap-3">
        {projects.map((_, i) => (
          <button
            key={i}
            onClick={() => changeSlide(i)}
            className={`w-3 h-3 rounded-full ${i === index ? 'bg-sky-700' : 'bg-gray-300'}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}