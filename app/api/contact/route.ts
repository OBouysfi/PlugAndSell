import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { nom, prenom, email, telephone, ville, niveau, motivation } = body;

    // Validation basique
    if (!nom || !prenom || !email || !telephone || !motivation) {
      return NextResponse.json(
        { error: 'Tous les champs obligatoires doivent être remplis' },
        { status: 400 }
      );
    }

    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Email invalide' },
        { status: 400 }
      );
    }

    // Envoyer l'email
    const { data, error } = await resend.emails.send({
      from: 'Plug & Sell <onboarding@resend.dev>', // Utilisez votre domaine vérifié
      to: [process.env.EMAIL_TO || 'bouysfi.othman@gmail.com'],
      subject: `Nouvelle candidature Plug & Sell - ${prenom} ${nom}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background-color: #0D9488; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
              .content { background-color: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
              .field { margin-bottom: 20px; }
              .label { font-weight: bold; color: #0D9488; display: block; margin-bottom: 5px; }
              .value { background-color: white; padding: 10px; border-radius: 4px; border-left: 3px solid #0D9488; }
              .motivation { min-height: 100px; }
              .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Nouvelle Candidature Plug & Sell</h1>
              </div>
              <div class="content">
                <div class="field">
                  <span class="label">Nom complet</span>
                  <div class="value">${prenom} ${nom}</div>
                </div>
                
                <div class="field">
                  <span class="label">Email</span>
                  <div class="value">${email}</div>
                </div>
                
                <div class="field">
                  <span class="label">Téléphone</span>
                  <div class="value">${telephone}</div>
                </div>
                
                <div class="field">
                  <span class="label">Ville</span>
                  <div class="value">${ville || 'Non spécifiée'}</div>
                </div>
                
                <div class="field">
                  <span class="label">Niveau d'études</span>
                  <div class="value">${niveau || 'Non spécifié'}</div>
                </div>
                
                <div class="field">
                  <span class="label">Motivation</span>
                  <div class="value motivation">${motivation.replace(/\n/g, '<br>')}</div>
                </div>
                
                <div class="footer">
                  <p>Email reçu via le formulaire Plug & Sell<br>
                  Date: ${new Date().toLocaleString('fr-FR', { timeZone: 'Africa/Casablanca' })}</p>
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    if (error) {
      console.error('Erreur Resend:', error);
      return NextResponse.json(
        { error: 'Erreur lors de l\'envoi de l\'email' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Candidature envoyée avec succès', id: data?.id },
      { status: 200 }
    );

  } catch (error) {
    console.error('Erreur serveur:', error);
    return NextResponse.json(
      { error: 'Erreur interne du serveur' },
      { status: 500 }
    );
  }
}