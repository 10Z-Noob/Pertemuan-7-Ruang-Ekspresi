import React from 'react';

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto items-center justify-center py-12 md:py-20 px-6 md:px-12">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* center seluruh baris pada semua ukuran */}
        <div className="mx-auto flex flex-col md:flex-row items-center justify-center gap-10 w-full">
          {/* Teks & Tombol */}
          <div className="space-y-6">
            <h1 className="text-3xl md:text-6xl font-bold leading-tight text-gray-800">
              <span className="text-sky-700">RUANG EKSPRESI</span> : Wadah kreatif & Kompetitif Mahasiswa
            </h1>

            <div className="flex flex-wrap gap-3 mt-6">
              {([
                { label: 'Ideation', color: 'bg-yellow-200 text-gray-600' },
                { label: 'Creation', color: 'bg-green-200 text-gray-600' },
                { label: 'Collaboration', color: 'bg-blue-200 text-gray-600' },
                { label: 'Guidance & Support', color: 'bg-rose-300 text-gray-600' },
              ]).map((item, index) => (
                <span
                  key={index}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${item.color} transition-transform hover:scale-105`}
                >
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          {/* Gambar - tetap di tengah dan tidak memaksa lebar 1/2 */}
          <div className="md:w-1/2 flex justify-center md:justify-end">
            <img
              src="src/assets/Hero1.png"
              alt="Mahasiswa bekerja sama dalam ruang kreatif"
              className="w-72 md:w-96 max-w-full mx-auto md:mx-0"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
