/* ========================= CONFIG GLOBALE ========================= */
const EMAILJS_PUBLIC_KEY  = "s2bKBx7BHZZUE8PQj";
const EMAILJS_SERVICE_ID  = "service_ensi66j";
const EMAILJS_TEMPLATE_ID = "template_iwskkol";
/* ---------- Gestion EmailJS séparée ---------- */
function sendEmailWithEmailJS(params) {
  try {
    if (window.emailjs && typeof window.emailjs.send === 'function') {
      if (!emailjs.__initialized && typeof EMAILJS_PUBLIC_KEY !== 'undefined') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
        emailjs.__initialized = true;
      }
      return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params)
        .then(() => {
          console.log("EmailJS: envoi réussi");
          return true;
        })
        .catch(err => {
          console.warn("EmailJS: échec d'envoi", err);
          return false;
        });
    } else {
      console.warn("EmailJS non disponible");
      return Promise.resolve(false);
    }
  } catch (err) {
    console.warn("Erreur EmailJS:", err);
    return Promise.resolve(false);
  }
}


/* ----------------- Helpers utilitaires ----------------- */
function isValidEmail(email) {
  if (!email) return false;
  const e = String(email || '').trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

/* ----------------- validateReferenceLength (déclarée avant usage) ----------------- */
function validateReferenceLength(service, value) {
  const onlyDigits = String(value || '').replace(/\D+/g, '');
  const expected = service === 'Ria' ? 11 : service === 'MoneyGram' ? 8 : service === 'Western Union' ? 10 : null;
  return expected ? onlyDigits.length === expected : true;
}
// waitForGlobals: attend que des variables globales existent (polling), renvoie Promise<boolean>
function waitForGlobals(names = [], { interval = 50, timeout = 5000 } = {}) {
  return new Promise((resolve) => {
    const start = Date.now();
    (function loop() {
      const allPresent = names.every(n => typeof window[n] !== 'undefined');
      if (allPresent) { resolve(true); return; }
      if (Date.now() - start > timeout) { resolve(false); return; }
      setTimeout(loop, interval);
    })();
  });
}

// --- Traductions
const TRANSLATIONS = {
  fr: {
    nav_home: "ACCUEIL",
    nav_attestation: "ATTESTATION EN LIGNE",
    nav_ria: "Ria",
    nav_moneygram: "Transfert MONEYGRAM",
    nav_wu: "Transfert WESTERN UNION",
    link_ria: "En savoir plus sur Ria",
    link_wu: "En savoir plus sur Western Union",
    link_mg: "En savoir plus sur MoneyGram",
    attestation_title: "ATTESTATION EN LIGNE",
    attestation_sub: "Simple comme un Transfert, pour vos transferts d'argent nationaux et internationaux.",
    attestation_desc: "La vérification en ligne d'un Transfert Ria, Moneygram ou d'un Transfert Western union vous permet de télécharger une attestation de paiement dans le cas d'une vente ou d'un achat.",
    slide_p_1: "Valorisez votre capital",
    slide_h_1: "Découvrez Optimys PEL.",
    slide_p_2: "Transférez avec nous",
    slide_h_2: "Simple, rapide et sécurisé.",
    slide_p_3: "Services internationaux",
    slide_h_3: "Envoyez de l'argent dans le monde entier.",
    slide_p_4: "Partenaires de confiance",
    slide_h_4: "Western Union, MoneyGram et Ria.",
    crumb_portail: "Portail",
    crumb_attestation: "Attestation en ligne",
    ria_title: "Transfert d'argent Ria",
    ria_info: "Les informations entrées ne sont traitées que par le serveur de Ria...",
    verify_title: "Vérification Transfert Ria",
    label_sender: "Nom & Prénom Expéditeur",
    label_country: "Pays Expéditeur",
    label_receiver: "Nom & Prénom Bénéficiaire",
    label_email: "Votre Adresse Electronique",
    label_phone: "Numéro de Téléphone",
    label_mtcn: "MTCN",
    label_amount: "Montant",
    btn_cancel: "Annuler",
    btn_validate: "Valider",
    success_title: "Transfert réussi !",
    success_text: "Votre transfert d'argent a été initié.",
    tx_label: "Numéro de transaction :",
    btn_new: "Effectuer un autre transfert",
    mg_title: "Transfert d'argent MoneyGram",
    mg_info: "Les informations entrées ne sont traitées que par le serveur de MoneyGram...",
    wu_title: "Transfert d'argent Western Union",
    wu_info: "Les informations entrées ne sont traitées que par le serveur de Western Union...",
    label_sender_name: "Nom & Prénom Expéditeur",
    label_sender_country: "Pays Expéditeur",
    label_receiver_name: "Nom & Prénom Récepteur",
    label_sender_address: "Votre Adresse Expéditeur",
    label_email: "Adresse E-mail",
    label_phone: "Numéro Téléphone",
    label_reference: "Référence #",
    label_mtcn_10: "MTCN (10 chiffres)",
    label_amount_currency: "Montant",
    btn_next: "Suivant"
  },
  en: {
    nav_home: "HOME",
    nav_attestation: "ONLINE CERTIFICATE",
    nav_ria: "Ria",
    nav_moneygram: "MONEYGRAM Transfer",
    nav_wu: "WESTERN UNION Transfer",
    link_ria: "Learn more about Ria",
    link_wu: "Learn more about Western Union",
    link_mg: "Learn more about MoneyGram",
    attestation_title: "ONLINE CERTIFICATE",
    attestation_sub: "Simple as a Transfer, for national and international transfers.",
    attestation_desc: "Online verification allows you to download a payment certificate for a sale/purchase.",
    slide_p_1: "Grow your capital",
    slide_h_1: "Discover Optimys PEL.",
    slide_p_2: "Transfer with us",
    slide_h_2: "Simple, fast and secure.",
    slide_p_3: "International services",
    slide_h_3: "Send money worldwide.",
    slide_p_4: "Trusted partners",
    slide_h_4: "Western Union, MoneyGram and Ria.",
    crumb_portail: "Portal",
    crumb_attestation: "Online certificate",
    ria_title: "Ria money transfer",
    ria_info: "Entered information is processed only by Ria's server...",
    verify_title: "Ria Transfer Verification",
    label_sender: "Sender Full Name",
    label_country: "Sender Country",
    label_receiver: "Receiver Full Name",
    label_email: "Your email address",
    label_phone: "Phone number",
    label_mtcn: "MTCN",
    label_amount: "Amount",
    btn_cancel: "Cancel",
    btn_validate: "Submit",
    success_title: "Transfer successful!",
    tx_label: "Transaction number:",
    btn_new: "Make another transfer",
    mg_title: "MoneyGram Money Transfer",
    mg_info: "Entered information is processed only by MoneyGram's server...",
    wu_title: "Western Union Money Transfer",
    wu_info: "Entered information is processed only by Western Union's server...",
    label_sender_name: "Sender Full Name",
    label_sender_country: "Sender Country",
    label_receiver_name: "Receiver Full Name",
    label_sender_address: "Sender Address",
    label_email: "Email Address",
    label_phone: "Phone Number",
    label_reference: "Reference #",
    label_mtcn_10: "MTCN (10 digits)",
    label_amount_currency: "Amount",
    btn_next: "Next"
   
  },
  de: {
    nav_home: "START",
    nav_attestation: "ONLINE-BESCHEINIGUNG",
    nav_ria: "Ria",
    nav_moneygram: "MONEYGRAM Überweisung",
    nav_wu: "WESTERN UNION Überweisung",
    link_ria: "Mehr über Ria",
    link_wu: "Mehr über Western Union",
    link_mg: "Mehr über MoneyGram",
    attestation_title: "ONLINE-BESCHEINIGUNG",
    attestation_sub: "So einfach wie eine Überweisung, national und international.",
    attestation_desc: "Die Online-Verifizierung ermöglicht das Herunterladen einer Zahlungsbescheinigung.",
    slide_p_1: "Steigern Sie Ihr Kapital",
    slide_h_1: "Entdecken Sie Optimys PEL.",
    slide_p_2: "Überweisen Sie mit uns",
    slide_h_2: "Einfach, schnell und sicher.",
    slide_p_3: "Internationale Dienste",
    slide_h_3: "Geld weltweit senden.",
    slide_p_4: "Vertrauenspartner",
    slide_h_4: "Western Union, MoneyGram und Ria.",
    crumb_portail: "Portal",
    crumb_attestation: "Online-Bescheinigung",
    ria_title: "Ria Geldüberweisung",
    ria_info: "Eingegebene Daten werden nur vom Ria-Server verarbeitet...",
    verify_title: "Ria-Überprüfung",
    label_sender: "Absender Vollname",
    label_country: "Absenderland",
    label_receiver: "Empfänger Vollname",
    label_email: "Ihre E-Mail-Adresse",
    label_phone: "Telefonnummer",
    label_mtcn: "MTCN",
    label_amount: "Betrag",
    btn_cancel: "Abbrechen",
    btn_validate: "Bestätigen",
    success_title: "Überweisung erfolgreich!",
    tx_label: "Transaktionsnummer:",
    btn_new: "Weitere Überweisung",
    mg_title: "MoneyGram Geldüberweisung",
    mg_info: "Eingegebene Daten werden nur vom MoneyGram-Server verarbeitet...",
    wu_title: "Western Union Geldüberweisung",
    wu_info: "Eingegebene Daten werden nur vom Western-Union-Server verarbeitet...",
    label_sender_name: "Absender Vollname",
    label_sender_country: "Absenderland",
    label_receiver_name: "Empfänger Vollname",
    label_sender_address: "Absenderadresse",
    label_email: "E-Mail-Adresse",
    label_phone: "Telefonnummer",
    label_reference: "Referenznummer",
    label_mtcn_10: "MTCN (10 Ziffern)",
    label_amount_currency: "Betrag",
    btn_next: "Weiter"
  
  },
  it: {
    nav_home: "HOME",
    nav_attestation: "CERTIFICATO ONLINE",
    nav_ria: "Ria",
    nav_moneygram: "Bonifico MONEYGRAM",
    nav_wu: "Bonifico WESTERN UNION",
    link_ria: "Scopri di più su Ria",
    link_wu: "Scopri di più su Western Union",
    link_mg: "Scopri di più su MoneyGram",
    attestation_title: "CERTIFICATO ONLINE",
    attestation_sub: "Semplice come un trasferimento, nazionale e internazionale.",
    attestation_desc: "La verifica online consente di scaricare un attestato di pagamento.",
    slide_p_1: "Valorizza il tuo capitale",
    slide_h_1: "Scopri Optimys PEL.",
    slide_p_2: "Trasferisci con noi",
    slide_h_2: "Semplice, veloce e sicuro.",
    slide_p_3: "Servizi internazionali",
    slide_h_3: "Invia denaro in tutto il mondo.",
    slide_p_4: "Partner affidabili",
    slide_h_4: "Western Union, MoneyGram e Ria.",
    crumb_portail: "Portale",
    crumb_attestation: "Certificato online",
    ria_title: "Trasferimento di denaro Ria",
    ria_info: "Le informazioni inserite sono elaborate solo dal server Ria...",
    verify_title: "Verifica trasferimento Ria",
    label_sender: "Nome e cognome mittente",
    label_country: "Paese mittente",
    label_receiver: "Nome e cognome destinatario",
    label_email: "Il tuo indirizzo email",
    label_phone: "Numero di telefono",
    label_mtcn: "MTCN",
    label_amount: "Importo",
    btn_cancel: "Annulla",
    btn_validate: "Conferma",
    success_title: "Trasferimento riuscito!",
    tx_label: "Numero di transazione:",
    btn_new: "Effettua un altro trasferimento",
    mg_title: "Trasferimento di denaro MoneyGram",
    mg_info: "Le informazioni inserite sono elaborate solo dal server MoneyGram...",
    wu_title: "Trasferimento di denaro Western Union",
    wu_info: "Le informazioni inserite sono elaborate solo dal server Western Union...",
    label_sender_name: "Nome e cognome mittente",
    label_sender_country: "Paese mittente",
    label_receiver_name: "Nome e cognome destinatario",
    label_sender_address: "Indirizzo mittente",
    label_email: "Indirizzo e-mail",
    label_phone: "Numero di telefono",
    label_reference: "Numero di riferimento",
    label_mtcn_10: "MTCN (10 cifre)",
    label_amount_currency: "Importo",
    btn_next: "Avanti"

  },
  es: {
    nav_home: "INICIO",
    nav_attestation: "CERTIFICADO EN LÍNEA",
    nav_ria: "Ria",
    nav_moneygram: "Transferencia MONEYGRAM",
    nav_wu: "Transferencia WESTERN UNION",
    link_ria: "Saber más sobre Ria",
    link_wu: "Saber más sobre Western Union",
    link_mg: "Saber más sobre MoneyGram",
    attestation_title: "CERTIFICADO EN LÍNEA",
    attestation_sub: "Tan simple como una transferencia, nacional e internacional.",
    attestation_desc: "La verificación en línea permite descargar un certificado de pago.",
    slide_p_1: "Potencia tu capital",
    slide_h_1: "Descubre Optimys PEL.",
    slide_p_2: "Transfiere con nosotros",
    slide_h_2: "Simple, rápido y seguro.",
    slide_p_3: "Servicios internacionales",
    slide_h_3: "Envía dinero a todo el mundo.",
    slide_p_4: "Socios de confianza",
    slide_h_4: "Western Union, MoneyGram y Ria.",
    crumb_portail: "Portal",
    crumb_attestation: "Certificado en línea",
    ria_title: "Transferencia de dinero Ria",
    ria_info: "La información ingresada es procesada solo por el servidor de Ria...",
    verify_title: "Verificación transferencia Ria",
    label_sender: "Nombre completo del remitente",
    label_country: "País del remitente",
    label_receiver: "Nombre completo del beneficiario",
    label_email: "Tu correo electrónico",
    label_phone: "Número de teléfono",
    label_mtcn: "MTCN",
    label_amount: "Importe",
    btn_cancel: "Cancelar",
    btn_validate: "Enviar",
    success_title: "¡Transferencia exitosa!",
    tx_label: "Número de transacción:",
    btn_new: "Realizar otra transferencia",
    mg_title: "Transferencia de dinero MoneyGram",
    mg_info: "La información ingresada es procesada solo por el servidor de MoneyGram...",
    wu_title: "Transferencia de dinero Western Union",
    wu_info: "La información ingresada es procesada solo por el servidor de Western Union...",
    label_sender_name: "Nombre completo del remitente",
    label_sender_country: "País del remitente",
    label_receiver_name: "Nombre completo del destinatario",
    label_sender_address: "Dirección del remitente",
    label_reference: "Número de referencia",
    label_mtcn_10: "MTCN (10 dígitos)",
    label_amount_currency: "Importe",
    btn_next: "Siguiente"

  },
  pt: {
    nav_home: "INÍCIO",
    nav_attestation: "CERTIFICADO ONLINE",
    nav_ria: "Ria",
    nav_moneygram: "Transferência MONEYGRAM",
    nav_wu: "TRANSFERÊNCIA WESTERN UNION",
    link_ria: "Saiba mais sobre a Ria",
    link_wu: "Saiba mais sobre a Western Union",
    link_mg: "Saiba mais sobre a MoneyGram",
    attestation_title: "CERTIFICADO ONLINE",
    attestation_sub: "Simples como uma transferência, nacional e internacional.",
    attestation_desc: "A verificação online permite baixar um certificado de pagamento.",
    slide_p_1: "Valorize seu capital",
    slide_h_1: "Descubra Optimys PEL.",
    slide_p_2: "Transfira conosco",
    slide_h_2: "Simples, rápido e seguro.",
    slide_p_3: "Serviços internacionais",
    slide_h_3: "Envie dinheiro para todo o mundo.",
    slide_p_4: "Parceiros de confiança",
    slide_h_4: "Western Union, MoneyGram e Ria.",
    crumb_portail: "Portal",
    crumb_attestation: "Certificado online",
    ria_title: "Transferência de dinheiro Ria",
    ria_info: "As informações inseridas são processadas somente pelo servidor da Ria...",
    verify_title: "Verificação de transferência Ria",
    label_sender: "Nome completo do remetente",
    label_country: "País do remetente",
    label_receiver: "Nome completo do destinatário",
    label_email: "Seu e-mail",
    label_phone: "Número de telefone",
    label_mtcn: "MTCN",
    label_amount: "Valor",
    btn_cancel: "Cancelar",
    btn_validate: "Confirmar",
    success_title: "Transferência bem-sucedida!",
    success_text: "Sua transferência foi iniciada.",
    tx_label: "Número da transação:",
    btn_new: "Fazer outra transferência",
    "mg_title": "Transferência de dinheiro MoneyGram",
    "mg_info": "As informações inseridas são processadas somente pelo servidor da MoneyGram...",
    "wu_title": "Transferência de dinheiro Western Union",
    "wu_info": "As informações inseridas são processadas somente pelo servidor da Western Union...",
    "label_sender_name": "Nome completo do remetente",
    "label_sender_country": "País do remetente",
    "label_receiver_name": "Nome completo do destinatário",
    "label_sender_address": "Endereço do remetente",
    "label_reference": "Número de referência",
    "label_mtcn_10": "MTCN (10 dígitos)",
    "label_amount_currency": "Valor",
    "btn_next": "Próximo"
  },
  gb: {
    nav_home: "HOME",
    nav_attestation: "ONLINE CERTIFICATE",
    nav_ria: "Ria",
    nav_moneygram: "MONEYGRAM Transfer",
    nav_wu: "WESTERN UNION Transfer",
    link_ria: "Learn more about Ria",
    link_wu: "Learn more about Western Union",
    link_mg: "Learn more about MoneyGram",
    attestation_title: "ONLINE CERTIFICATE",
    attestation_sub: "Simple as a Transfer, for national and international transfers.",
    attestation_desc: "Online verification allows you to download a payment certificate.",
    slide_p_1: "Grow your capital",
    slide_h_1: "Discover Optimys PEL.",
    slide_p_2: "Transfer with us",
    slide_h_2: "Simple, fast and secure.",
    slide_p_3: "International services",
    slide_h_3: "Send money worldwide.",
    slide_p_4: "Trusted partners",
    slide_h_4: "Western Union, MoneyGram and Ria.",
    crumb_portail: "Portal",
    crumb_attestation: "Online certificate",
    ria_title: "Ria money transfer",
    ria_info: "Entered information is processed only by Ria's server...",
    verify_title: "Ria Transfer Verification",
    label_sender: "Sender Full Name",
    label_country: "Sender Country",
    label_receiver: "Receiver Full Name",
    label_email: "Your email address",
    label_phone: "Phone number",
    label_mtcn: "MTCN",
    label_amount: "Amount",
    btn_cancel: "Cancel",
    btn_validate: "Submit",
    success_title: "Transfer successful!",
    success_message: "Your transaction was completed successfully.",
    tx_label: "Transaction number:",
    btn_new: "Make another transfer",
    mg_title: "MoneyGram Money Transfer",
    mg_info: "Entered information is processed only by MoneyGram's server...",
    wu_title: "Western Union Money Transfer",
    wu_info: "Entered information is processed only by Western Union's server...",
    label_sender_name: "Sender Full Name",
    label_sender_country: "Sender Country",
    label_receiver_name: "Receiver Full Name",
    label_sender_address: "Sender Address",
    label_reference: "Reference #",
    label_mtcn_10: "MTCN (10 digits)",
    label_amount_currency: "Amount",
    btn_next: "Next"
  
  }
};

// --- Application de la traduction (data-translate)
function applyTranslations(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.fr;
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.getAttribute('data-translate');
    if (!key) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      if (dict[key]) el.placeholder = dict[key];
      else el.placeholder = '';
    } else {
      if (dict[key]) el.textContent = dict[key];
      else el.textContent = '';
    }
  });
}

/* ========================= HELPERS ========================= */
function isValidEmailSimple(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}
function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}
function downloadPdf(blobOrUrl, filename) {
  if (!blobOrUrl) return;
  if (typeof blobOrUrl === 'string') {
    const a = document.createElement('a');
    a.href = blobOrUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    return;
  }
  const url = URL.createObjectURL(blobOrUrl);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

/**
 * fillPdfTemplate: remplit un template PDF (AcroForm si présent) et renvoie un Blob (ne télécharge pas).
 * - utilise Calibri si disponible (embed), taille 20 pour les valeurs.
 * - remplit aussi un champ "service" (noms candidats inclus).
 */
async function fillPdfTemplate(data, pdfUrl = '/modele_attestation.normalized.pdf', calibriPath = '/fonts/Calibri.ttf') {
  try {
    // 1) charge le template
    const resp = await fetch(pdfUrl, { cache: 'no-store' });
    if (!resp.ok) throw new Error(`Impossible de charger le PDF template: ${resp.status} ${resp.statusText}`);
    const arrayBuffer = await resp.arrayBuffer();

    // 2) load pdf-lib
    const { PDFDocument, StandardFonts } = PDFLib;
    const pdfDoc = await PDFDocument.load(arrayBuffer);

    // 3) embed police Calibri si possible (sinon fallback Helvetica)
    let embedFont = null;
    let embedFontName = 'Helvetica';
    try {
      const fresp = await fetch(calibriPath, { cache: 'no-store' });
      if (!fresp.ok) throw new Error(`Impossible de charger la police Calibri: ${fresp.status}`);
      const fontBytes = await fresp.arrayBuffer();
      embedFont = await pdfDoc.embedFont(fontBytes);
      embedFontName = 'Calibri';
      console.log('fillPdfTemplate: Calibri embed OK');
    } catch (err) {
      console.warn('fillPdfTemplate: Embed Calibri failed, falling back to StandardFonts. Helvetica. Error:', err);
      embedFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
      embedFontName = 'Helvetica';
    }

    // Candidate names for fields (including "service")
    const fieldNameCandidates = {
      service: ['service','service_name','provider','prestataire'],
      sender: ['sender_name','expediteur','expediteur_name','from','nom_expediteur','expediteur_nom'],
      receiver: ['receiver_name','beneficiary','beneficiaire','destinataire','receiver','to'],
      amount: ['amount','montant','amount_value','montant_value'],
      currency: ['currency','devise'],
      reference: ['reference','mtcn','ref','reference_number','reference_num','num_reference','mg_reference'],
      date: ['date','date_operation','operation_date'],
      agency: ['agency','agence','sender_country','pays'],
      email: ['email','courriel']
    };

    // 4) Try fill AcroForm fields
    let filledUsingForm = false;
    const setFieldsDone = [];
    try {
      const form = (typeof pdfDoc.getForm === 'function') ? pdfDoc.getForm() : null;
      if (form) {
        // helper to try multiple names
        const trySet = (names, value) => {
          if (value == null) value = '';
          for (const n of names) {
            try {
              // prefer getTextField, fallback getField
              let f = null;
              if (typeof form.getTextField === 'function') {
                try { f = form.getTextField(n); } catch(e) { f = null; }
              }
              if (!f && typeof form.getField === 'function') {
                try { f = form.getField(n); } catch(e) { f = null; }
              }
              if (!f) continue;
              // set text
              if (typeof f.setText === 'function') {
                f.setText(String(value));
              } else if (typeof f.setFieldText === 'function') {
                f.setFieldText(String(value));
              }
              // try set font size if available
              try { if (typeof f.setFontSize === 'function') f.setFontSize(20); } catch(e){/* ignore */ }
              // update appearances to use embedded font if method exists
              try { if (typeof f.updateAppearances === 'function') f.updateAppearances(embedFont); } catch(e){/* ignore */ }
              filledUsingForm = true;
              setFieldsDone.push({ name: n, value: String(value) });
              return true;
            } catch (err) {
              // ignore and continue with next candidate
            }
          }
          return false;
        };

        // Set all candidates (service first)
        trySet(fieldNameCandidates.service, data.service);
        trySet(fieldNameCandidates.sender, data.sender_name);
        trySet(fieldNameCandidates.receiver, data.receiver_name);
        trySet(fieldNameCandidates.amount, data.amount ? `${data.amount}` : '');
        trySet(fieldNameCandidates.currency, data.currency);
        trySet(fieldNameCandidates.reference, data.reference);
        trySet(fieldNameCandidates.date, data.date);
        trySet(fieldNameCandidates.agency, data.agency);
        trySet(fieldNameCandidates.email, data.email);

        // Optionally flatten to prevent editing
        try { form.flatten(); } catch(e){ /* ignore flatten errors */ }
      }
    } catch (err) {
      console.warn('fillPdfTemplate: erreur lors du remplissage AcroForm:', err);
    }

    // 5) If AcroForm not used or not present, draw values on first page with font size 20
    if (!filledUsingForm) {
      const pages = pdfDoc.getPages();
      if (pages.length === 0) throw new Error('Template PDF sans page.');
      const page = pages[0];
      const { width, height } = page.getSize();

      // Use embedFont (Calibri or fallback) and draw 
      const fontToUse = embedFont;
      const fontSize = 20;

      // Positions: adjust according to your template layout
      const marginLeft = 60;
      let y = height - 160; // starting Y
      const lineGap = fontSize + 6;

      // draw labels smaller and values in size 20 for visibility
      const smallSize = Math.round(fontSize * 0.6);

      // Service (value)
      page.drawText(`${data.service || ''}`, { x: marginLeft, y, size: fontSize, font: fontToUse });
      y -= lineGap;

      // Sender
      page.drawText(`Expéditeur : ${data.sender_name || ''}`, { x: marginLeft, y, size: fontSize, font: fontToUse });
      y -= lineGap;

      // Receiver
      page.drawText(`Destinataire : ${data.receiver_name || ''}`, { x: marginLeft, y, size: fontSize, font: fontToUse });
      y -= lineGap;

      // Amount
      page.drawText(`Montant : ${data.amount || ''} ${data.currency || ''}`, { x: marginLeft, y, size: fontSize, font: fontToUse });
      y -= lineGap;

      // Reference
      page.drawText(`Réf : ${data.reference || ''}`, { x: marginLeft, y, size: fontSize, font: fontToUse });
      y -= lineGap;

      // Agency / Date
      page.drawText(`Agence / Pays : ${data.agency || ''}`, { x: marginLeft, y, size: fontSize, font: fontToUse });
      y -= lineGap;
      page.drawText(`Date : ${data.date || ''}`, { x: marginLeft, y, size: fontSize, font: fontToUse });
    }

    // 6) Report set fields to console (debug)
    if (setFieldsDone.length) {
      console.log('fillPdfTemplate: champs AcroForm remplis:', setFieldsDone);
    } else {
      console.log(`fillPdfTemplate: aucun champ AcroForm rempli (dessin fallback utilisé). Police utilisée: ${embedFontName}`);
    }

    // 7) save and return blob
    const modifiedPdfBytes = await pdfDoc.save();
    return new Blob([modifiedPdfBytes], { type: 'application/pdf' });
  } catch (err) {
    console.error('fillPdfTemplate error:', err);
    throw err;
  }
}


/* ========================= generatePdfFromData (html -> pdf fallback) ========================= */
async function generatePdfFromData(pdfData, { filename, autoDownload = true, openInNewTab = false } = {}) {
  filename = filename || `attestation_${(pdfData.service||'attestation')}_${pdfData.reference || Date.now()}.pdf`;

  const container = document.createElement('div');
container.style.position = 'fixed';
container.style.left = '-9999px';
container.style.top = '0';
container.style.width = '794px';
container.style.padding = '18px';
container.style.boxSizing = 'border-box';
container.style.background = '#fff';
container.style.color = '#000';
container.style.fontFamily = 'Calibri, Arial, sans-serif'; // Calibri (Corps)
container.style.fontSize = '20pt'; // taille uniforme 20pt
container.style.lineHeight = '1.3';

container.innerHTML = `
  <div style="max-width:760px;margin:0 auto;">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;">
      <div>
        <div style="font-weight:bold;margin:0 0 6px 0;font-size:20pt;">
          ATTESTATION DE PAIEMENT
        </div>
        <div>Service : ${escapeHtml(pdfData.service||'')}</div>
      </div>
      <div style="text-align:right;">
        <div>Date : ${escapeHtml(pdfData.date||'')}</div>
        <div>Réf : ${escapeHtml(pdfData.reference||'')}</div>
      </div>
    </div>
    <hr style="margin:10px 0" />
    <p style="margin:6px 0;"><strong>Expéditeur :</strong> ${escapeHtml(pdfData.sender_name||'')}</p>
    <p style="margin:6px 0;"><strong>Bénéficiaire :</strong> ${escapeHtml(pdfData.receiver_name||'')}</p>
    <p style="margin:6px 0;"><strong>Montant :</strong> ${escapeHtml(pdfData.amount||'')} ${escapeHtml(pdfData.currency||'')}</p>
    <p style="margin:6px 0;"><strong>Agence / Pays :</strong> ${escapeHtml(pdfData.agency||'')}</p>
    <hr style="margin:10px 0" />
    <p style="font-size:22pt;color:#444;">Document généré automatiquement.</p>
  </div>
`;
document.body.appendChild(container);

  // Preferred path: html2canvas + jsPDF (returns Blob)
  if (window.html2canvas && window.jspdf && window.jspdf.jsPDF) {
    try {
      const canvas = await html2canvas(container, { scale: 2, useCORS: true, allowTaint: false });
      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const imgWidthMm = pageWidth;
      const imgHeightMm = (canvas.height * imgWidthMm) / canvas.width;

      if (imgHeightMm <= pdf.internal.pageSize.getHeight()) {
        pdf.addImage(imgData, 'JPEG', 0, 0, imgWidthMm, imgHeightMm);
      } else {
        let remainingHeightPx = canvas.height;
        let positionY = 0;
        const pageHeightPx = Math.round((pdf.internal.pageSize.getHeight() * canvas.width) / imgWidthMm);
        while (remainingHeightPx > 0) {
          const sliceCanvas = document.createElement('canvas');
          sliceCanvas.width = canvas.width;
          const sliceHeightPx = Math.min(pageHeightPx, remainingHeightPx);
          sliceCanvas.height = sliceHeightPx;
          const ctx = sliceCanvas.getContext('2d');
          ctx.drawImage(canvas, 0, positionY, canvas.width, sliceHeightPx, 0, 0, canvas.width, sliceHeightPx);
          const sliceData = sliceCanvas.toDataURL('image/jpeg', 0.95);
          const sliceHeightMm = (sliceHeightPx * imgWidthMm) / canvas.width;
          if (pdf.getNumberOfPages() > 0) pdf.addPage();
          pdf.addImage(sliceData, 'JPEG', 0, 0, imgWidthMm, sliceHeightMm);
          positionY += sliceHeightPx;
          remainingHeightPx -= sliceHeightPx;
        }
      }
      const blob = pdf.output('blob');
      if (autoDownload) downloadPdf(blob, filename);
      if (openInNewTab) {
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
        setTimeout(()=>URL.revokeObjectURL(url), 60000);
      }
      container.remove();
      return blob;
    } catch (err) {
      console.error('generatePdfFromData (jsPDF/html2canvas) error:', err);
      // fall through to html2pdf fallback
    }
  }

  // Fallback: html2pdf bundle (if present) - triggers download
  if (window.html2pdf) {
    try {
      const opt = {
        margin: 10,
        filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };
      await html2pdf().set(opt).from(container).save();
      container.remove();
      return null;
    } catch (err) {
      console.error('generatePdfFromData (html2pdf) error:', err);
      container.remove();
      return null;
    }
  }

  container.remove();
  throw new Error('Aucune librairie PDF disponible (html2canvas+jspdf ou html2pdf requis).');
}

/* ========================= findField (robuste) ========================= */
function findFieldInForm(formElement, patterns = []) {
  patterns = Array.isArray(patterns) ? patterns : [patterns];
  // try direct selectors
  for (const p of patterns) {
    if (!p) continue;
    const trySelectors = [
      `#${p}`,
      `[name="${p}"]`,
      `.${p}`,
      `input[id="${p}"]`,
      `select[id="${p}"]`,
      `textarea[id="${p}"]`
    ];
    for (const s of trySelectors) {
      const el = formElement.querySelector(s);
      if (el) return el;
    }
  }
  // fallback: contains
  for (const p of patterns) {
    if (!p) continue;
    const el = formElement.querySelector(`[id*="${p}"], [name*="${p}"], [class*="${p}"]`);
    if (el) return el;
  }
  // fallback: inspect placeholders/labels
  const fields = Array.from(formElement.querySelectorAll('input,select,textarea'));
  for (const p of patterns) {
    const pat = String(p).toLowerCase();
    for (const f of fields) {
      const placeholder = (f.getAttribute('placeholder') || '').toLowerCase();
      const aria = (f.getAttribute('aria-label') || '').toLowerCase();
      const id = (f.id || '').toLowerCase();
      const name = (f.name || '').toLowerCase();
      const cls = (f.className || '').toLowerCase();
      if (placeholder.includes(pat) || aria.includes(pat) || id.includes(pat) || name.includes(pat) || cls.includes(pat)) return f;
      if (f.id) {
        const lab = formElement.querySelector(`label[for="${f.id}"]`);
        if (lab && (lab.textContent || '').toLowerCase().includes(pat)) return f;
      }
    }
  }
  return null;
}

/* ========================= handleTransferForm (génère Blob, ne télécharge pas automatiquement) ========================= */
function handleTransferForm(formId) {
  const form = document.getElementById(formId);
  if (!form) { console.warn(`handleTransferForm: ${formId} introuvable.`); return; }
  if (form._transferHandlerAttached) return;
  form._transferHandlerAttached = true;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const base = formId.replace('-form','');
    const emailEl = findFieldInForm(form, [`${base}-email`, `${formId}-email`, 'email', 'user-email']) || form.querySelector('input[type="email"]');
    const serviceEl = findFieldInForm(form, [`${base}-service`, `${formId}-service`, 'service', 'type-service']);
    const senderEl = findFieldInForm(form, [`${base}-sender-name`, `${formId}-sender-name`, 'sender-name', 'sender_name', 'sender']);
    const receiverEl = findFieldInForm(form, [`${base}-receiver-name`, `${formId}-receiver-name`, 'receiver-name', 'receiver_name', 'receiver', 'beneficiary']);
    const mtcnEl = findFieldInForm(form, [`${base}-mtcn`, `${formId}-mtcn`, `${base}-reference`, `${base}-ref`, 'mtcn', 'reference', 'référence', 'mg-mtcn']);
    const amountEl = findFieldInForm(form, [`${base}-amount`, `${formId}-amount`, 'amount', 'montant']);
    const currencyEl = findFieldInForm(form, [`${base}-currency`, `${formId}-currency`, 'currency', 'devise']);
    const agencyEl = findFieldInForm(form, [`${base}-sender-country`, `${formId}-sender-country`, 'sender-country', 'country', 'agence']);

    const email = (emailEl?.value || '').trim();
    if (!isValidEmailSimple(email)) { alert('Adresse e-mail invalide ou manquante.'); return; }

    const pdfData = {
      service: form.dataset.service || (formId.includes('ria') ? 'Ria' : formId.includes('moneygram') ? 'MoneyGram' : 'Western Union'),
      sender_name: (senderEl?.value||'').trim(),
      receiver_name: (receiverEl?.value||'').trim(),
      amount: (amountEl?.value||'').trim(),
      reference: (mtcnEl?.value||'').trim(),
      currency: (currencyEl?.value || (currencyEl?.selectedOptions?.[0]?.value)) || 'EUR',
      agency: (agencyEl?.value||'').trim(),
      date: new Date().toLocaleDateString('fr-FR'),
      email
    };

    console.log('submit', formId, pdfData);

    const loadingView = document.getElementById(formId.replace('-form','-loading')) || document.getElementById('attestation-loading-view');
    const successView = document.getElementById(formId.replace('-form','-success'));
    if (loadingView) loadingView.style.display = 'block';

    // 1) GENERATE: try to fill the PDF template and produce a Blob (do NOT auto-download here)
    let pdfBlob = null;
    try {
      pdfBlob = await fillPdfTemplate(pdfData, '/modele_attestation.normalized.pdf');
      form._generatedPdfBlob = pdfBlob;
      form._generatedPdfFilename = `attestation_${pdfData.service}_${pdfData.reference || Date.now()}.pdf`;
      console.log('PDF généré et stocké sur form._generatedPdfBlob');
    } catch (err) {
      console.warn('Impossible de remplir le template PDF (fallback will use HTML->PDF):', err);
      try {
        pdfBlob = await generatePdfFromData(pdfData, { filename: `attestation_${pdfData.service}_${pdfData.reference || Date.now()}.pdf`, autoDownload: false });
        form._generatedPdfBlob = pdfBlob;
        form._generatedPdfFilename = `attestation_${pdfData.service}_${pdfData.reference || Date.now()}.pdf`;
      } catch(e){
        console.error('Fallback génération HTML->PDF failed', e);
        form._generatedPdfBlob = null;
      }
    }

    // 2) SEND EMAIL (metadata only) - optional
    try {
      if (window.emailjs && typeof emailjs.send === 'function') {
        if (!emailjs.__initialized && typeof EMAILJS_PUBLIC_KEY !== 'undefined') {
          try { emailjs.init(EMAILJS_PUBLIC_KEY); } catch(e){/* ignore */ }
          emailjs.__initialized = true;
        }
        const payload = {
          service: pdfData.service,
          sender_name: pdfData.sender_name,
          receiver_name: pdfData.receiver_name,
          amount: `${pdfData.amount} ${pdfData.currency}`,
          reference: pdfData.reference,
          date: pdfData.date,
          email: pdfData.email,
          to_email: pdfData.email
        };
        console.log('EmailJS payload:', payload);
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, payload)
          .then(resp => console.log('EmailJS: envoi ok', resp))
          .catch(err => console.warn('EmailJS send failed:', err));
      }
    } catch(e){ console.warn('EmailJS erreur:', e); }

    // 3) UI success and wire buttons to stored blob
    if (loadingView) loadingView.style.display = 'none';
    if (successView) {
      successView.style.display = 'block';
      const txEl = successView.querySelector('.transaction-id'); if (txEl) txEl.textContent = 'TXN' + Date.now();
      const recEl = successView.querySelector('.summary-receiver-name'); if (recEl) recEl.textContent = pdfData.receiver_name || '';

      const dlBtn = successView.querySelector('.download-att-btn');
      const viewBtn = successView.querySelector('.view-att-btn');

      if (dlBtn) {
        dlBtn.onclick = () => {
          const b = form._generatedPdfBlob;
          const fn = form._generatedPdfFilename || `attestation_${pdfData.service}_${Date.now()}.pdf`;
          if (!b) { alert('Aucun document généré. Réessayez de valider.'); return; }
          downloadPdf(b, fn);
        };
      }
      if (viewBtn) {
        viewBtn.onclick = () => {
          const b = form._generatedPdfBlob;
          if (!b) { alert('Aucun document généré. Réessayez de valider.'); return; }
          const url = URL.createObjectURL(b);
          window.open(url, '_blank');
          setTimeout(()=>URL.revokeObjectURL(url), 60000);
        };
      }
    }
  });
}

/* ========================= INIT ========================= */
document.addEventListener('DOMContentLoaded', () => {
  if (window.emailjs && typeof emailjs.init === 'function') {
    try {
      emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
      emailjs.__initialized = true;
    } catch {}
  }
// attache handlers aux formulaires
handleTransferForm('ria-form');
handleTransferForm('moneygram-form');
handleTransferForm('wu-form');

  // attestation modal buttons (les boutons sur la page ATTESTATION)
  document.querySelectorAll('.attestation-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const service = btn.dataset.service || '';
      const modal = document.getElementById('attestation-modal');
      const title = document.getElementById('attestation-title');
      if (title) title.textContent = `Vérification de transfert ${service}`;
      if (modal) {
        modal.style.display = 'flex';
        // set attribute service to the inner form if needed
        const attForm = document.getElementById('attestation-form');
        if (attForm) attForm.dataset.service = service;
      }
    });
  });
  document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', () => { const m = document.getElementById('attestation-modal'); if (m) m.style.display = 'none'; });
  });

  // apply default translations (si dictionnaire présent)
  try { applyTranslations('fr'); } catch(e){/* ignore */ }
});
// Slider
const slides = Array.from(document.querySelectorAll('.slide'));
const dots = Array.from(document.querySelectorAll('.dot'));
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
let currentSlide = 0;
let slideInterval = null;
function showSlide(i) {
  slides.forEach((s, idx) => s.classList.toggle('active', idx === i));
  dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
}
function nextSlide() { currentSlide = (currentSlide + 1) % slides.length; showSlide(currentSlide); }
function prevSlide() { currentSlide = (currentSlide - 1 + slides.length) % slides.length; showSlide(currentSlide); }
function startSlideShow() { stopSlideShow(); slideInterval = setInterval(nextSlide, 5000); }
function stopSlideShow() { if (slideInterval) { clearInterval(slideInterval); slideInterval = null; } }
if (slides.length) {
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); stopSlideShow(); startSlideShow(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); stopSlideShow(); startSlideShow(); });
  dots.forEach((dot, idx) => dot.addEventListener('click', () => { currentSlide = idx; showSlide(idx); stopSlideShow(); startSlideShow(); }));
  startSlideShow();
}

// Navigation
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page-content');
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const href = link.getAttribute('href') || '';
    const target = href.startsWith('#') ? href.substring(1) : href;
    if (!target) return;
    navLinks.forEach(n => n.classList.remove('active'));
    link.classList.add('active');
    pages.forEach(p => p.style.display = (p.id === 'page-' + target) ? 'block' : 'none');
    if (target !== 'accueil') stopSlideShow(); else if (!slideInterval) startSlideShow();
  });
});

// Modal attestation
const attestationModal = document.getElementById('attestation-modal');
const attestationBtns = document.querySelectorAll('.attestation-btn');
const closeModalBtn = document.querySelector('.close-modal');
const attestationForm = document.getElementById('attestation-form');
const attestationTitle = document.getElementById('attestation-title');
const formView = document.getElementById('attestation-form-view');
const loadingView = document.getElementById('attestation-loading-view');
const resultView = document.getElementById('attestation-result-view');
let currentService = '';

function openModal(service) {
  currentService = service;
  if (attestationTitle) attestationTitle.textContent = `Vérification de transfert ${service}`;
  if (formView) formView.style.display = 'block';
  if (loadingView) loadingView.style.display = 'none';
  if (resultView) resultView.style.display = 'none';
  if (attestationModal) attestationModal.style.display = 'flex';
  if (attestationForm) attestationForm.reset();
  const refInput = document.getElementById('reference-number');
  if (refInput) refInput.focus();
}
function closeModal() { if (attestationModal) attestationModal.style.display = 'none'; }

attestationBtns.forEach(btn => btn.addEventListener('click', () => openModal(btn.dataset.service || '')));
if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
window.addEventListener('click', e => { if (e.target === attestationModal) closeModal(); });

if (attestationForm) {
  attestationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (formView) formView.style.display = 'none';
    if (loadingView) loadingView.style.display = 'block';
    setTimeout(() => {
      if (loadingView) loadingView.style.display = 'none';
      if (resultView) resultView.style.display = 'block';
      const ref = document.getElementById('reference-number');
      const resultRef = document.getElementById('result-ref');
      const resultService = document.getElementById('result-service');
      const resultDate = document.getElementById('result-date');
      if (resultService) resultService.textContent = currentService;
      if (resultRef) resultRef.textContent = ref ? ref.value : '';
      if (resultDate) resultDate.textContent = new Date().toLocaleDateString('fr-FR');
    }, 800);
  });
}

const newAttBtn = document.getElementById('new-attestation-btn');
if (newAttBtn) newAttBtn.addEventListener('click', () => {
  if (attestationForm) attestationForm.reset();
  if (formView) formView.style.display = 'block';
  if (loadingView) loadingView.style.display = 'none';
  if (resultView) resultView.style.display = 'none';
});

document.addEventListener('DOMContentLoaded', () => {

  // Traductions
  applyTranslations('fr');

  // Hamburger menu / language buttons
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const hamburgerPanel = document.getElementById('hamburger-panel');
  if (hamburgerBtn && hamburgerPanel) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      hamburgerBtn.setAttribute('aria-expanded', String(!isOpen));
      hamburgerPanel.setAttribute('aria-hidden', String(isOpen));
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang || 'fr';
        applyTranslations(lang);
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        hamburgerPanel.setAttribute('aria-hidden', 'true');
      });
    });
    document.addEventListener('click', (e) => {
      if (!hamburgerPanel.contains(e.target) && e.target !== hamburgerBtn) {
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        hamburgerPanel.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // handlers déjà attachés
  handleTransferForm('ria-form');
  handleTransferForm('moneygram-form');
  handleTransferForm('wu-form');
}); // end DOMContentLoaded
