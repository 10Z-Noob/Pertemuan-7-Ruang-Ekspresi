// ...existing code...
import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const commentsData = [
  {
    name: 'Budi Santoso',
    role: 'Mahasiswa Sistem Informasi',
    text: 'Kolaborasi antar disiplin ilmu di sini luar biasa. Saya belajar banyak hal dari teman-teman dari jurusan lain.',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=80',
  },
  {
    name: 'Siti Aminah',
    role: 'Mahasiswi Desain',
    text: 'Lingkungannya suportif dan mentornya sangat membantu dalam mengasah skill UI/UX saya.',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=80',
  },
  {
    name: 'Agus Wijaya',
    role: 'Mahasiswa Backend',
    text: 'Project nyata dan mentoring membuat portofolio saya jadi lebih kuat — pengalaman berharga.',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=80',
  },
  {
    name: 'Dewi Lestari',
    role: 'Mahasiswi Product',
    text: 'Sesi mentoring dan career talks membantu memperjelas arah karier saya.',
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=80',
  },
  {
    name: 'Riko Pratama',
    role: 'Mahasiswa Fullstack',
    text: 'Banyak kesempatan kolaborasi antar tim yang membuat proses belajar terasa realistis.',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=80',
  },
];

export default function Comment() {
  const containerRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  // scroll by one card (approx)
  const scrollByCard = (direction = 1) => {
    const container = containerRef.current;
    if (!container) return;
    const card = container.querySelector('[data-card]');
    const gap = 24; // must match gap-x in tailwind below (gap-6 = 1.5rem = 24px)
    const cardWidth = card ? card.getBoundingClientRect().width : 320;
    container.scrollBy({ left: direction * (cardWidth + gap), behavior: 'smooth' });
  };

  const prev = () => scrollByCard(-1);
  const next = () => scrollByCard(1);

  useEffect(() => {
    const c = containerRef.current;
    if (!c) return;

    const updateButtons = () => {
      setCanPrev(c.scrollLeft > 10);
      setCanNext(c.scrollLeft + c.clientWidth + 10 < c.scrollWidth);
    };

    updateButtons();
    c.addEventListener('scroll', updateButtons);
    window.addEventListener('resize', updateButtons);
    return () => {
      c.removeEventListener('scroll', updateButtons);
      window.removeEventListener('resize', updateButtons);
    };
  }, []);

  return (
    <section className="py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-800">Testimoni</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              aria-label="Previous comments"
              disabled={!canPrev}
              className={`w-10 h-10 rounded-full bg-white shadow flex items-center justify-center ${!canPrev ? 'opacity-40 cursor-not-allowed' : 'hover:scale-105'}`}
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={next}
              aria-label="Next comments"
              disabled={!canNext}
              className={`w-10 h-10 rounded-full bg-white shadow flex items-center justify-center ${!canNext ? 'opacity-40 cursor-not-allowed' : 'hover:scale-105'}`}
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>

        <div
          ref={containerRef}
          className="overflow-x-auto no-scrollbar -mx-3 px-3"
          style={{ scrollBehavior: 'smooth' }}
        >
          <div className="flex gap-6">
            {commentsData.map((c, i) => (
              <article
                key={i}
                data-card
                className="w-80 min-w-[320px] bg-white rounded-xl p-5 shadow-md flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <img src={c.avatar} alt={c.name} className="w-12 h-12 rounded-full object-cover shadow-sm" />
                  <div>
                    <div className="font-semibold text-gray-800">{c.name}</div>
                    <div className="text-xs text-sky-600">{c.role}</div>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-1 flex-1">{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
// ...existing code...