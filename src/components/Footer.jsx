import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0f5f9e] text-white">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand + desc */}
          <div className="md:col-span-2">
            {/* simple SVG logo */}
            <div className="flex items-center gap-3 mb-4">
              <img src="src/assets/white1.png" alt="Ruang Ekspresi Logo putih" className="w-10 mb-4" />
              <img src="src/assets/white2.png" alt="Ruang Ekspresi putih" className="w-17 mb-4" />
            </div>

            <p className="text-sm text-white/90 mb-6 max-w-md">
              Wadah kreatif dan kompetitif untuk mahasiswa yang ingin mengembangkan potensi melalui ideation, creation, collaboration, dan guidance.
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-9 text-white/90 mt-1" />
                <div className="text-white/90">
                  Jl. Ringroad Selatan, Krapilan, Tamanan, Kec. Banguntapan, Bantul, Daerah Istimewa Yogyakarta 55191
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-white/90" />
                <a href="mailto:ruang_ekspresi@webmail.uad.ac.id" className="text-white/90 text-sm">ruang_ekspresi@webmail.uad.ac.id</a>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-white/90" />
                <span className="text-white/90 text-sm">(0274) 511830</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/90">
              <li><a href="#home" className="hover:underline">Home</a></li>
              <li><a href="#about" className="hover:underline">About</a></li>
              <li><a href="#program" className="hover:underline">Program</a></li>
              <li><a href="#projects" className="hover:underline">Projects</a></li>
              <li><a href="#testimonials" className="hover:underline">Testimonials</a></li>
              <li><a href="#contact" className="hover:underline">Contact</a></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-semibold mb-4">Programs</h4>
            <ul className="space-y-2 text-sm text-white/90">
              <li>Career Talks</li>
              <li>Extra Classes</li>
              <li>Project Work</li>
              <li>Mentoring</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="max-w-6xl mx-auto px-6 py-3 text-center text-sm text-white/80">
          © {new Date().getFullYear()} Ruang Ekspresi | All Rights Reserved
        </div>
      </div>
    </footer>
  );
}