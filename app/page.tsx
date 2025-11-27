"use client";

import Image from "next/image";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-12 h-16 bg-white my-2">
        <div className="flex items-center">
          <Image src="/images/logo.png" alt="Alef Academy" width={200} height={55} />
        </div>
        <div className="flex items-center gap-10">
          <button onClick={() => scrollToSection("accueil")} className="text-gray-900 font-medium text-sm hover:text-[#0D9488]">Accueil</button>
          <button onClick={() => scrollToSection("programme")} className="text-gray-900 font-medium text-sm hover:text-[#0D9488]">Le Programme</button>
          <button onClick={() => scrollToSection("competences")} className="text-gray-900 font-medium text-sm hover:text-[#0D9488]">Compétences</button>
          <button onClick={() => scrollToSection("pour-qui")} className="text-gray-900 font-medium text-sm hover:text-[#0D9488]">Pour Qui</button>
          <button onClick={() => scrollToSection("candidature")} className="text-gray-900 font-medium text-sm hover:text-[#0D9488]">Candidature</button>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => scrollToSection("candidature")} className="bg-[#0D9488] text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-[#0a7a6f] transition-colors flex items-center gap-2">
            Postuler
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </nav>

      {/* Announcement Banner */}
      <div className="bg-[#E63946] text-white py-2.5 overflow-hidden">
        <div className="flex whitespace-nowrap animate-scroll">
          <span className="inline-block px-8 text-xs font-bold tracking-[0.15em] uppercase">
            PASSER DU POTENTIEL AU PROFIL IMMÉDIATEMENT EMPLOYABLE
          </span>
          <span className="inline-block px-8 text-xs font-bold tracking-[0.15em] uppercase">
            15 JOURS POUR PASSER DU POTENTIEL AU PROFIL IMMÉDIATEMENT EMPLOYABLE
          </span>
          <span className="inline-block px-8 text-xs font-bold tracking-[0.15em] uppercase">
            PASSER DU POTENTIEL AU PROFIL IMMÉDIATEMENT EMPLOYABLE
          </span>
          <span className="inline-block px-8 text-xs font-bold tracking-[0.15em] uppercase">
            15 JOURS POUR PASSER DU POTENTIEL AU PROFIL IMMÉDIATEMENT EMPLOYABLE
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section id="accueil" className="relative py-12 px-8 overflow-hidden">
        {/* Background gradient - only on right side */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white to-[#D5F0EF]"></div>
        
        <div className="relative max-w-6xl mx-auto">
          {/* Features */}
          <div className="flex justify-center gap-16 mb-8">
            <div className="flex items-center gap-2.5">
              <svg className="w-[16px] h-[16px] text-[#E63946]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M5 13l4 4L19 7"/>
              </svg>
              <span className="text-[#1a1a1a] text-[16px] font-normal tracking-[1.4px]">8 jours de formation structurée</span>
            </div>
            <div className="flex items-center gap-2.5">
              <svg className="w-[16px] h-[16px] text-[#E63946]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M5 13l4 4L19 7"/>
              </svg>
              <span className="text-[#1a1a1a] text-[16px] font-normal tracking-[1.4px]">7 jours d'immersion showroom</span>
            </div>
          </div>

          {/* Main Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-6 mb-4">
              <div className="relative inline-block px-8 py-4">
                {/* Hand-drawn border SVG */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 426 100" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                  <path d="M8.42638 0.75C134.495 5.70839 261.254 5.81013 422.427 3.79543M4.62394 1.29288C97.5391 4.77729 191.44 3.7339 422.412 3.42012M423.673 1.10293C424.868 35.9486 425.819 78.9444 422.225 94.6032M419.299 3.18557C418.455 24.0136 420.879 47.6953 419.552 95.5845M422.045 97.2461C276.168 89.6373 136.34 93.8007 6.64674 95.4647M419.803 96.6835C288.361 99.7759 149.747 99.6748 3.32214 94.4778M7.26973 94.1422C-1.19087 67.8209 4.7653 43.4555 0.750061 1.58724M2.00969 94.9348C4.84357 57.4825 9.47101 21.7165 6.52532 1.39519" stroke="#0D9488" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
                <span className="relative text-[#0D9488] text-[42px] font-black tracking-[0.12em] leading-none" style={{ fontFamily: 'Arial Black, sans-serif' }}>
                  PLUG & SELL
                </span>
              </div>
              <span className="text-black text-[52px] font-black leading-none">—</span>
            </div>
            <h1 className="text-[64px] font-black text-black tracking-tight leading-[0.95] mb-6" style={{ fontFamily: 'Arial Black, sans-serif' }}>
              ÉDITION AUTOMOBILE
            </h1>
            <p className="text-[#5a5a5a] text-[18px] mx-auto font-medium tracking-[0.5px] whitespace-nowrap px-4" style={{ fontFamily: 'Inter, sans-serif' }}>
              Le programme intensif qui propulse les talents commerciaux vers l'emploi dans le secteur automobile.
            </p>
          </div>

          {/* Social Proof */}
          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="flex -space-x-2.5">
              <div className="w-11 h-11 rounded-full border-[3px] border-white overflow-hidden shadow-sm">
                <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600"></div>
              </div>
              <div className="w-11 h-11 rounded-full border-[3px] border-white overflow-hidden shadow-sm">
                <div className="w-full h-full bg-gradient-to-br from-red-400 to-red-600"></div>
              </div>
              <div className="w-11 h-11 rounded-full border-[3px] border-white overflow-hidden shadow-sm">
                <div className="w-full h-full bg-gradient-to-br from-blue-300 to-blue-500"></div>
              </div>
              <div className="w-11 h-11 rounded-full border-[3px] border-white overflow-hidden shadow-sm">
                <div className="w-full h-full bg-gradient-to-br from-teal-400 to-teal-600"></div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-[18px] h-[18px] text-[#FFB800]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
              <span className="text-[#0D9488] font-medium text-sm">200+ reviews</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center justify-center gap-3">
            <button onClick={() => scrollToSection("candidature")} className="bg-[#0D9488] text-white px-7 py-3 rounded-lg font-semibold text-sm hover:bg-[#0a7a6f] transition-colors">
              Postuler maintenant
            </button>
            <button onClick={() => scrollToSection("programme")} className="bg-white text-black px-7 py-3 rounded-lg font-semibold text-sm border-2 border-black hover:bg-gray-50 transition-colors">
              Découvrir le programme
            </button>
          </div>
        </div>
      </section>

      {/* Contexte / Problème Section */}
      <section id="contexte" className="relative py-20 px-8 overflow-hidden">
        {/* Background gradient - same as hero */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white to-[#D5F0EF]"></div>

        <div className="relative max-w-6xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#001243] mb-6 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
            Le secteur automobile change. Les profils commerciaux doivent suivre.
          </h2>
          
          <p className="text-lg lg:text-xl text-[#032f45] text-center mb-12 max-w-4xl mx-auto leading-relaxed tracking-wide" style={{ fontFamily: 'Inter, sans-serif' }}>
            Nouvelles motorisations, showrooms digitalisés, clients mieux informés que jamais : la vente automobile vit une transformation profonde.
          </p>

          <p className="text-[#001243] text-[16px] font-semibold text-center mb-8" style={{ fontFamily: 'Inter, sans-serif' }}>
            Les réseaux cherchent désormais des commerciaux capables de :
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
            <div className="rounded-2xl border-[3px] border-[#0D9488] border-l-[6px] bg-white p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <svg className="w-8 h-8 text-[#0D9488] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>
                </svg>
                <p className="text-[17px] text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Comprendre les technologies EV et hybrides
                </p>
              </div>
            </div>

            <div className="rounded-2xl border-[3px] border-[#0D9488] border-l-[6px] bg-white p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <svg className="w-8 h-8 text-[#0D9488] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
                <p className="text-[17px] text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Gérer un pipeline CRM de manière rigoureuse
                </p>
              </div>
            </div>

            <div className="rounded-2xl border-[3px] border-[#0D9488] border-l-[6px] bg-white p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <svg className="w-8 h-8 text-[#0D9488] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
                <p className="text-[17px] text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Conclure avec méthode
                </p>
              </div>
            </div>

            <div className="rounded-2xl border-[3px] border-[#0D9488] border-l-[6px] bg-white p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-4">
                <svg className="w-8 h-8 text-[#0D9488] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 16v-4"/>
                  <path d="M12 8h.01"/>
                </svg>
                <p className="text-[17px] text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Offrir une expérience client premium
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#001243] rounded-2xl p-8 text-center">
            <p className="text-white text-[20px] font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
              Le problème : peu de profils réellement opérationnels dès la première semaine en showroom.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="programme" className="relative py-20 px-8 overflow-hidden">
        {/* Background gradient - same as hero */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white to-[#D5F0EF]"></div>

        <div className="relative max-w-7xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#001243] mb-6 text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
            Plug & Sell : un accélérateur de talents commerciaux
          </h2>
          
          <p className="text-lg text-[#032f45] text-center mb-12 max-w-3xl mx-auto" style={{ fontFamily: 'Inter, sans-serif' }}>
            Programme intensif, court et sélectif en 15 jours.
          </p>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="rounded-2xl border-[3px] border-[#0D9488] bg-white p-8 text-center">
              <div className="flex justify-center mb-6">
                <svg className="w-12 h-12 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-[#001243] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                8 jours
              </h3>
              <p className="text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                de formation
              </p>
            </div>

            <div className="rounded-2xl border-[3px] border-[#0D9488] bg-white p-8 text-center">
              <div className="flex justify-center mb-6">
                <svg className="w-12 h-12 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <circle cx="12" cy="12" r="6"/>
                  <circle cx="12" cy="12" r="2"/>
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-[#001243] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                7 jours
              </h3>
              <p className="text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                immersion showroom
              </p>
            </div>

            <div className="rounded-2xl border-[3px] border-[#0D9488] bg-white p-8 text-center">
              <div className="flex justify-center mb-6">
                <svg className="w-12 h-12 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#001243] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                Accompagnement
              </h3>
              <p className="text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                orienté résultats
              </p>
            </div>

            <div className="rounded-2xl border-[3px] border-[#0D9488] bg-white p-8 text-center">
              <div className="flex justify-center mb-6">
                <svg className="w-12 h-12 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#001243] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                Mise en situation
              </h3>
              <p className="text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                devant décideurs
              </p>
            </div>
          </div>

          {/* Images Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative rounded-2xl overflow-hidden group cursor-pointer">
              <img src="/images/plug-1.jpg" alt="Formation Showroom" className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07211fcc]/80 to-transparent flex items-end p-6">
                <p className="text-white font-bold text-xl" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Formation Showroom
                </p>
              </div>
            </div>
            
            <div className="relative rounded-2xl overflow-hidden group cursor-pointer">
              <img src="/images/plug-2.jpg" alt="Formation Intensive" className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001243]/80 to-transparent flex items-end p-6">
                <p className="text-white font-bold text-xl" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Formation Intensive
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compétences Section */}
      <section id="competences" className="relative py-20 px-8 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white to-[#D5F0EF]"></div>

        <div className="relative max-w-7xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            Des compétences <span className="text-[#0D9488]">immédiatement activables</span> en showroom
          </h2>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#001243] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                Maîtrise des fondamentaux produits
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                Technologies EV, hybrides et motorisations modernes
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#001243] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                Vente moderne & closing
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                Techniques de vente contemporaines et finalisation
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <ellipse cx="12" cy="5" rx="9" ry="3"/>
                  <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
                  <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#001243] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                CRM & pipeline
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                Gestion rigoureuse du parcours client digital
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#001243] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                Posture commerciale
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                Présentation professionnelle et communication efficace
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#001243] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                Gestion situations sensibles
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                Résolution de conflits et situations complexes
              </p>
            </div>

            {/* Card 6 */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                  <line x1="8" y1="21" x2="16" y2="21"/>
                  <line x1="12" y1="17" x2="12" y2="21"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#001243] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                Pitch final professionnel
              </h3>
              <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                Présentation convaincante devant décideurs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Phases Section */}
      <section id="pour-qui" className="relative py-20 px-8 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white to-[#D5F0EF]"></div>

        <div className="relative max-w-6xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            À qui s'adresse <span className="text-[#0D9488]">Plug & Sell</span> ?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Jeunes Talents */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-[#D1FAE5] rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                    <path d="M2 17l10 5 10-5"/>
                    <path d="M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#001243]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Jeunes talents
                </h3>
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#0D9488] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Démarrer une carrière prometteuse dans l'automobile
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#0D9488] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Formation exigeante et reconnue par les professionnels
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#0D9488] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Employabilité rapide et concrète
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#0D9488] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Se démarquer auprès des recruteurs
                  </span>
                </li>
              </ul>
            </div>

            {/* Entreprises & Recruteurs */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-[#DBEAFE] rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-[#001243]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-[#001243]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Entreprises & recruteurs
                </h3>
              </div>

              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#001243] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Vivier de talents pré-qualifiés et motivés
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#001243] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Réduction de la courbe d'intégration
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#001243] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Profils déjà formés aux standards du secteur
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#001243] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Gain de temps et d'efficacité en recrutement
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Résultats Section */}
      <section id="resultats" className="relative py-20 px-8 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white to-[#D5F0EF]"></div>

        <div className="relative max-w-7xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-bold text-center mb-16" style={{ fontFamily: 'Inter, sans-serif' }}>
            Des résultats <span className="text-[#0D9488]">concrets</span> pour les talents et les entreprises
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Pour les Talents */}
            <div>
              <div className="inline-block bg-gray-100 px-6 py-3 rounded-full mb-8">
                <h3 className="text-xl font-bold text-[#001243]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Pour les Talents
                </h3>
              </div>

              <div className="space-y-4">
                <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 flex items-center gap-4 hover:shadow-lg transition-all hover:border-[#0D9488]">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                    </svg>
                  </div>
                  <p className="text-[#001243] font-medium text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Compréhension approfondie du métier
                  </p>
                </div>

                <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 flex items-center gap-4 hover:shadow-lg transition-all hover:border-[#0D9488]">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                    </svg>
                  </div>
                  <p className="text-[#001243] font-medium text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Confiance et assurance professionnelle
                  </p>
                </div>

                <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 flex items-center gap-4 hover:shadow-lg transition-all hover:border-[#0D9488]">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                  </div>
                  <p className="text-[#001243] font-medium text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Personal branding et différenciation
                  </p>
                </div>
              </div>
            </div>

            {/* Pour les Entreprises */}
            <div>
              <div className="inline-block bg-gray-100 px-6 py-3 rounded-full mb-8">
                <h3 className="text-xl font-bold text-[#001243]" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Pour les Entreprises
                </h3>
              </div>

              <div className="space-y-4">
                <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 flex items-center gap-4 hover:shadow-lg transition-all hover:border-[#001243]">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#001243]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                      <circle cx="9" cy="7" r="4"/>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                  </div>
                  <p className="text-[#001243] font-medium text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Profils mobilisables immédiatement
                  </p>
                </div>

                <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 flex items-center gap-4 hover:shadow-lg transition-all hover:border-[#001243]">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#001243]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                    </svg>
                  </div>
                  <p className="text-[#001243] font-medium text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Meilleure conversion commerciale
                  </p>
                </div>

                <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 flex items-center gap-4 hover:shadow-lg transition-all hover:border-[#001243]">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#001243]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                  </div>
                  <p className="text-[#001243] font-medium text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Expérience client supérieure
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modalités & Candidature Section */}
      <section id="candidature" className="relative py-20 px-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white to-[#D5F0EF]"></div>
          <div className="relative max-w-6xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold text-center mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
              Modalités & <span className="text-[#0D9488]">dépôt de candidature</span>
            </h2>
            
            <p className="text-lg text-[#032f45] text-center mb-12" style={{ fontFamily: 'Inter, sans-serif' }}>
              Programme payant, effectif limité. Sélection rigoureuse.
            </p>

            {/* Modalités Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <p className="text-gray-600 text-sm mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Lieu</p>
                <p className="text-2xl font-bold text-[#001243]" style={{ fontFamily: 'Inter, sans-serif' }}>Casablanca</p>
              </div>

              <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                </div>
                <p className="text-gray-600 text-sm mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Durée</p>
                <p className="text-2xl font-bold text-[#001243]" style={{ fontFamily: 'Inter, sans-serif' }}>15 jours</p>
              </div>

              <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <p className="text-gray-600 text-sm mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>Places</p>
                <p className="text-2xl font-bold text-[#001243]" style={{ fontFamily: 'Inter, sans-serif' }}>Limitées</p>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-white rounded-2xl border-2 border-gray-200 p-8 mb-12 text-center">
              <p className="text-lg text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
                Vous souhaitez rejoindre la prochaine cohorte Plug & Sell ? Remplissez le formulaire ci-dessous.
              </p>
            </div>

            {/* Formulaire */}
            <ContactForm />
          </div>
      </section>

      {/* Footer */}
<footer className="bg-[#001243] text-white py-16 px-8">
  <div className="max-w-7xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
      {/* Left Section */}
      <div>
        <div className="mb-6">
          <h3 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
            <span className="text-[#0D9488]">Plug</span> & Sell
          </h3>
          <p className="text-gray-300 mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
            ALEF Academy & ALEF Recrutement
          </p>
          <p className="text-gray-300" style={{ fontFamily: 'Inter, sans-serif' }}>
            Programme Plug & Sell — Édition Automobile
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-xl font-bold mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
            Contact
          </h4>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            <a href="mailto:contact@plugandsell.ma" className="text-gray-300 hover:text-[#0D9488] transition-colors" style={{ fontFamily: 'Inter, sans-serif' }}>
              contact@plugandsell.ma
            </a>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <span className="text-gray-300" style={{ fontFamily: 'Inter, sans-serif' }}>
              +212 (0)6 37 20 84 55
            </span>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span className="text-gray-300" style={{ fontFamily: 'Inter, sans-serif' }}>
              Casablanca, Maroc
            </span>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex flex-col items-end justify-between">
        <div className="text-right">
          <h4 className="text-xl font-bold mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
            Suivez-nous
          </h4>
          <div className="flex gap-4">
            <a href="https://ma.linkedin.com/company/alef-academy-morocc" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#0D9488] transition-colors">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/alefacademy1/" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#0D9488] transition-colors">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#0D9488] transition-colors">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="border-t border-white/10 pt-8 text-center">
      <p className="text-gray-400 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
        © 2025 Plug & Sell - ALEF Academy. Tous droits réservés.
      </p>
    </div>
  </div>
</footer>

    </div>
  );
}