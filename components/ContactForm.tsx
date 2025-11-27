"use client";

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    ville: '',
    niveau: '',
    motivation: '',
    rgpd: false
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation RGPD
    if (!formData.rgpd) {
      setStatus('error');
      setMessage('Veuillez accepter les conditions RGPD');
      return;
    }

    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage('✅ Votre candidature a été envoyée avec succès ! Nous vous contacterons bientôt.');
        // Réinitialiser le formulaire
        setFormData({
          nom: '',
          prenom: '',
          email: '',
          telephone: '',
          ville: '',
          niveau: '',
          motivation: '',
          rgpd: false
        });
      } else {
        setStatus('error');
        setMessage(data.error || 'Une erreur est survenue. Veuillez réessayer.');
      }
    } catch (error) {
      setStatus('error');
      setMessage('Erreur de connexion. Vérifiez votre connexion internet.');
    }
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-gray-200 p-10">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-[#001243] font-semibold mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              Nom *
            </label>
            <input 
              type="text" 
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              placeholder="Votre nom" 
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0D9488] focus:outline-none"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
          </div>
          
          <div>
            <label className="block text-[#001243] font-semibold mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              Prénom *
            </label>
            <input 
              type="text" 
              name="prenom"
              value={formData.prenom}
              onChange={handleChange}
              placeholder="Votre prénom" 
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0D9488] focus:outline-none"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-[#001243] font-semibold mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              Email *
            </label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="votre.email@exemple.com" 
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0D9488] focus:outline-none"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
          </div>
          
          <div>
            <label className="block text-[#001243] font-semibold mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              Téléphone *
            </label>
            <input 
              type="tel" 
              name="telephone"
              value={formData.telephone}
              onChange={handleChange}
              placeholder="+212 6 37 20 84 55" 
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0D9488] focus:outline-none"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-[#001243] font-semibold mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              Ville *
            </label>
            <input 
              type="text" 
              name="ville"
              value={formData.ville}
              onChange={handleChange}
              placeholder="Votre ville" 
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0D9488] focus:outline-none"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
          </div>
          
          <div>
            <label className="block text-[#001243] font-semibold mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
              Niveau d'études *
            </label>
            <input 
              type="text" 
              name="niveau"
              value={formData.niveau}
              onChange={handleChange}
              placeholder="Ex: Bac+3, Master..." 
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0D9488] focus:outline-none"
              style={{ fontFamily: 'Inter, sans-serif' }}
            />
          </div>
        </div>

        <div>
          <label className="block text-[#001243] font-semibold mb-2" style={{ fontFamily: 'Inter, sans-serif' }}>
            Pourquoi souhaitez-vous rejoindre Plug & Sell ? *
          </label>
          <textarea 
            name="motivation"
            value={formData.motivation}
            onChange={handleChange}
            rows={6}
            placeholder="Expliquez votre motivation et vos objectifs..." 
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0D9488] focus:outline-none"
            style={{ fontFamily: 'Inter, sans-serif' }}
          />
        </div>

        <div className="flex items-start gap-3">
          <input 
            type="checkbox" 
            id="rgpd" 
            name="rgpd"
            checked={formData.rgpd}
            onChange={handleChange}
            required
            className="mt-1 w-5 h-5 text-[#0D9488] border-gray-300 rounded focus:ring-[#0D9488]"
          />
          <label htmlFor="rgpd" className="text-sm text-[#032f45]" style={{ fontFamily: 'Inter, sans-serif' }}>
            J'accepte que mes données personnelles soient traitées conformément à la réglementation RGPD pour le traitement de ma candidature. *
          </label>
        </div>

        {/* Message de statut */}
        {message && (
          <div className={`p-4 rounded-lg ${
            status === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 
            'bg-red-50 text-red-800 border border-red-200'
          }`}>
            {message}
          </div>
        )}

        <button 
          type="submit" 
          disabled={status === 'loading'}
          className={`w-full py-4 rounded-lg font-bold text-lg transition-colors ${
            status === 'loading' 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-[#0D9488] hover:bg-[#0a7a6f]'
          } text-white`}
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {status === 'loading' ? 'Envoi en cours...' : 'Je dépose ma candidature'}
        </button>
      </form>
    </div>
  );
}