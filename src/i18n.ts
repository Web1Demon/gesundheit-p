import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Translation resources
const resources = {
  en: {
    translation: {
      "nav": {
        "home": "Home",
        "process": "The Process",
        "jobs": "Jobs",
        "employers": "Employers",
        "about": "About Us",
        "faq": "FAQ",
        "contact": "Contact Us"
      },
      "home": {
        "hero": {
          "badge": "Accepting Applications for 2025",
          "slides": [
            { "title": "Advance Your Medical Career in Germany", "subtitle": "Join top-tier hospitals and healthcare facilities with full relocation support." },
            { "title": "Premium Salary & Benefits", "subtitle": "Earn between €2,800 – €4,560 monthly with comprehensive social security." },
            { "title": "Seamless Integration Support", "subtitle": "From language training to visa processing, we handle every step for you." }
          ]
        },
        "howItWorks": {
          "badge": "YOUR JOURNEY",
          "title": "Path to <1>Germany</1>",
          "subtitle": "A curated three-step process designed for medical excellence and seamless integration.",
          "steps": [
            { "title": "Registration & Profile", "subtitle": "The Foundation", "description": "Begin your journey by creating a comprehensive professional profile. We analyze your qualifications against German standards.", "details": ["CV Analysis", "Skill Assessment", "Profile Optimization"] },
            { "title": "Language Mastery", "subtitle": "The Bridge", "description": "Immerse yourself in our specialized medical German program. From A1 to B2, we ensure you communicate with confidence.", "details": ["Intensive Courses", "Medical Terminology", "Cultural Coaching"] },
            { "title": "Placement & Relocation", "subtitle": "The Destination", "description": "Secure your position at a top German medical facility. We handle the logistics, visa, and integration process.", "details": ["Job Matching", "Visa Support", "Relocation Assistance"] }
          ],
          "cta": { "start": "Start Your Application", "view": "View Full Process" }
        },
        "opportunities": {
          "title": "Career <1>Horizons</1>",
          "subtitle": "Discover opportunities that match your ambition. We partner with Germany's most prestigious healthcare institutions to bring you exclusive roles.",
          "viewAll": "View All Openings",
          "cards": [
            { "title": "Medicine", "subtitle": "Physicians & Specialists", "description": "Join world-renowned medical teams. We specialize in placing residents, specialists, and consultants in top-tier German hospitals.", "salaryLabel": "Monthly Salary", "locations": "Berlin, Munich, Hamburg" },
            { "title": "Nursing", "subtitle": "Registered & ICU Nurses", "description": "Elevate your nursing career. Experience advanced healthcare systems, better patient ratios, and exceptional work-life balance.", "salaryLabel": "Monthly Salary", "locations": "Nationwide" },
            { "title": "Allied Health", "subtitle": "Therapists & Technicians", "description": "Vital roles in rehabilitation and diagnostics. Physiotherapists, radiographers, and lab technicians are in high demand.", "salaryLabel": "Monthly Salary", "locations": "Major Cities" }
          ]
        },
        "about": {
          "badge": "Who We Are",
          "title": "Bridging the Gap in <1>Global Healthcare</1>",
          "description": "Gesundheit Personal Netz is a premier German-based recruitment agency dedicated to connecting talented international health professionals with top-tier medical institutions in Germany. We don't just find you a job; we build your future.",
          "stats": {
            "placements": "Placements",
            "retention": "Retention Rate",
            "partners": "Partners",
            "support": "Support"
          },
          "cards": {
            "professionals": { "title": "For Professionals", "subtitle": "Career advancement" },
            "employers": { "title": "For Employers", "subtitle": "Quality staffing" }
          },
          "benefits": [
            { "title": "100% Discreet & Professional", "description": "We offer an extremely affordable and high quality HR solution. Convince your dream employer with us as your strong partner." },
            { "title": "Career Resources", "description": "We help you find the employer where your work is valued and remunerated accordingly. Become the nurse you aspire to be." },
            { "title": "Best Offers", "description": "We work directly with executives and HR personnel, receiving first notifications of opportunities based on YOUR interests." },
            { "title": "Certified Employers", "description": "We carefully select employers and only cooperate with nursing services that meet high quality standards." },
            { "title": "Language Support", "description": "Comprehensive German language training to help you communicate effectively with colleagues and patients." },
            { "title": "Our Philosophy", "description": "Our work is successful when our candidates and employers feel comfortable and safe with us. We live our goodwill." }
          ]
        },
        "testimonials": {
          "badge": "Trusted by 500+ Professionals",
          "title": "Stories of <1>Success</1>",
          "verified": "Verified Placement",
          "viewProfile": "View Profile",
          "cards": [
            { "role": "ICU Nurse Specialist", "location": "From Spain", "quote": "The level of professionalism at Gesundheit PN is unmatched. They didn't just find me a job; they crafted a career path for me in one of Germany's top hospitals. The relocation support was flawless." },
            { "role": "Senior Surgeon", "location": "From Egypt", "quote": "Transitioning my medical practice to Germany seemed impossible until I met this team. Their deep understanding of the medical board requirements saved me months of paperwork." },
            { "role": "Geriatric Care Lead", "location": "From Nigeria", "quote": "I was looking for stability and growth. Gesundheit PN provided a transparent process from Lagos to Stuttgart. Today, I lead my own team and mentor new arrivals." }
          ]
        }
      },
      "aboutPage": {
        "hero": {
          "badge": "ABOUT US",
          "title": "Empowering <1>Healthcare</1>",
          "subtitle": "Connecting dedicated health professionals with premier opportunities across Germany."
        },
        "whoWeAre": {
          "title": "Who We Are",
          "p1": "We are a unique German based health recruitment agency for health professionals who are ready to take on challenges, pursue career expriences and benefits.",
          "p2": "We offer an extremely affordable and high quality HR solution. No matter which position you’re currently searching for, we will help you find the right offer in Germany’s largest healthcare field. Be it permanent employment or temporary work, full-time or part-time, we’ll work with you to fulfill your specific needs."
        },
        "services": {
          "title": "Our Services",
          "subtitle": "Comprehensive support for both healthcare professionals and institutions.",
          "cards": [
            { "title": "For Professionals", "desc": "We provide nurses, geriatric nurses, doctors and other medical personnel for hospitals and nursing services." },
            { "title": "Holistic Care", "desc": "Serving nursing homes, old people’s homes, home help services, occupational health, and psychiatric services." },
            { "title": "HR Solutions", "desc": "We work directly with executives and HR personnel to source the most relevant opportunities based on YOUR interests." }
          ]
        },
        "team": {
          "title": "Our Quality Team",
          "description": "We have a team of dedicated and friendly staff, who are passionate about helping others realise their dream jobs. We rate our performance based on the quality service rendered, the experience and availability of our nursing and care staff as well as our service team. Our strength as an organisation stems from our ability to recruit and retain highly experienced nursing, care and healthcare support staff and efficiently aid them with the support and training expected in an evolving industry."
        },
        "cta": {
          "title": "Ready to Start Your Journey?",
          "description": "Contact us today to learn more about our opportunities and how we can help you advance your career in Germany.",
          "button": "Send us a mail"
        }
      },
      "processPage": {
        "hero": {
          "badge": "YOUR ROADMAP",
          "title": "The Path to <1>Germany</1>",
          "subtitle": "A transparent, fully supported journey from your home country to your dream career in German healthcare."
        },
        "phases": [
          {
            "title": "The Foundation",
            "subtitle": "Registration & Assessment",
            "steps": [
              {
                "title": "Register With Us",
                "description": "Submit your CV in English and complete our professional questionnaire. We immediately start matching your profile with suitable positions.",
                "details": ["Confidential handling", "Profile analysis", "Immediate matching"]
              },
              {
                "title": "GPN Interview",
                "description": "An online meeting to understand your expectations, motivation, and professional experience. We clarify the process and answer all your questions.",
                "details": ["Expectation setting", "Process overview", "Family support discussion"]
              },
              {
                "title": "Reference Check",
                "description": "We contact two of your references (superiors or tutors) to verify your expertise as a specialist doctor, dentist, or nurse.",
                "details": ["Verification of skills", "Professional history", "Quality assurance"]
              },
              {
                "title": "Employer Interview & Study Tour",
                "description": "Selected candidates are invited for a 2-3 day study tour in Germany. Meet your future employer, see the clinic, and explore the city.",
                "details": ["Flight & Hotel covered", "Meet the team", "City exploration"],
                "highlight": "HIGHLIGHT"
              }
            ]
          },
          {
            "title": "The Bridge",
            "subtitle": "Language Mastery",
            "steps": [
              {
                "title": "Intensive Course",
                "description": "17-20 weeks of online intensive training. Reach B1 level from home, then complete B2 in Germany.",
                "details": ["Online platform", "Flexible schedule", "Medical terminology"]
              },
              {
                "title": "Financial Support",
                "description": "Receive a monthly allowance during your course. We invest in your success before you even start working.",
                "details": ["€800+ for Doctors", "€600+ for Nurses", "Course fees sponsored"]
              }
            ]
          },
          {
            "title": "The Destination",
            "subtitle": "Employment & Relocation",
            "steps": [
              {
                "title": "Visa & Recognition",
                "description": "Full support for non-EU citizens. We handle the recognition of your degree and specialist title.",
                "details": ["Degree recognition", "Visa processing", "Work permit"]
              },
              {
                "title": "Start Your Career",
                "description": "Begin your new life in Germany with a secure contract, accommodation support, and a welcoming community.",
                "details": ["Integration support", "Housing assistance", "Community network"]
              }
            ]
          }
        ],
        "cta": {
          "title": "Ready to start your journey?",
          "button": "Apply Now - It's Free"
        }
      },
      "jobsPage": {
        "hero": {
          "badge": "CAREER OPPORTUNITIES",
          "badgeHiring": "ACTIVELY HIRING",
          "title": "Find Your Place in <1>German Healthcare</1>",
          "subtitle": "From specialized surgery to compassionate home care, we connect you with prestigious employers across the German public health sector."
        },
        "categories": {
          "title": "Specialized Fields",
          "subtitle": "We recruit for a wide range of medical specialties. Find the path that matches your expertise.",
          "items": [
            {
              "title": "Home Nursing",
              "description": "Provide compassionate care in a home setting. High demand due to demographic changes.",
              "tags": ["High Demand", "Flexible"]
            },
            {
              "title": "Surgery",
              "description": "Join elite surgical teams in top German clinics. Advanced technology and professional growth.",
              "tags": ["Specialist", "Tech-Focused"]
            },
            {
              "title": "Dialysis",
              "description": "Specialized care in a sector with long-term stability and growth opportunities.",
              "tags": ["Stable", "Specialized"]
            },
            {
              "title": "Intensive Care",
              "description": "Critical care excellence. Work with cutting-edge equipment in modern facilities.",
              "tags": ["Critical Care", "Modern"]
            },
            {
              "title": "Inpatient Care",
              "description": "Comprehensive patient care in GP networks. Experience a variety of medical cases.",
              "tags": ["Diverse", "Team-Oriented"]
            },
            {
              "title": "Neurology",
              "description": "Advance your career in neurology. Increasing need for specialists in this field.",
              "tags": ["Growing Field", "Research"]
            }
          ],
          "viewDetails": "View Details"
        },
        "workModels": {
          "title": "Work Your Way",
          "subtitle": "We understand that every professional has different needs. Whether you're looking for career acceleration or work-life balance, we have the right model for you.",
          "fullTime": {
            "title": "Full Time",
            "description": "Maximum career growth, full benefits, and rapid advancement.",
            "imageTitle": "Accelerate Your Career",
            "imageSubtitle": "Direct access to Germany's best employers with comprehensive support."
          },
          "partTime": {
            "title": "Part Time",
            "description": "Flexible schedules, work-life balance, and continued professional practice.",
            "imageTitle": "Balance Your Life",
            "imageSubtitle": "Access the best part-time jobs in German healthcare."
          }
        },
        "cta": {
          "title": "Ready to Take the Next Step?",
          "register": "Register Now",
          "contact": "Contact Us"
        }
      },
      "faqPage": {
        "hero": {
          "badge": "SUPPORT CENTER",
          "title": "Frequently Asked <1>Questions</1>",
          "subtitle": "Find answers to common questions about registration, language courses, and working in Germany.",
          "searchPlaceholder": "Search for answers..."
        },
        "sections": {
          "registration": "Registration",
          "language": "Language Course",
          "relocation": "Relocation / Job"
        },
        "questions": {
          "registration": [
            {
              "q": "WHAT ARE THE REQUIREMENTS OF APPLYING FOR MEDICAL JOB OFFERS IN Germany?",
              "a": {
                "intro": "In order to be able to apply for medical job offers in Germany you must fulfill the following requirements:",
                "l1": "Be a specialist doctor or dentist",
                "l2": "Have your medical degree and specialist title recognized by one of the EU member countries",
                "l3": "If your degree isn’t from the EU – Send us a mail at <1>non.eu.medicine@gesundheit-pn.de</1>"
              }
            },
            {
              "q": "What are the requirements of applying for Nursing job in Germany?",
              "a": {
                "p1": "<0>You need to have your qualifications recognized in Germany:</0> If you have obtained your nursing qualifications outside EU, you need to have these recognized in EU. The competent authority will verify whether or not the professional qualifications which you have acquired abroad are fully equivalent to the corresponding qualification issued in Germany. If this is not the case, you can sign up for an adaptation course.",
                "p2": "<0>You need to speak German well enough:</0> Depending on the German city in which you intend to work, you need to prove you have a B1 or B2 German proficiency level under the European Framework of Reference.",
                "p3": "<0>You need to be in good health:</0> You need to present a certificate issued by a German doctor or in an EU doctor stating that you are physically and mentally fit and able to work in nursing care.",
                "p4": "<0>You need to be trustworthy:</0> In order to prove that you are trustworthy, you need to provide a police-clearance certificate. Depending on your situation, either a police-clearance certificate issued in Germany or issued your home country will be necessary."
              }
            },
            {
              "q": "How do I receive interviews at Gesundheit personal netz?",
              "a": {
                "intro": "You’ll begin receiving interviews from us in three easy steps:",
                "l1": "Register on the Gesundheit-Pn.de platform via the website.",
                "l2": "After registering, we will organise a meeting online.",
                "l3": "A GPNz career counselor will call you to find out what is particularly important to you in your job search. We will present you with the currently open positions in your speciality, and we will inform you about the selection process, the services and support GPNz offers to you and your family."
              }
            },
            {
              "q": "Is my data safe at Gesundheit Personal Netz?",
              "a": "Our goal is to put our candidates first, which would not be possible if your data is not secure and your privacy respected. Thus, we commit to handling your data with the utmost care and in accordance with appropriate laws like GDPR. As an example, your personal profile is only visible to you and your career consultant. As well, we will only pass your application on to third parties with your approval first."
            }
          ],
          "language": [
            {
              "q": "Do I have to pay for the course?",
              "a": "That depends on the arrangement we will have with you after our interview with you; The language course can be sponsored by the employer or by the government of Germany or by Individuals."
            },
            {
              "q": "Is it possible to learn German in four months?",
              "a": "Yes, if you put a lot of effort into our internet stacked videos as well as in the intensive online classes, you will have a good enough level to be able to start your employment and communicate with colleagues and patients."
            },
            {
              "q": "What is the duration of the Language course?",
              "a": {
                "p1": "The intensive course lasts 16-20 weeks, depending on your commitment level. You can join our online Intensive course. It provides you with the knowledge and vocabulary needed to communicate with your future colleagues and patients.",
                "p2": "You can also attend our online intensive course upto A2 levels (10 weeks - 12 weeks) and continue with B1 – B2 in Germany."
              }
            },
            {
              "q": "Do I have a contract guaranteeing employment when I start the language course?",
              "a": "Every nurse starting the course will already have qualified for a job placement. We cannot jump the bureaucratic process, verifications and essential language course. During the language course training, you have an interview with your future employer in german language. If you are offered employment and you accept you will get a contract guaranteeing the employment on condition that you complete the language course. Your contract is always with the future employer, later with the public healthcare system of Germany, not with Gesundheit Personal Netz."
            }
          ],
          "relocation": [
            {
              "q": "Do I get to choose the city to work?",
              "a": "Yes, You do! During the interview you can choose which cities you prefer to receive jobs offer from us."
            },
            {
              "q": "What happens if I do not like my new employer?",
              "a": "Contact GPN career counselor if you have problems with your new employer. We will try to clarify the situation through a conversation."
            },
            {
              "q": "Do I have to pay any other service?",
              "a": "Flight tickets and hotel costs will be paid by the future employer during the study tour. We will also organise a personal tour guide who will show you around during your stay."
            }
          ]
        }
      },
      "common": {
        "readMore": "Read More",
        "applyNow": "Apply Now"
      }
    }
  },
  de: {
    translation: {
      "nav": {
        "home": "Startseite",
        "process": "Der Prozess",
        "jobs": "Stellenangebote",
        "employers": "Arbeitgeber",
        "about": "Über Uns",
        "faq": "FAQ",
        "contact": "Kontakt"
      },
      "home": {
        "hero": {
          "badge": "Bewerbungen für 2025 werden angenommen",
          "slides": [
            { "title": "Bringen Sie Ihre medizinische Karriere in Deutschland voran", "subtitle": "Arbeiten Sie in erstklassigen Krankenhäusern und Gesundheitseinrichtungen mit voller Umzugsunterstützung." },
            { "title": "Premium Gehalt & Leistungen", "subtitle": "Verdienen Sie monatlich zwischen 2.800 € – 4.560 € mit umfassender sozialer Absicherung." },
            { "title": "Nahtlose Integrationsunterstützung", "subtitle": "Vom Sprachtraining bis zur Visabearbeitung übernehmen wir jeden Schritt für Sie." }
          ]
        },
        "howItWorks": {
          "badge": "IHRE REISE",
          "title": "Weg nach <1>Deutschland</1>",
          "subtitle": "Ein kuratierter dreistufiger Prozess für medizinische Exzellenz und nahtlose Integration.",
          "steps": [
            { "title": "Registrierung & Profil", "subtitle": "Das Fundament", "description": "Beginnen Sie Ihre Reise mit der Erstellung eines umfassenden professionellen Profils. Wir analysieren Ihre Qualifikationen nach deutschen Standards.", "details": ["CV-Analyse", "Kompetenzbewertung", "Profiloptimierung"] },
            { "title": "Sprachbeherrschung", "subtitle": "Die Brücke", "description": "Tauchen Sie ein in unser spezialisiertes medizinisches Deutschprogramm. Von A1 bis B2 sorgen wir dafür, dass Sie sicher kommunizieren.", "details": ["Intensivkurse", "Medizinische Terminologie", "Kulturelles Coaching"] },
            { "title": "Vermittlung & Umzug", "subtitle": "Das Ziel", "description": "Sichern Sie sich Ihre Position in einer deutschen Top-Medizineinrichtung. Wir kümmern uns um Logistik, Visum und Integration.", "details": ["Job-Matching", "Visum-Support", "Umzugshilfe"] }
          ],
          "cta": { "start": "Bewerbung starten", "view": "Vollständigen Prozess ansehen" }
        },
        "opportunities": {
          "title": "Karriere <1>Horizonte</1>",
          "subtitle": "Entdecken Sie Möglichkeiten, die Ihren Ambitionen entsprechen. Wir arbeiten mit Deutschlands renommiertesten Gesundheitseinrichtungen zusammen.",
          "viewAll": "Alle offenen Stellen",
          "cards": [
            { "title": "Medizin", "subtitle": "Ärzte & Spezialisten", "description": "Schließen Sie sich weltbekannten medizinischen Teams an. Wir sind spezialisiert auf die Vermittlung von Assistenz-, Fach- und Oberärzten.", "salaryLabel": "Monatsgehalt", "locations": "Berlin, München, Hamburg" },
            { "title": "Pflege", "subtitle": "Gesundheits- & Krankenpfleger", "description": "Heben Sie Ihre Pflegekarriere auf ein neues Level. Erleben Sie fortschrittliche Gesundheitssysteme und eine hervorragende Work-Life-Balance.", "salaryLabel": "Monatsgehalt", "locations": "Bundesweit" },
            { "title": "Gesundheitsberufe", "subtitle": "Therapeuten & Techniker", "description": "Wichtige Rollen in Rehabilitation und Diagnostik. Physiotherapeuten, Radiologen und Labortechniker sind sehr gefragt.", "salaryLabel": "Monatsgehalt", "locations": "Großstädte" }
          ]
        },
        "about": {
          "badge": "Wer Wir Sind",
          "title": "Die Lücke im <1>Globalen Gesundheitswesen</1> schließen",
          "description": "Gesundheit Personal Netz ist eine führende deutsche Personalvermittlungsagentur, die talentierte internationale Gesundheitsfachkräfte mit erstklassigen medizinischen Einrichtungen in Deutschland verbindet. Wir finden nicht nur einen Job; wir bauen Ihre Zukunft.",
          "stats": {
            "placements": "Vermittlungen",
            "retention": "Bleibequote",
            "partners": "Partner",
            "support": "Support"
          },
          "cards": {
            "professionals": { "title": "Für Fachkräfte", "subtitle": "Karriereentwicklung" },
            "employers": { "title": "Für Arbeitgeber", "subtitle": "Qualitätspersonal" }
          },
          "benefits": [
            { "title": "100% Diskret & Professionell", "description": "Wir bieten eine extrem günstige und hochwertige HR-Lösung. Überzeugen Sie Ihren Wunscharbeitgeber mit uns als starkem Partner." },
            { "title": "Karriere-Ressourcen", "description": "Wir helfen Ihnen, den Arbeitgeber zu finden, bei dem Ihre Arbeit geschätzt und entsprechend vergütet wird." },
            { "title": "Beste Angebote", "description": "Wir arbeiten direkt mit Führungskräften und HR-Personal zusammen und erhalten erste Benachrichtigungen über Möglichkeiten basierend auf IHREN Interessen." },
            { "title": "Zertifizierte Arbeitgeber", "description": "Wir wählen Arbeitgeber sorgfältig aus und kooperieren nur mit Pflegediensten, die hohe Qualitätsstandards erfüllen." },
            { "title": "Sprachunterstützung", "description": "Umfassendes Deutsch-Sprachtraining, damit Sie effektiv mit Kollegen und Patienten kommunizieren können." },
            { "title": "Unsere Philosophie", "description": "Unsere Arbeit ist erfolgreich, wenn sich unsere Kandidaten und Arbeitgeber bei uns wohl und sicher fühlen." }
          ]
        },
        "testimonials": {
          "badge": "Vertraut von 500+ Fachkräften",
          "title": "Erfolgs<1>geschichten</1>",
          "verified": "Verifizierte Vermittlung",
          "viewProfile": "Profil ansehen",
          "cards": [
            { "role": "Intensivpflege-Spezialistin", "location": "Aus Spanien", "quote": "Das Niveau der Professionalität bei Gesundheit PN ist unübertroffen. Sie haben mir nicht nur einen Job gefunden, sondern einen Karriereweg geschmiedet." },
            { "role": "Leitender Chirurg", "location": "Aus Ägypten", "quote": "Meine medizinische Praxis nach Deutschland zu verlegen schien unmöglich, bis ich dieses Team traf. Ihr tiefes Verständnis hat mir Monate an Papierkram erspart." },
            { "role": "Leitung Geriatrie", "location": "Aus Nigeria", "quote": "Ich suchte nach Stabilität und Wachstum. Gesundheit PN bot einen transparenten Prozess von Lagos nach Stuttgart. Heute leite ich mein eigenes Team." }
          ]
        }
      },
      "processPage": {
        "hero": {
          "badge": "IHRE ROADMAP",
          "title": "Der Weg nach <1>Deutschland</1>",
          "subtitle": "Eine transparente, vollständig unterstützte Reise von Ihrem Heimatland zu Ihrer Traumkarriere im deutschen Gesundheitswesen."
        },
        "phases": [
          {
            "title": "Das Fundament",
            "subtitle": "Registrierung & Bewertung",
            "steps": [
              {
                "title": "Registrieren Sie sich bei uns",
                "description": "Reichen Sie Ihren Lebenslauf auf Englisch ein und füllen Sie unseren professionellen Fragebogen aus. Wir beginnen sofort mit der Zuordnung Ihres Profils zu geeigneten Positionen.",
                "details": ["Vertrauliche Behandlung", "Profilanalyse", "Sofortige Zuordnung"]
              },
              {
                "title": "GPN Interview",
                "description": "Ein Online-Meeting, um Ihre Erwartungen, Motivation und Berufserfahrung zu verstehen. Wir klären den Prozess und beantworten alle Ihre Fragen.",
                "details": ["Erwartungsklärung", "Prozessübersicht", "Familienunterstützung"]
              },
              {
                "title": "Referenzprüfung",
                "description": "Wir kontaktieren zwei Ihrer Referenzen (Vorgesetzte oder Tutoren), um Ihre Expertise als Facharzt, Zahnarzt oder Krankenpfleger zu überprüfen.",
                "details": ["Kompetenzüberprüfung", "Berufsgeschichte", "Qualitätssicherung"]
              },
              {
                "title": "Arbeitgeberinterview & Studienreise",
                "description": "Ausgewählte Kandidaten werden zu einer 2-3-tägigen Studienreise nach Deutschland eingeladen. Treffen Sie Ihren zukünftigen Arbeitgeber, sehen Sie die Klinik und erkunden Sie die Stadt.",
                "details": ["Flug & Hotel übernommen", "Team kennenlernen", "Stadterkundung"],
                "highlight": "HIGHLIGHT"
              }
            ]
          },
          {
            "title": "Die Brücke",
            "subtitle": "Sprachbeherrschung",
            "steps": [
              {
                "title": "Intensivkurs",
                "description": "17-20 Wochen Online-Intensivtraining. Erreichen Sie B1-Niveau von zu Hause aus, dann B2 in Deutschland.",
                "details": ["Online-Plattform", "Flexibler Zeitplan", "Medizinische Terminologie"]
              },
              {
                "title": "Finanzielle Unterstützung",
                "description": "Erhalten Sie während Ihres Kurses eine monatliche Zulage. Wir investieren in Ihren Erfolg, bevor Sie überhaupt mit der Arbeit beginnen.",
                "details": ["800€+ für Ärzte", "600€+ für Pflegekräfte", "Kursgebühren gesponsert"]
              }
            ]
          },
          {
            "title": "Das Ziel",
            "subtitle": "Beschäftigung & Umzug",
            "steps": [
              {
                "title": "Visum & Anerkennung",
                "description": "Volle Unterstützung für Nicht-EU-Bürger. Wir kümmern uns um die Anerkennung Ihres Abschlusses und Facharzttitels.",
                "details": ["Abschlussanerkennung", "Visumbearbeitung", "Arbeitserlaubnis"]
              },
              {
                "title": "Starten Sie Ihre Karriere",
                "description": "Beginnen Sie Ihr neues Leben in Deutschland mit einem sicheren Vertrag, Unterkunftsunterstützung und einer einladenden Gemeinschaft.",
                "details": ["Integrationsunterstützung", "Wohnungshilfe", "Gemeinschaftsnetzwerk"]
              }
            ]
          }
        ],
        "cta": {
          "title": "Bereit, Ihre Reise zu beginnen?",
          "button": "Jetzt bewerben - Kostenlos"
        }
      },
      "jobsPage": {
        "hero": {
          "badge": "KARRIEREMÖGLICHKEITEN",
          "badgeHiring": "AKTIV EINSTELLEND",
          "title": "Finden Sie Ihren Platz im <1>deutschen Gesundheitswesen</1>",
          "subtitle": "Von spezialisierter Chirurgie bis zur mitfühlenden häuslichen Pflege verbinden wir Sie mit renommierten Arbeitgebern im deutschen öffentlichen Gesundheitssektor."
        },
        "categories": {
          "title": "Spezialisierte Bereiche",
          "subtitle": "Wir rekrutieren für eine breite Palette medizinischer Fachgebiete. Finden Sie den Weg, der zu Ihrer Expertise passt.",
          "items": [
            {
              "title": "Häusliche Pflege",
              "description": "Bieten Sie mitfühlende Pflege in einem häuslichen Umfeld. Hohe Nachfrage aufgrund demografischer Veränderungen.",
              "tags": ["Hohe Nachfrage", "Flexibel"]
            },
            {
              "title": "Chirurgie",
              "description": "Schließen Sie sich Elite-Chirurgie-Teams in deutschen Top-Kliniken an. Fortschrittliche Technologie und berufliches Wachstum.",
              "tags": ["Spezialist", "Technologieorientiert"]
            },
            {
              "title": "Dialyse",
              "description": "Spezialisierte Pflege in einem Sektor mit langfristiger Stabilität und Wachstumschancen.",
              "tags": ["Stabil", "Spezialisiert"]
            },
            {
              "title": "Intensivpflege",
              "description": "Exzellenz in der Intensivpflege. Arbeiten Sie mit modernster Ausrüstung in modernen Einrichtungen.",
              "tags": ["Intensivpflege", "Modern"]
            },
            {
              "title": "Stationäre Pflege",
              "description": "Umfassende Patientenversorgung in Hausarztnetzwerken. Erleben Sie eine Vielzahl medizinischer Fälle.",
              "tags": ["Vielfältig", "Teamorientiert"]
            },
            {
              "title": "Neurologie",
              "description": "Fördern Sie Ihre Karriere in der Neurologie. Steigender Bedarf an Spezialisten in diesem Bereich.",
              "tags": ["Wachsendes Feld", "Forschung"]
            }
          ],
          "viewDetails": "Details ansehen"
        },
        "workModels": {
          "title": "Arbeiten Sie auf Ihre Weise",
          "subtitle": "Wir verstehen, dass jeder Fachmann unterschiedliche Bedürfnisse hat. Ob Sie nach Karrierebeschleunigung oder Work-Life-Balance suchen, wir haben das richtige Modell für Sie.",
          "fullTime": {
            "title": "Vollzeit",
            "description": "Maximales Karrierewachstum, volle Leistungen und schneller Aufstieg.",
            "imageTitle": "Beschleunigen Sie Ihre Karriere",
            "imageSubtitle": "Direkter Zugang zu Deutschlands besten Arbeitgebern mit umfassender Unterstützung."
          },
          "partTime": {
            "title": "Teilzeit",
            "description": "Flexible Zeitpläne, Work-Life-Balance und fortgesetzte berufliche Praxis.",
            "imageTitle": "Balancieren Sie Ihr Leben",
            "imageSubtitle": "Zugang zu den besten Teilzeitjobs im deutschen Gesundheitswesen."
          }
        },
        "cta": {
          "title": "Bereit für den nächsten Schritt?",
          "register": "Jetzt registrieren",
          "contact": "Kontaktieren Sie uns"
        }
      },
      "faqPage": {
        "hero": {
          "badge": "SUPPORT-CENTER",
          "title": "Häufig gestellte <1>Fragen</1>",
          "subtitle": "Finden Sie Antworten auf häufige Fragen zu Registrierung, Sprachkursen und Arbeiten in Deutschland.",
          "searchPlaceholder": "Nach Antworten suchen..."
        },
        "sections": {
          "registration": "Registrierung",
          "language": "Sprachkurs",
          "relocation": "Umzug / Job"
        },
        "questions": {
          "registration": [
            {
              "q": "WELCHE VORAUSSETZUNGEN GIBT ES FÜR DIE BEWERBUNG AUF MEDIZINISCHE STELLENANGEBOTE IN DEUTSCHLAND?",
              "a": {
                "intro": "Um sich auf medizinische Stellenangebote in Deutschland bewerben zu können, müssen Sie folgende Voraussetzungen erfüllen:",
                "l1": "Facharzt oder Zahnarzt sein",
                "l2": "Ihr Medizinstudium und Ihren Facharzttitel von einem der EU-Mitgliedsländer anerkannt haben",
                "l3": "Wenn Ihr Abschluss nicht aus der EU stammt – Senden Sie uns eine E-Mail an <1>non.eu.medicine@gesundheit-pn.de</1>"
              }
            },
            {
              "q": "Was sind die Voraussetzungen für eine Bewerbung als Pflegekraft in Deutschland?",
              "a": {
                "p1": "<0>Sie müssen Ihre Qualifikationen in Deutschland anerkennen lassen:</0> Wenn Sie Ihre Pflegequalifikationen außerhalb der EU erworben haben, müssen Sie diese in der EU anerkennen lassen. Die zuständige Behörde prüft, ob die im Ausland erworbenen Berufsqualifikationen mit der entsprechenden deutschen Qualifikation völlig gleichwertig sind. Ist dies nicht der Fall, können Sie sich für einen Anpassungslehrgang anmelden.",
                "p2": "<0>Sie müssen gut genug Deutsch sprechen:</0> Je nachdem, in welcher deutschen Stadt Sie arbeiten möchten, müssen Sie Deutschkenntnisse auf dem Niveau B1 oder B2 des Europäischen Referenzrahmens nachweisen.",
                "p3": "<0>Sie müssen gesund sein:</0> Sie müssen ein Attest eines deutschen oder EU-Arztes vorlegen, das bescheinigt, dass Sie körperlich und geistig fit und fähig sind, in der Pflege zu arbeiten.",
                "p4": "<0>Sie müssen vertrauenswürdig sein:</0> Um Ihre Vertrauenswürdigkeit nachzuweisen, müssen Sie ein polizeiliches Führungszeugnis vorlegen. Je nach Situation ist entweder ein in Deutschland oder in Ihrem Heimatland ausgestelltes Führungszeugnis erforderlich."
              }
            },
            {
              "q": "Wie erhalte ich Vorstellungsgespräche bei Gesundheit Personal Netz?",
              "a": {
                "intro": "Sie erhalten Vorstellungsgespräche von uns in drei einfachen Schritten:",
                "l1": "Registrieren Sie sich auf der Plattform Gesundheit-Pn.de über die Website.",
                "l2": "Nach der Registrierung organisieren wir ein Online-Meeting.",
                "l3": "Ein GPNz-Karriereberater ruft Sie an, um herauszufinden, was Ihnen bei Ihrer Jobsuche besonders wichtig ist. Wir stellen Ihnen die aktuell offenen Stellen in Ihrem Fachgebiet vor und informieren Sie über den Auswahlprozess, die Dienstleistungen und die Unterstützung, die GPNz Ihnen und Ihrer Familie bietet."
              }
            },
            {
              "q": "Sind meine Daten bei Gesundheit Personal Netz sicher?",
              "a": "Unser Ziel ist es, unsere Kandidaten an erste Stelle zu setzen, was nicht möglich wäre, wenn Ihre Daten nicht sicher wären und Ihre Privatsphäre nicht respektiert würde. Daher verpflichten wir uns, Ihre Daten mit größter Sorgfalt und in Übereinstimmung mit den entsprechenden Gesetzen wie der DSGVO zu behandeln. Zum Beispiel ist Ihr persönliches Profil nur für Sie und Ihren Karriereberater sichtbar. Auch geben wir Ihre Bewerbung nur mit Ihrer vorherigen Zustimmung an Dritte weiter."
            }
          ],
          "language": [
            {
              "q": "Muss ich für den Kurs bezahlen?",
              "a": "Das hängt von der Vereinbarung ab, die wir nach unserem Gespräch mit Ihnen treffen; Der Sprachkurs kann vom Arbeitgeber, von der deutschen Regierung oder von Einzelpersonen gesponsert werden."
            },
            {
              "q": "Ist es möglich, Deutsch in vier Monaten zu lernen?",
              "a": "Ja, wenn Sie viel Mühe in unsere Internet-Videos sowie in die intensiven Online-Klassen stecken, werden Sie ein ausreichend gutes Niveau haben, um Ihre Beschäftigung zu beginnen und mit Kollegen und Patienten zu kommunizieren."
            },
            {
              "q": "Wie lange dauert der Sprachkurs?",
              "a": {
                "p1": "Der Intensivkurs dauert 16-20 Wochen, abhängig von Ihrem Engagement. Sie können an unserem Online-Intensivkurs teilnehmen. Er vermittelt Ihnen das Wissen und den Wortschatz, den Sie benötigen, um mit Ihren zukünftigen Kollegen und Patienten zu kommunizieren.",
                "p2": "Sie können auch unseren Online-Intensivkurs bis zum Niveau A2 (10 Wochen - 12 Wochen) und besuchen und mit B1 – B2 in Deutschland fortfahren."
              }
            },
            {
              "q": "Habe ich einen Vertrag, der eine Anstellung garantiert, wenn ich den Sprachkurs beginne?",
              "a": "Jede Pflegekraft, die den Kurs beginnt, hat sich bereits für eine Arbeitsvermittlung qualifiziert. Wir können den bürokratischen Prozess, die Überprüfungen und den wesentlichen Sprachkurs nicht überspringen. Während des Sprachkurses haben Sie ein Vorstellungsgespräch mit Ihrem zukünftigen Arbeitgeber in deutscher Sprache. Wenn Ihnen eine Anstellung angeboten wird und Sie annehmen, erhalten Sie einen Vertrag, der die Anstellung unter der Bedingung garantiert, dass Sie den Sprachkurs abschließen. Ihr Vertrag ist immer mit dem zukünftigen Arbeitgeber, später mit dem öffentlichen Gesundheitssystem Deutschlands, nicht mit Gesundheit Personal Netz."
            }
          ],
          "relocation": [
            {
              "q": "Darf ich mir die Stadt aussuchen, in der ich arbeite?",
              "a": "Ja, das dürfen Sie! Während des Vorstellungsgesprächs können Sie wählen, aus welchen Städten Sie Jobangebote von uns erhalten möchten."
            },
            {
              "q": "Was passiert, wenn ich meinen neuen Arbeitgeber nicht mag?",
              "a": "Kontaktieren Sie den GPN-Karriereberater, wenn Sie Probleme mit Ihrem neuen Arbeitgeber haben. Wir werden versuchen, die Situation durch ein Gespräch zu klären."
            },
            {
              "q": "Muss ich für andere Dienstleistungen bezahlen?",
              "a": "Flugtickets und Hotelkosten werden während der Studienreise vom zukünftigen Arbeitgeber bezahlt. Wir organisieren auch einen persönlichen Reiseleiter, der Sie während Ihres Aufenthalts herumführt."
            }
          ]
        }
      },
      "common": {
        "readMore": "Mehr lesen",
        "applyNow": "Jetzt bewerben"
      }
    }
  },
  nl: {
    translation: {
      "nav": {
        "home": "Home",
        "process": "Het Proces",
        "jobs": "Vacatures",
        "employers": "Werkgevers",
        "about": "Over Ons",
        "faq": "FAQ",
        "contact": "Contact"
      },
      "home": {
        "hero": {
          "badge": "Inschrijvingen voor 2025 geopend",
          "slides": [
            { "title": "Bevorder uw medische carrière in Duitsland", "subtitle": "Werk in topziekenhuizen en zorginstellingen met volledige verhuisondersteuning." },
            { "title": "Premium Salaris & Voordelen", "subtitle": "Verdien maandelijks tussen €2.800 – €4.560 met uitgebreide sociale zekerheid." },
            { "title": "Naadloze Integratie Ondersteuning", "subtitle": "Van taaltraining tot visumaanvraag, wij regelen elke stap voor u." }
          ]
        },
        "howItWorks": {
          "badge": "UW REIS",
          "title": "Weg naar <1>Duitsland</1>",
          "subtitle": "Een samengesteld driestappenproces ontworpen voor medische excellentie en naadloze integratie.",
          "steps": [
            { "title": "Registratie & Profiel", "subtitle": "De Basis", "description": "Begin uw reis door een uitgebreid professioneel profiel aan te maken. Wij analyseren uw kwalificaties volgens Duitse normen.", "details": ["CV Analyse", "Vaardigheidsbeoordeling", "Profieloptimalisatie"] },
            { "title": "Taalbeheersing", "subtitle": "De Brug", "description": "Dompel uzelf onder in ons gespecialiseerde medische Duitse programma. Van A1 tot B2 zorgen wij ervoor dat u met vertrouwen communiceert.", "details": ["Intensieve Cursussen", "Medische Terminologie", "Culturele Coaching"] },
            { "title": "Plaatsing & Verhuizing", "subtitle": "De Bestemming", "description": "Verzeker uw positie bij een top Duitse medische faciliteit. Wij regelen de logistiek, visum en integratieproces.", "details": ["Job Matching", "Visum Ondersteuning", "Verhuishulp"] }
          ],
          "cta": { "start": "Start Uw Aanvraag", "view": "Bekijk Volledig Proces" }
        },
        "opportunities": {
          "title": "Carrière <1>Horizonten</1>",
          "subtitle": "Ontdek kansen die passen bij uw ambitie. Wij werken samen met Duitslands meest prestigieuze zorginstellingen.",
          "viewAll": "Bekijk Alle Vacatures",
          "cards": [
            { "title": "Geneeskunde", "subtitle": "Artsen & Specialisten", "description": "Sluit u aan bij wereldberoemde medische teams. Wij zijn gespecialiseerd in het plaatsen van artsen in top Duitse ziekenhuizen.", "salaryLabel": "Maandsalaris", "locations": "Berlijn, München, Hamburg" },
            { "title": "Verpleging", "subtitle": "Geregistreerde & IC Verpleegkundigen", "description": "Til uw verpleegkundige carrière naar een hoger niveau. Ervaar geavanceerde zorgsystemen en een uitzonderlijke werk-privébalans.", "salaryLabel": "Maandsalaris", "locations": "Landelijk" },
            { "title": "Allied Health", "subtitle": "Therapeuten & Technici", "description": "Vitale rollen in revalidatie en diagnostiek. Fysiotherapeuten, radiografen en laboratoriumtechnici zijn veelgevraagd.", "salaryLabel": "Maandsalaris", "locations": "Grote Steden" }
          ]
        },
        "about": {
          "badge": "Wie Zijn Wij",
          "title": "De Kloof in <1>Wereldwijde Gezondheidszorg</1> Overbruggen",
          "description": "Gesundheit Personal Netz is een toonaangevend Duits wervingsbureau dat getalenteerde internationale gezondheidsprofessionals verbindt met top medische instellingen in Duitsland.",
          "stats": {
            "placements": "Plaatsingen",
            "retention": "Behoudspercentage",
            "partners": "Partners",
            "support": "Ondersteuning"
          },
          "cards": {
            "professionals": { "title": "Voor Professionals", "subtitle": "Carrièrevooruitgang" },
            "employers": { "title": "Voor Werkgevers", "subtitle": "Kwaliteitspersoneel" }
          },
          "benefits": [
            { "title": "100% Discreet & Professioneel", "description": "Wij bieden een uiterst betaalbare en hoogwaardige HR-oplossing." },
            { "title": "Carrièrebronnen", "description": "Wij helpen u de werkgever te vinden waar uw werk wordt gewaardeerd." },
            { "title": "Beste Aanbiedingen", "description": "Wij werken direct samen met leidinggevenden en HR-personeel." },
            { "title": "Gecertificeerde Werkgevers", "description": "Wij selecteren werkgevers zorgvuldig en werken alleen samen met diensten die aan hoge normen voldoen." },
            { "title": "Taalondersteuning", "description": "Uitgebreide Duitse taaltraining voor effectieve communicatie." },
            { "title": "Onze Filosofie", "description": "Ons werk is succesvol wanneer kandidaten en werkgevers zich bij ons op hun gemak voelen." }
          ]
        },
        "testimonials": {
          "badge": "Vertrouwd door 500+ Professionals",
          "title": "Verhalen van <1>Succes</1>",
          "verified": "Geverifieerde Plaatsing",
          "viewProfile": "Bekijk Profiel",
          "cards": [
            { "role": "IC Verpleegkundige Specialist", "location": "Uit Spanje", "quote": "Het niveau van professionaliteit bij Gesundheit PN is ongeëvenaard. Ze vonden niet alleen een baan voor me; ze creëerden een carrièrepad." },
            { "role": "Senior Chirurg", "location": "Uit Egypte", "quote": "Mijn medische praktijk naar Duitsland verplaatsen leek onmogelijk totdat ik dit team ontmoette. Hun diepe begrip heeft me maanden papierwerk bespaard." },
            { "role": "Leidinggevende Geriatrie", "location": "Uit Nigeria", "quote": "Ik zocht stabiliteit en groei. Gesundheit PN bood een transparant proces van Lagos naar Stuttgart. Vandaag leid ik mijn eigen team." }
          ]
        }
      },
      "processPage": {
        "hero": {
          "badge": "UW ROUTEKAART",
          "title": "De Weg naar <1>Duitsland</1>",
          "subtitle": "Een transparante, volledig ondersteunde reis van uw thuisland naar uw droomcarrière in de Duitse gezondheidszorg."
        },
        "phases": [
          {
            "title": "De Basis",
            "subtitle": "Registratie & Beoordeling",
            "steps": [
              {
                "title": "Registreer bij ons",
                "description": "Dien uw CV in het Engels in en vul onze professionele vragenlijst in. We beginnen onmiddellijk met het matchen van uw profiel met geschikte posities.",
                "details": ["Vertrouwelijke behandeling", "Profielanalyse", "Onmiddellijke matching"]
              },
              {
                "title": "GPN Interview",
                "description": "Een online bijeenkomst om uw verwachtingen, motivatie en professionele ervaring te begrijpen. We verduidelijken het proces en beantwoorden al uw vragen.",
                "details": ["Verwachtingen stellen", "Procesoverzicht", "Familieondersteuning"]
              },
              {
                "title": "Referentiecontrole",
                "description": "We nemen contact op met twee van uw referenties (leidinggevenden of tutoren) om uw expertise als specialist arts, tandarts of verpleegkundige te verifiëren.",
                "details": ["Verificatie van vaardigheden", "Professionele geschiedenis", "Kwaliteitsborging"]
              },
              {
                "title": "Werkgeversinterview & Studiereis",
                "description": "Geselecteerde kandidaten worden uitgenodigd voor een 2-3 daagse studiereis in Duitsland. Ontmoet uw toekomstige werkgever, zie de kliniek en verken de stad.",
                "details": ["Vlucht & Hotel gedekt", "Ontmoet het team", "Stadverkenning"],
                "highlight": "HIGHLIGHT"
              }
            ]
          },
          {
            "title": "De Brug",
            "subtitle": "Taalbeheersing",
            "steps": [
              {
                "title": "Intensieve Cursus",
                "description": "17-20 weken online intensieve training. Bereik B1-niveau vanuit huis, voltooi vervolgens B2 in Duitsland.",
                "details": ["Online platform", "Flexibel schema", "Medische terminologie"]
              },
              {
                "title": "Financiële Ondersteuning",
                "description": "Ontvang een maandelijkse toelage tijdens uw cursus. We investeren in uw succes voordat u zelfs begint te werken.",
                "details": ["€800+ voor Artsen", "€600+ voor Verpleegkundigen", "Cursuskosten gesponsord"]
              }
            ]
          },
          {
            "title": "De Bestemming",
            "subtitle": "Werk & Verhuizing",
            "steps": [
              {
                "title": "Visum & Erkenning",
                "description": "Volledige ondersteuning voor niet-EU-burgers. Wij regelen de erkenning van uw diploma en specialisttitel.",
                "details": ["Diploma-erkenning", "Visumverwerking", "Werkvergunning"]
              },
              {
                "title": "Start Uw Carrière",
                "description": "Begin uw nieuwe leven in Duitsland met een veilig contract, huisvestingsondersteuning en een gastvrije gemeenschap.",
                "details": ["Integratieondersteuning", "Huisvestingshulp", "Gemeenschapsnetwerk"]
              }
            ]
          }
        ],
        "cta": {
          "title": "Klaar om uw reis te beginnen?",
          "button": "Solliciteer Nu - Gratis"
        }
      },
      "jobsPage": {
        "hero": {
          "badge": "CARRIÈREMOGELIJKHEDEN",
          "badgeHiring": "ACTIEF AAN HET WERVEN",
          "title": "Vind Uw Plaats in de <1>Duitse Gezondheidszorg</1>",
          "subtitle": "Van gespecialiseerde chirurgie tot meelevende thuiszorg, we verbinden u met prestigieuze werkgevers in de Duitse publieke gezondheidssector."
        },
        "categories": {
          "title": "Gespecialiseerde Gebieden",
          "subtitle": "We werven voor een breed scala aan medische specialismen. Vind het pad dat bij uw expertise past.",
          "items": [
            {
              "title": "Thuiszorg",
              "description": "Bied meelevende zorg in een thuisomgeving. Hoge vraag door demografische veranderingen.",
              "tags": ["Hoge Vraag", "Flexibel"]
            },
            {
              "title": "Chirurgie",
              "description": "Sluit u aan bij elite chirurgische teams in top Duitse klinieken. Geavanceerde technologie en professionele groei.",
              "tags": ["Specialist", "Tech-Gericht"]
            },
            {
              "title": "Dialyse",
              "description": "Gespecialiseerde zorg in een sector met langetermijnstabiliteit en groeimogelijkheden.",
              "tags": ["Stabiel", "Gespecialiseerd"]
            },
            {
              "title": "Intensieve Zorg",
              "description": "Excellentie in kritieke zorg. Werk met geavanceerde apparatuur in moderne faciliteiten.",
              "tags": ["Kritieke Zorg", "Modern"]
            },
            {
              "title": "Klinische Zorg",
              "description": "Uitgebreide patiëntenzorg in huisartsennetwerken. Ervaar een verscheidenheid aan medische gevallen.",
              "tags": ["Divers", "Teamgericht"]
            },
            {
              "title": "Neurologie",
              "description": "Bevorder uw carrière in neurologie. Toenemende behoefte aan specialisten in dit veld.",
              "tags": ["Groeiend Veld", "Onderzoek"]
            }
          ],
          "viewDetails": "Bekijk Details"
        },
        "workModels": {
          "title": "Werk Op Uw Manier",
          "subtitle": "We begrijpen dat elke professional verschillende behoeften heeft. Of u nu op zoek bent naar carrièreversnelling of werk-privébalans, we hebben het juiste model voor u.",
          "fullTime": {
            "title": "Voltijd",
            "description": "Maximale carrièregroei, volledige voordelen en snelle vooruitgang.",
            "imageTitle": "Versnel Uw Carrière",
            "imageSubtitle": "Directe toegang tot Duitslands beste werkgevers met uitgebreide ondersteuning."
          },
          "partTime": {
            "title": "Deeltijd",
            "description": "Flexibele schema's, werk-privébalans en voortgezette professionele praktijk.",
            "imageTitle": "Balanceer Uw Leven",
            "imageSubtitle": "Toegang tot de beste deeltijdbanen in de Duitse gezondheidszorg."
          }
        },
        "cta": {
          "title": "Klaar voor de Volgende Stap?",
          "register": "Registreer Nu",
          "contact": "Neem Contact Op"
        }
      },
      "faqPage": {
        "hero": {
          "badge": "SUPPORT CENTER",
          "title": "Veelgestelde <1>Vragen</1>",
          "subtitle": "Vind antwoorden op veelgestelde vragen over registratie, taalcursussen en werken in Duitsland.",
          "searchPlaceholder": "Zoek naar antwoorden..."
        },
        "sections": {
          "registration": "Registratie",
          "language": "Taalcursus",
          "relocation": "Verhuizing / Baan"
        },
        "questions": {
          "registration": [
            {
              "q": "WAT ZIJN DE VEREISTEN OM TE SOLLICITEREN OP MEDISCHE VACATURES IN DUITSLAND?",
              "a": {
                "intro": "Om te kunnen solliciteren op medische vacatures in Duitsland moet u aan de volgende vereisten voldoen:",
                "l1": "Specialist of tandarts zijn",
                "l2": "Uw medische graad en specialistische titel erkend hebben door een van de EU-lidstaten",
                "l3": "Als uw diploma niet uit de EU komt – Stuur ons een mail op <1>non.eu.medicine@gesundheit-pn.de</1>"
              }
            },
            {
              "q": "Wat zijn de vereisten om te solliciteren op een verpleegkundige baan in Duitsland?",
              "a": {
                "p1": "<0>U moet uw kwalificaties in Duitsland laten erkennen:</0> Als u uw verpleegkundige kwalificaties buiten de EU heeft behaald, moet u deze in de EU laten erkennen. De bevoegde autoriteit zal verifiëren of de beroepskwalificaties die u in het buitenland heeft verworven volledig gelijkwaardig zijn aan de overeenkomstige kwalificatie die in Duitsland is afgegeven. Als dit niet het geval is, kunt u zich aanmelden voor een aanpassingscursus.",
                "p2": "<0>U moet goed genoeg Duits spreken:</0> Afhankelijk van de Duitse stad waarin u wilt werken, moet u bewijzen dat u een B1 of B2 Duits taalvaardigheidsniveau heeft volgens het Europees Referentiekader.",
                "p3": "<0>U moet in goede gezondheid verkeren:</0> U moet een certificaat overleggen dat is afgegeven door een Duitse arts of in een EU-arts waarin staat dat u fysiek en mentaal fit bent en in staat bent om in de verpleging te werken.",
                "p4": "<0>U moet betrouwbaar zijn:</0> Om te bewijzen dat u betrouwbaar bent, moet u een verklaring van goed gedrag overleggen. Afhankelijk van uw situatie is een verklaring van goed gedrag afgegeven in Duitsland of in uw thuisland noodzakelijk."
              }
            },
            {
              "q": "Hoe ontvang ik interviews bij Gesundheit personal netz?",
              "a": {
                "intro": "U begint interviews van ons te ontvangen in drie eenvoudige stappen:",
                "l1": "Registreer op het Gesundheit-Pn.de platform via de website.",
                "l2": "Na registratie organiseren we een online bijeenkomst.",
                "l3": "Een GPNz loopbaanadviseur zal u bellen om erachter te komen wat voor u bijzonder belangrijk is bij uw zoektocht naar een baan. We zullen u de momenteel openstaande posities in uw specialiteit presenteren, en we zullen u informeren over het selectieproces, de diensten en ondersteuning die GPNz u en uw gezin biedt."
              }
            },
            {
              "q": "Zijn mijn gegevens veilig bij Gesundheit Personal Netz?",
              "a": "Ons doel is om onze kandidaten op de eerste plaats te zetten, wat niet mogelijk zou zijn als uw gegevens niet veilig zijn en uw privacy niet wordt gerespecteerd. Daarom verplichten wij ons om uw gegevens met de grootste zorg en in overeenstemming met de toepasselijke wetten zoals de AVG te behandelen. Bijvoorbeeld, uw persoonlijke profiel is alleen zichtbaar voor u en uw loopbaanadviseur. Ook geven wij uw sollicitatie alleen door aan derden met uw voorafgaande goedkeuring."
            }
          ],
          "language": [
            {
              "q": "Moet ik betalen voor de cursus?",
              "a": "Dat hangt af van de regeling die we met u zullen hebben na ons interview met u; De taalcursus kan worden gesponsord door de werkgever of door de overheid van Duitsland of door individuen."
            },
            {
              "q": "Is het mogelijk om Duits te leren in vier maanden?",
              "a": "Ja, als u veel moeite steekt in onze internet gestapelde video's evenals in de intensieve online lessen, zult u een goed genoeg niveau hebben om uw dienstverband te beginnen en te communiceren met collega's en patiënten."
            },
            {
              "q": "Wat is de duur van de taalcursus?",
              "a": {
                "p1": "De intensieve cursus duurt 16-20 weken, afhankelijk van uw inzet. U kunt deelnemen aan onze online intensieve cursus. Het biedt u de kennis en woordenschat die nodig is om te communiceren met uw toekomstige collega's en patiënten.",
                "p2": "U kunt ook onze online intensieve cursus volgen tot A2-niveaus (10 weken - 12 weken) en doorgaan met B1 – B2 in Duitsland."
              }
            },
            {
              "q": "Heb ik een contract dat werk garandeert wanneer ik met de taalcursus begin?",
              "a": "Elke verpleegkundige die met de cursus begint, heeft zich al gekwalificeerd voor een baanplaatsing. We kunnen het bureaucratische proces, verificaties en essentiële taalcursus niet overslaan. Tijdens de taalcursustraining heeft u een interview met uw toekomstige werkgever in de Duitse taal. Als u een baan wordt aangeboden en u accepteert, krijgt u een contract dat de tewerkstelling garandeert op voorwaarde dat u de taalcursus voltooit. Uw contract is altijd met de toekomstige werkgever, later met het openbare gezondheidszorgsysteem van Duitsland, niet met Gesundheit Personal Netz."
            }
          ],
          "relocation": [
            {
              "q": "Mag ik de stad kiezen om te werken?",
              "a": "Ja, dat mag! Tijdens het interview kunt u kiezen uit welke steden u vacatures van ons wilt ontvangen."
            },
            {
              "q": "Wat gebeurt er als ik mijn nieuwe werkgever niet leuk vind?",
              "a": "Neem contact op met de GPN loopbaanadviseur als u problemen heeft met uw nieuwe werkgever. We zullen proberen de situatie te verduidelijken door middel van een gesprek."
            },
            {
              "q": "Moet ik voor andere diensten betalen?",
              "a": "Vliegtickets en hotelkosten worden betaald door de toekomstige werkgever tijdens de studiereis. We organiseren ook een persoonlijke gids die u rondleidt tijdens uw verblijf."
            }
          ]
        }
      },
      "common": {
        "readMore": "Lees Meer",
        "applyNow": "Solliciteer Nu"
      }
    }
  },
  fr: {
    translation: {
      "nav": {
        "home": "Accueil",
        "process": "Le Processus",
        "jobs": "Emplois",
        "employers": "Employeurs",
        "about": "À Propos",
        "faq": "FAQ",
        "contact": "Contact"
      },
      "home": {
        "hero": {
          "badge": "Candidatures ouvertes pour 2025",
          "slides": [
            { "title": "Faites avancer votre carrière médicale en Allemagne", "subtitle": "Rejoignez des hôpitaux de premier plan avec un soutien complet à la relocalisation." },
            { "title": "Salaire & Avantages Premium", "subtitle": "Gagnez entre 2 800 € et 4 560 € par mois avec une sécurité sociale complète." },
            { "title": "Soutien à l'intégration sans faille", "subtitle": "De la formation linguistique au traitement des visas, nous gérons chaque étape pour vous." }
          ]
        },
        "howItWorks": {
          "badge": "VOTRE VOYAGE",
          "title": "Chemin vers <1>l'Allemagne</1>",
          "subtitle": "Un processus en trois étapes conçu pour l'excellence médicale et une intégration sans faille.",
          "steps": [
            { "title": "Inscription & Profil", "subtitle": "La Fondation", "description": "Commencez votre voyage en créant un profil professionnel complet. Nous analysons vos qualifications selon les normes allemandes.", "details": ["Analyse de CV", "Évaluation des compétences", "Optimisation du profil"] },
            { "title": "Maîtrise de la langue", "subtitle": "Le Pont", "description": "Plongez dans notre programme d'allemand médical spécialisé. Du niveau A1 au B2, nous assurons que vous communiquez avec confiance.", "details": ["Cours intensifs", "Terminologie médicale", "Coaching culturel"] },
            { "title": "Placement & Relocalisation", "subtitle": "La Destination", "description": "Sécurisez votre poste dans un établissement médical allemand de premier plan. Nous gérons la logistique et les visas.", "details": ["Correspondance d'emploi", "Soutien visa", "Aide au déménagement"] }
          ],
          "cta": { "start": "Commencer votre candidature", "view": "Voir le processus complet" }
        },
        "opportunities": {
          "title": "Horizons de <1>Carrière</1>",
          "subtitle": "Découvrez des opportunités qui correspondent à votre ambition. Nous collaborons avec les institutions de santé les plus prestigieuses.",
          "viewAll": "Voir toutes les offres",
          "cards": [
            { "title": "Médecine", "subtitle": "Médecins & Spécialistes", "description": "Rejoignez des équipes médicales de renommée mondiale. Nous sommes spécialisés dans le placement de médecins dans les meilleurs hôpitaux.", "salaryLabel": "Salaire mensuel", "locations": "Berlin, Munich, Hambourg" },
            { "title": "Soins Infirmiers", "subtitle": "Infirmiers Diplômés & SI", "description": "Élevez votre carrière infirmière. Découvrez des systèmes de santé avancés et un équilibre travail-vie exceptionnel.", "salaryLabel": "Salaire mensuel", "locations": "National" },
            { "title": "Santé Alliée", "subtitle": "Thérapeutes & Techniciens", "description": "Rôles vitaux en réadaptation et diagnostic. Physiothérapeutes, radiographes et techniciens de laboratoire sont très demandés.", "salaryLabel": "Salaire mensuel", "locations": "Grandes villes" }
          ]
        },
        "about": {
          "badge": "Qui Sommes-nous",
          "title": "Combler le fossé dans <1>la Santé Mondiale</1>",
          "description": "Gesundheit Personal Netz est une agence de recrutement allemande de premier plan dédiée à la connexion de professionnels de santé internationaux talentueux avec des institutions médicales de premier plan en Allemagne.",
          "stats": {
            "placements": "Placements",
            "retention": "Taux de rétention",
            "partners": "Partenaires",
            "support": "Support"
          },
          "cards": {
            "professionals": { "title": "Pour les Professionnels", "subtitle": "Avancement de carrière" },
            "employers": { "title": "Pour les Employeurs", "subtitle": "Personnel de qualité" }
          },
          "benefits": [
            { "title": "100% Discret & Professionnel", "description": "Nous offrons une solution RH extrêmement abordable et de haute qualité." },
            { "title": "Ressources de Carrière", "description": "Nous vous aidons à trouver l'employeur où votre travail est valorisé." },
            { "title": "Meilleures Offres", "description": "Nous travaillons directement avec les cadres et le personnel RH." },
            { "title": "Employeurs Certifiés", "description": "Nous sélectionnons soigneusement les employeurs et coopérons uniquement avec des services de qualité." },
            { "title": "Soutien Linguistique", "description": "Formation complète en langue allemande pour une communication efficace." },
            { "title": "Notre Philosophie", "description": "Notre travail est réussi lorsque nos candidats et employeurs se sentent à l'aise avec nous." }
          ]
        },
        "testimonials": {
          "badge": "Reconnu par 500+ Professionnels",
          "title": "Histoires de <1>Succès</1>",
          "verified": "Placement Vérifié",
          "viewProfile": "Voir le profil",
          "cards": [
            { "role": "Spécialiste SI", "location": "D'Espagne", "quote": "Le niveau de professionnalisme chez Gesundheit PN est inégalé. Ils ont tracé un chemin de carrière pour moi dans l'un des meilleurs hôpitaux." },
            { "role": "Chirurgien Senior", "location": "D'Égypte", "quote": "Transférer ma pratique médicale en Allemagne semblait impossible jusqu'à ce que je rencontre cette équipe. Ils m'ont épargné des mois de paperasse." },
            { "role": "Responsable Gériatrie", "location": "Du Nigeria", "quote": "Je cherchais stabilité et croissance. Gesundheit PN a offert un processus transparent de Lagos à Stuttgart. Aujourd'hui, je dirige ma propre équipe." }
          ]
        }
      },
      "processPage": {
        "hero": {
          "badge": "VOTRE FEUILLE DE ROUTE",
          "title": "Le Chemin vers <1>l'Allemagne</1>",
          "subtitle": "Un voyage transparent et entièrement soutenu de votre pays d'origine à votre carrière de rêve dans le secteur de la santé allemand."
        },
        "phases": [
          {
            "title": "La Fondation",
            "subtitle": "Inscription & Évaluation",
            "steps": [
              {
                "title": "Inscrivez-vous avec nous",
                "description": "Soumettez votre CV en anglais et remplissez notre questionnaire professionnel. Nous commençons immédiatement à faire correspondre votre profil avec des postes appropriés.",
                "details": ["Traitement confidentiel", "Analyse de profil", "Correspondance immédiate"]
              },
              {
                "title": "Entretien GPN",
                "description": "Une réunion en ligne pour comprendre vos attentes, votre motivation et votre expérience professionnelle. Nous clarifions le processus et répondons à toutes vos questions.",
                "details": ["Établissement des attentes", "Aperçu du processus", "Discussion sur le soutien familial"]
              },
              {
                "title": "Vérification des références",
                "description": "Nous contactons deux de vos références (supérieurs ou tuteurs) pour vérifier votre expertise en tant que médecin spécialiste, dentiste ou infirmier.",
                "details": ["Vérification des compétences", "Historique professionnel", "Assurance qualité"]
              },
              {
                "title": "Entretien avec l'employeur & Voyage d'étude",
                "description": "Les candidats sélectionnés sont invités pour un voyage d'étude de 2-3 jours en Allemagne. Rencontrez votre futur employeur, visitez la clinique et explorez la ville.",
                "details": ["Vol & Hôtel couverts", "Rencontrez l'équipe", "Exploration de la ville"],
                "highlight": "POINT FORT"
              }
            ]
          },
          {
            "title": "Le Pont",
            "subtitle": "Maîtrise de la langue",
            "steps": [
              {
                "title": "Cours Intensif",
                "description": "17-20 semaines de formation intensive en ligne. Atteignez le niveau B1 depuis chez vous, puis complétez le B2 en Allemagne.",
                "details": ["Plateforme en ligne", "Horaire flexible", "Terminologie médicale"]
              },
              {
                "title": "Soutien Financier",
                "description": "Recevez une allocation mensuelle pendant votre cours. Nous investissons dans votre succès avant même que vous ne commenciez à travailler.",
                "details": ["800€+ pour les Médecins", "600€+ pour les Infirmiers", "Frais de cours sponsorisés"]
              }
            ]
          },
          {
            "title": "La Destination",
            "subtitle": "Emploi & Relocalisation",
            "steps": [
              {
                "title": "Visa & Reconnaissance",
                "description": "Soutien complet pour les citoyens non-UE. Nous gérons la reconnaissance de votre diplôme et titre de spécialiste.",
                "details": ["Reconnaissance du diplôme", "Traitement du visa", "Permis de travail"]
              },
              {
                "title": "Commencez Votre Carrière",
                "description": "Commencez votre nouvelle vie en Allemagne avec un contrat sécurisé, un soutien au logement et une communauté accueillante.",
                "details": ["Soutien à l'intégration", "Aide au logement", "Réseau communautaire"]
              }
            ]
          }
        ],
        "cta": {
          "title": "Prêt à commencer votre voyage?",
          "button": "Postulez Maintenant - Gratuit"
        }
      },
      "jobsPage": {
        "hero": {
          "badge": "OPPORTUNITÉS DE CARRIÈRE",
          "badgeHiring": "RECRUTEMENT ACTIF",
          "title": "Trouvez Votre Place dans <1>la Santé Allemande</1>",
          "subtitle": "De la chirurgie spécialisée aux soins à domicile compatissants, nous vous connectons avec des employeurs prestigieux du secteur de la santé publique allemand."
        },
        "categories": {
          "title": "Domaines Spécialisés",
          "subtitle": "Nous recrutons pour un large éventail de spécialités médicales. Trouvez le chemin qui correspond à votre expertise.",
          "items": [
            {
              "title": "Soins à Domicile",
              "description": "Fournissez des soins compatissants dans un cadre domiciliaire. Forte demande en raison des changements démographiques.",
              "tags": ["Forte Demande", "Flexible"]
            },
            {
              "title": "Chirurgie",
              "description": "Rejoignez des équipes chirurgicales d'élite dans les meilleures cliniques allemandes. Technologie avancée et croissance professionnelle.",
              "tags": ["Spécialiste", "Orienté Technologie"]
            },
            {
              "title": "Dialyse",
              "description": "Soins spécialisés dans un secteur avec stabilité à long terme et opportunités de croissance.",
              "tags": ["Stable", "Spécialisé"]
            },
            {
              "title": "Soins Intensifs",
              "description": "Excellence en soins critiques. Travaillez avec des équipements de pointe dans des installations modernes.",
              "tags": ["Soins Critiques", "Moderne"]
            },
            {
              "title": "Soins Hospitaliers",
              "description": "Soins complets aux patients dans les réseaux de médecins généralistes. Découvrez une variété de cas médicaux.",
              "tags": ["Divers", "Orienté Équipe"]
            },
            {
              "title": "Neurologie",
              "description": "Faites progresser votre carrière en neurologie. Besoin croissant de spécialistes dans ce domaine.",
              "tags": ["Domaine en Croissance", "Recherche"]
            }
          ],
          "viewDetails": "Voir les Détails"
        },
        "workModels": {
          "title": "Travaillez à Votre Manière",
          "subtitle": "Nous comprenons que chaque professionnel a des besoins différents. Que vous recherchiez une accélération de carrière ou un équilibre travail-vie, nous avons le bon modèle pour vous.",
          "fullTime": {
            "title": "Temps Plein",
            "description": "Croissance de carrière maximale, avantages complets et avancements rapides.",
            "imageTitle": "Accélérez Votre Carrière",
            "imageSubtitle": "Accès direct aux meilleurs employeurs allemands avec un soutien complet."
          },
          "partTime": {
            "title": "Temps Partiel",
            "description": "Horaires flexibles, équilibre travail-vie et pratique professionnelle continue.",
            "imageTitle": "Équilibrez Votre Vie",
            "imageSubtitle": "Accès aux meilleurs emplois à temps partiel dans la santé allemande."
          }
        },
        "cta": {
          "title": "Prêt à Franchir la Prochaine Étape?",
          "register": "Inscrivez-vous Maintenant",
          "contact": "Contactez-nous"
        }
      },
      "faqPage": {
        "hero": {
          "badge": "CENTRE DE SUPPORT",
          "title": "Questions Fréquemment <1>Posées</1>",
          "subtitle": "Trouvez des réponses aux questions courantes sur l'inscription, les cours de langue et le travail en Allemagne.",
          "searchPlaceholder": "Rechercher des réponses..."
        },
        "sections": {
          "registration": "Inscription",
          "language": "Cours de Langue",
          "relocation": "Relocalisation / Emploi"
        },
        "questions": {
          "registration": [
            {
              "q": "QUELLES SONT LES EXIGENCES POUR POSTULER À DES OFFRES D'EMPLOI MÉDICAL EN ALLEMAGNE ?",
              "a": {
                "intro": "Pour pouvoir postuler à des offres d'emploi médical en Allemagne, vous devez remplir les conditions suivantes :",
                "l1": "Être médecin spécialiste ou dentiste",
                "l2": "Avoir votre diplôme de médecine et votre titre de spécialiste reconnus par l'un des pays membres de l'UE",
                "l3": "Si votre diplôme ne vient pas de l'UE – Envoyez-nous un mail à <1>non.eu.medicine@gesundheit-pn.de</1>"
              }
            },
            {
              "q": "Quelles sont les exigences pour postuler à un emploi d'infirmier en Allemagne ?",
              "a": {
                "p1": "<0>Vous devez faire reconnaître vos qualifications en Allemagne :</0> Si vous avez obtenu vos qualifications infirmières en dehors de l'UE, vous devez les faire reconnaître dans l'UE. L'autorité compétente vérifiera si les qualifications professionnelles que vous avez acquises à l'étranger sont pleinement équivalentes à la qualification correspondante délivrée en Allemagne. Si ce n'est pas le cas, vous pouvez vous inscrire à un cours d'adaptation.",
                "p2": "<0>Vous devez parler suffisamment bien allemand :</0> Selon la ville allemande dans laquelle vous avez l'intention de travailler, vous devez prouver que vous avez un niveau de compétence en allemand B1 ou B2 selon le Cadre européen de référence.",
                "p3": "<0>Vous devez être en bonne santé :</0> Vous devez présenter un certificat délivré par un médecin allemand ou de l'UE attestant que vous êtes physiquement et mentalement apte à travailler dans les soins infirmiers.",
                "p4": "<0>Vous devez être digne de confiance :</0> Pour prouver que vous êtes digne de confiance, vous devez fournir un extrait de casier judiciaire. Selon votre situation, un extrait de casier judiciaire délivré en Allemagne ou dans votre pays d'origine sera nécessaire."
              }
            },
            {
              "q": "Comment recevoir des entretiens chez Gesundheit personal netz ?",
              "a": {
                "intro": "Vous commencerez à recevoir des entretiens de notre part en trois étapes faciles :",
                "l1": "Inscrivez-vous sur la plateforme Gesundheit-Pn.de via le site web.",
                "l2": "Après l'inscription, nous organiserons une réunion en ligne.",
                "l3": "Un conseiller de carrière GPNz vous appellera pour savoir ce qui est particulièrement important pour vous dans votre recherche d'emploi. Nous vous présenterons les postes actuellement ouverts dans votre spécialité, et nous vous informerons sur le processus de sélection, les services et le soutien que GPNz offre à vous et à votre famille."
              }
            },
            {
              "q": "Mes données sont-elles en sécurité chez Gesundheit Personal Netz ?",
              "a": "Notre objectif est de faire passer nos candidats en premier, ce qui ne serait pas possible si vos données n'étaient pas sécurisées et votre vie privée respectée. Ainsi, nous nous engageons à traiter vos données avec le plus grand soin et conformément aux lois appropriées comme le RGPD. Par exemple, votre profil personnel n'est visible que par vous et votre conseiller de carrière. De même, nous ne transmettrons votre candidature à des tiers qu'avec votre approbation préalable."
            }
          ],
          "language": [
            {
              "q": "Dois-je payer pour le cours ?",
              "a": "Cela dépend de l'arrangement que nous aurons avec vous après notre entretien avec vous ; Le cours de langue peut être parrainé par l'employeur ou par le gouvernement allemand ou par des particuliers."
            },
            {
              "q": "Est-il possible d'apprendre l'allemand en quatre mois ?",
              "a": "Oui, si vous mettez beaucoup d'efforts dans nos vidéos empilées sur internet ainsi que dans les cours intensifs en ligne, vous aurez un niveau suffisant pour pouvoir commencer votre emploi et communiquer avec vos collègues et patients."
            },
            {
              "q": "Quelle est la durée du cours de langue ?",
              "a": {
                "p1": "Le cours intensif dure 16-20 semaines, selon votre niveau d'engagement. Vous pouvez rejoindre notre cours intensif en ligne. Il vous fournit les connaissances et le vocabulaire nécessaires pour communiquer avec vos futurs collègues et patients.",
                "p2": "Vous pouvez également suivre notre cours intensif en ligne jusqu'aux niveaux A2 (10 semaines - 12 semaines) et continuer avec B1 – B2 en Allemagne."
              }
            },
            {
              "q": "Ai-je un contrat garantissant un emploi lorsque je commence le cours de langue ?",
              "a": "Chaque infirmière commençant le cours sera déjà qualifiée pour un placement professionnel. Nous ne pouvons pas sauter le processus bureaucratique, les vérifications et le cours de langue essentiel. Pendant la formation linguistique, vous avez un entretien avec votre futur employeur en langue allemande. Si un emploi vous est proposé et que vous acceptez, vous obtiendrez un contrat garantissant l'emploi à condition que vous terminiez le cours de langue. Votre contrat est toujours avec le futur employeur, plus tard avec le système de santé public allemand, pas avec Gesundheit Personal Netz."
            }
          ],
          "relocation": [
            {
              "q": "Puis-je choisir la ville où travailler ?",
              "a": "Oui, vous le pouvez ! Pendant l'entretien, vous pouvez choisir les villes dont vous préférez recevoir des offres d'emploi de notre part."
            },
            {
              "q": "Que se passe-t-il si je n'aime pas mon nouvel employeur ?",
              "a": "Contactez le conseiller de carrière GPN si vous avez des problèmes avec votre nouvel employeur. Nous essaierons de clarifier la situation par une conversation."
            },
            {
              "q": "Dois-je payer pour d'autres services ?",
              "a": "Les billets d'avion et les frais d'hôtel seront payés par le futur employeur pendant le voyage d'étude. Nous organiserons également un guide personnel qui vous fera visiter pendant votre séjour."
            }
          ]
        }
      },
      "common": {
        "readMore": "Lire Plus",
        "applyNow": "Postuler Maintenant"
      }
    }
  },
  it: {
    translation: {
      "nav": {
        "home": "Home",
        "process": "Il Processo",
        "jobs": "Lavori",
        "employers": "Datori di Lavoro",
        "about": "Chi Siamo",
        "faq": "FAQ",
        "contact": "Contatti"
      },
      "home": {
        "hero": {
          "badge": "Candidature aperte per il 2025",
          "slides": [
            { "title": "Avanza la tua carriera medica in Germania", "subtitle": "Unisciti a ospedali e strutture sanitarie di alto livello con supporto completo per il trasferimento." },
            { "title": "Stipendio e Benefici Premium", "subtitle": "Guadagna tra €2.800 – €4.560 mensili con sicurezza sociale completa." },
            { "title": "Supporto all'integrazione senza problemi", "subtitle": "Dalla formazione linguistica all'elaborazione del visto, gestiamo ogni passo per te." }
          ]
        },
        "howItWorks": {
          "badge": "IL TUO VIAGGIO",
          "title": "Percorso verso la <1>Germania</1>",
          "subtitle": "Un processo in tre fasi curato per l'eccellenza medica e un'integrazione senza problemi.",
          "steps": [
            { "title": "Registrazione & Profilo", "subtitle": "Le Fondamenta", "description": "Inizia il tuo viaggio creando un profilo professionale completo. Analizziamo le tue qualifiche secondo gli standard tedeschi.", "details": ["Analisi CV", "Valutazione competenze", "Ottimizzazione profilo"] },
            { "title": "Padronanza della lingua", "subtitle": "Il Ponte", "description": "Immergiti nel nostro programma specializzato di tedesco medico. Dal livello A1 al B2, assicuriamo che tu comunichi con sicurezza.", "details": ["Corsi intensivi", "Terminologia medica", "Coaching culturale"] },
            { "title": "Collocamento & Trasferimento", "subtitle": "La Destinazione", "description": "Assicurati la tua posizione in una struttura medica tedesca di alto livello. Gestiamo logistica, visto e integrazione.", "details": ["Abbinamento lavoro", "Supporto visto", "Assistenza trasferimento"] }
          ],
          "cta": { "start": "Inizia la tua candidatura", "view": "Vedi processo completo" }
        },
        "opportunities": {
          "title": "Orizzonti di <1>Carriera</1>",
          "subtitle": "Scopri opportunità che corrispondono alla tua ambizione. Collaboriamo con le istituzioni sanitarie più prestigiose della Germania.",
          "viewAll": "Vedi tutte le posizioni",
          "cards": [
            { "title": "Medicina", "subtitle": "Medici & Specialisti", "description": "Unisciti a team medici di fama mondiale. Siamo specializzati nel collocamento di medici in ospedali tedeschi di alto livello.", "salaryLabel": "Stipendio mensile", "locations": "Berlino, Monaco, Amburgo" },
            { "title": "Infermieristica", "subtitle": "Infermieri Registrati & TI", "description": "Eleva la tua carriera infermieristica. Sperimenta sistemi sanitari avanzati e un eccezionale equilibrio vita-lavoro.", "salaryLabel": "Stipendio mensile", "locations": "Nazionale" },
            { "title": "Professioni Sanitarie", "subtitle": "Terapisti & Tecnici", "description": "Ruoli vitali nella riabilitazione e diagnostica. Fisioterapisti, radiografi e tecnici di laboratorio sono molto richiesti.", "salaryLabel": "Stipendio mensile", "locations": "Grandi città" }
          ]
        },
        "about": {
          "badge": "Chi Siamo",
          "title": "Colmare il divario nella <1>Sanità Globale</1>",
          "description": "Gesundheit Personal Netz è una delle principali agenzie di reclutamento tedesche dedicate a collegare talentuosi professionisti sanitari internazionali con istituzioni mediche di alto livello in Germania.",
          "stats": {
            "placements": "Collocamenti",
            "retention": "Tasso di ritenzione",
            "partners": "Partner",
            "support": "Supporto"
          },
          "cards": {
            "professionals": { "title": "Per Professionisti", "subtitle": "Avanzamento di carriera" },
            "employers": { "title": "Per Datori di Lavoro", "subtitle": "Personale di qualità" }
          },
          "benefits": [
            { "title": "100% Discreto & Professionale", "description": "Offriamo una soluzione HR estremamente conveniente e di alta qualità." },
            { "title": "Risorse di Carriera", "description": "Ti aiutiamo a trovare il datore di lavoro dove il tuo lavoro è apprezzato." },
            { "title": "Migliori Offerte", "description": "Lavoriamo direttamente con dirigenti e personale HR." },
            { "title": "Datori di Lavoro Certificati", "description": "Selezioniamo attentamente i datori di lavoro e collaboriamo solo con servizi di qualità." },
            { "title": "Supporto Linguistico", "description": "Formazione completa in lingua tedesca per una comunicazione efficace." },
            { "title": "La Nostra Filosofia", "description": "Il nostro lavoro ha successo quando i nostri candidati e datori di lavoro si sentono a loro agio con noi." }
          ]
        },
        "testimonials": {
          "badge": "Scelto da 500+ Professionisti",
          "title": "Storie di <1>Successo</1>",
          "verified": "Collocamento Verificato",
          "viewProfile": "Vedi Profilo",
          "cards": [
            { "role": "Specialista TI", "location": "Dalla Spagna", "quote": "Il livello di professionalità di Gesundheit PN è impareggiabile. Non mi hanno solo trovato un lavoro; hanno creato un percorso di carriera per me." },
            { "role": "Chirurgo Senior", "location": "Dall'Egitto", "quote": "Trasferire la mia pratica medica in Germania sembrava impossibile finché non ho incontrato questo team. Hanno risparmiato mesi di burocrazia." },
            { "role": "Responsabile Geriatria", "location": "Dalla Nigeria", "quote": "Cercavo stabilità e crescita. Gesundheit PN ha offerto un processo trasparente da Lagos a Stoccarda. Oggi guido il mio team." }
          ]
        }
      },
      "processPage": {
        "hero": {
          "badge": "LA TUA ROADMAP",
          "title": "Il Percorso verso la <1>Germania</1>",
          "subtitle": "Un viaggio trasparente e completamente supportato dal tuo paese d'origine alla carriera dei tuoi sogni nel settore sanitario tedesco."
        },
        "phases": [
          {
            "title": "Le Fondamenta",
            "subtitle": "Registrazione & Valutazione",
            "steps": [
              {
                "title": "Registrati con noi",
                "description": "Invia il tuo CV in inglese e completa il nostro questionario professionale. Iniziamo immediatamente ad abbinare il tuo profilo con posizioni adatte.",
                "details": ["Gestione confidenziale", "Analisi del profilo", "Abbinamento immediato"]
              },
              {
                "title": "Colloquio GPN",
                "description": "Un incontro online per comprendere le tue aspettative, motivazione ed esperienza professionale. Chiariamo il processo e rispondiamo a tutte le tue domande.",
                "details": ["Definizione aspettative", "Panoramica processo", "Discussione supporto familiare"]
              },
              {
                "title": "Verifica Referenze",
                "description": "Contattiamo due delle tue referenze (superiori o tutor) per verificare la tua competenza come medico specialista, dentista o infermiere.",
                "details": ["Verifica competenze", "Storia professionale", "Garanzia qualità"]
              },
              {
                "title": "Colloquio con Datore di Lavoro & Tour di Studio",
                "description": "I candidati selezionati sono invitati per un tour di studio di 2-3 giorni in Germania. Incontra il tuo futuro datore di lavoro, visita la clinica ed esplora la città.",
                "details": ["Volo & Hotel coperti", "Incontra il team", "Esplorazione città"],
                "highlight": "IN EVIDENZA"
              }
            ]
          },
          {
            "title": "Il Ponte",
            "subtitle": "Padronanza Linguistica",
            "steps": [
              {
                "title": "Corso Intensivo",
                "description": "17-20 settimane di formazione intensiva online. Raggiungi il livello B1 da casa, poi completa il B2 in Germania.",
                "details": ["Piattaforma online", "Orario flessibile", "Terminologia medica"]
              },
              {
                "title": "Supporto Finanziario",
                "description": "Ricevi un'indennità mensile durante il tuo corso. Investiamo nel tuo successo prima ancora che inizi a lavorare.",
                "details": ["800€+ per Medici", "600€+ per Infermieri", "Tasse del corso sponsorizzate"]
              }
            ]
          },
          {
            "title": "La Destinazione",
            "subtitle": "Impiego & Trasferimento",
            "steps": [
              {
                "title": "Visto & Riconoscimento",
                "description": "Supporto completo per cittadini non-UE. Gestiamo il riconoscimento della tua laurea e titolo di specialista.",
                "details": ["Riconoscimento laurea", "Elaborazione visto", "Permesso di lavoro"]
              },
              {
                "title": "Inizia la Tua Carriera",
                "description": "Inizia la tua nuova vita in Germania con un contratto sicuro, supporto alloggio e una comunità accogliente.",
                "details": ["Supporto integrazione", "Assistenza alloggio", "Rete comunitaria"]
              }
            ]
          }
        ],
        "cta": {
          "title": "Pronto a iniziare il tuo viaggio?",
          "button": "Candidati Ora - Gratis"
        }
      },
      "jobsPage": {
        "hero": {
          "badge": "OPPORTUNITÀ DI CARRIERA",
          "badgeHiring": "ASSUNZIONI ATTIVE",
          "title": "Trova il Tuo Posto nella <1>Sanità Tedesca</1>",
          "subtitle": "Dalla chirurgia specializzata all'assistenza domiciliare compassionevole, ti colleghiamo con datori di lavoro prestigiosi nel settore sanitario pubblico tedesco."
        },
        "categories": {
          "title": "Campi Specializzati",
          "subtitle": "Assumiamo per un'ampia gamma di specialità mediche. Trova il percorso che corrisponde alla tua competenza.",
          "items": [
            {
              "title": "Assistenza Domiciliare",
              "description": "Fornisci cure compassionevoli in un ambiente domestico. Alta domanda a causa dei cambiamenti demografici.",
              "tags": ["Alta Domanda", "Flessibile"]
            },
            {
              "title": "Chirurgia",
              "description": "Unisciti a team chirurgici d'élite nelle migliori cliniche tedesche. Tecnologia avanzata e crescita professionale.",
              "tags": ["Specialista", "Orientato alla Tecnologia"]
            },
            {
              "title": "Dialisi",
              "description": "Cure specializzate in un settore con stabilità a lungo termine e opportunità di crescita.",
              "tags": ["Stabile", "Specializzato"]
            },
            {
              "title": "Terapia Intensiva",
              "description": "Eccellenza nelle cure critiche. Lavora con attrezzature all'avanguardia in strutture moderne.",
              "tags": ["Cure Critiche", "Moderno"]
            },
            {
              "title": "Assistenza Ospedaliera",
              "description": "Assistenza completa ai pazienti nelle reti di medici generici. Sperimenta una varietà di casi medici.",
              "tags": ["Diversificato", "Orientato al Team"]
            },
            {
              "title": "Neurologia",
              "description": "Fai avanzare la tua carriera in neurologia. Crescente necessità di specialisti in questo campo.",
              "tags": ["Campo in Crescita", "Ricerca"]
            }
          ],
          "viewDetails": "Vedi Dettagli"
        },
        "workModels": {
          "title": "Lavora a Modo Tuo",
          "subtitle": "Comprendiamo che ogni professionista ha esigenze diverse. Che tu stia cercando accelerazione di carriera o equilibrio vita-lavoro, abbiamo il modello giusto per te.",
          "fullTime": {
            "title": "Tempo Pieno",
            "description": "Massima crescita di carriera, benefici completi e avanzamenti rapidi.",
            "imageTitle": "Accelera la Tua Carriera",
            "imageSubtitle": "Accesso diretto ai migliori datori di lavoro tedeschi con supporto completo."
          },
          "partTime": {
            "title": "Tempo Parziale",
            "description": "Orari flessibili, equilibrio vita-lavoro e pratica professionale continua.",
            "imageTitle": "Bilancia la Tua Vita",
            "imageSubtitle": "Accesso ai migliori lavori part-time nella sanità tedesca."
          }
        },
        "cta": {
          "title": "Pronto per il Prossimo Passo?",
          "register": "Registrati Ora",
          "contact": "Contattaci"
        }
      },
      "faqPage": {
        "hero": {
          "badge": "CENTRO DI SUPPORTO",
          "title": "Domande <1>Frequenti</1>",
          "subtitle": "Trova risposte alle domande comuni su registrazione, corsi di lingua e lavoro in Germania.",
          "searchPlaceholder": "Cerca risposte..."
        },
        "sections": {
          "registration": "Registrazione",
          "language": "Corso di Lingua",
          "relocation": "Trasferimento / Lavoro"
        },
        "questions": {
          "registration": [
            {
              "q": "QUALI SONO I REQUISITI PER CANDIDARSI A OFFERTE DI LAVORO MEDICO IN GERMANIA?",
              "a": {
                "intro": "Per potersi candidare a offerte di lavoro medico in Germania è necessario soddisfare i seguenti requisiti:",
                "l1": "Essere un medico specialista o dentista",
                "l2": "Avere la laurea in medicina e il titolo di specialista riconosciuti da uno dei paesi membri dell'UE",
                "l3": "Se la tua laurea non proviene dall'UE – Inviaci una mail a <1>non.eu.medicine@gesundheit-pn.de</1>"
              }
            },
            {
              "q": "Quali sono i requisiti per candidarsi a un lavoro infermieristico in Germania?",
              "a": {
                "p1": "<0>Devi far riconoscere le tue qualifiche in Germania:</0> Se hai ottenuto le tue qualifiche infermieristiche fuori dall'UE, devi farle riconoscere nell'UE. L'autorità competente verificherà se le qualifiche professionali acquisite all'estero sono pienamente equivalenti alla corrispondente qualifica rilasciata in Germania. Se questo non è il caso, puoi iscriverti a un corso di adattamento.",
                "p2": "<0>Devi parlare tedesco abbastanza bene:</0> A seconda della città tedesca in cui intendi lavorare, devi dimostrare di avere un livello di competenza tedesca B1 o B2 secondo il Quadro Comune Europeo di Riferimento.",
                "p3": "<0>Devi essere in buona salute:</0> Devi presentare un certificato rilasciato da un medico tedesco o dell'UE che attesti che sei fisicamente e mentalmente idoneo e in grado di lavorare nell'assistenza infermieristica.",
                "p4": "<0>Devi essere affidabile:</0> Per dimostrare di essere affidabile, devi fornire un certificato penale. A seconda della tua situazione, sarà necessario un certificato penale rilasciato in Germania o nel tuo paese d'origine."
              }
            },
            {
              "q": "Come ricevo colloqui presso Gesundheit personal netz?",
              "a": {
                "intro": "Inizierai a ricevere colloqui da noi in tre semplici passaggi:",
                "l1": "Registrati sulla piattaforma Gesundheit-Pn.de tramite il sito web.",
                "l2": "Dopo la registrazione, organizzeremo un incontro online.",
                "l3": "Un consulente di carriera GPNz ti chiamerà per scoprire cosa è particolarmente importante per te nella tua ricerca di lavoro. Ti presenteremo le posizioni attualmente aperte nella tua specialità e ti informeremo sul processo di selezione, i servizi e il supporto che GPNz offre a te e alla tua famiglia."
              }
            },
            {
              "q": "I miei dati sono al sicuro presso Gesundheit Personal Netz?",
              "a": "Il nostro obiettivo è mettere i nostri candidati al primo posto, il che non sarebbe possibile se i tuoi dati non fossero al sicuro e la tua privacy rispettata. Pertanto, ci impegniamo a gestire i tuoi dati con la massima cura e in conformità con le leggi appropriate come il GDPR. Ad esempio, il tuo profilo personale è visibile solo a te e al tuo consulente di carriera. Inoltre, trasmetteremo la tua candidatura a terzi solo con la tua approvazione preventiva."
            }
          ],
          "language": [
            {
              "q": "Devo pagare per il corso?",
              "a": "Dipende dall'accordo che avremo con te dopo il nostro colloquio con te; Il corso di lingua può essere sponsorizzato dal datore di lavoro o dal governo della Germania o da individui."
            },
            {
              "q": "È possibile imparare il tedesco in quattro mesi?",
              "a": "Sì, se metti molto impegno nei nostri video su internet così come nelle lezioni intensive online, avrai un livello abbastanza buono per poter iniziare il tuo impiego e comunicare con colleghi e pazienti."
            },
            {
              "q": "Qual è la durata del corso di lingua?",
              "a": {
                "p1": "Il corso intensivo dura 16-20 settimane, a seconda del tuo livello di impegno. Puoi unirti al nostro corso intensivo online. Ti fornisce le conoscenze e il vocabolario necessari per comunicare con i tuoi futuri colleghi e pazienti.",
                "p2": "Puoi anche frequentare il nostro corso intensivo online fino ai livelli A2 (10 settimane - 12 settimane) e continuare con B1 – B2 in Germania."
              }
            },
            {
              "q": "Ho un contratto che garantisce l'impiego quando inizio il corso di lingua?",
              "a": "Ogni infermiere che inizia il corso sarà già qualificato per un collocamento lavorativo. Non possiamo saltare il processo burocratico, le verifiche e il corso di lingua essenziale. Durante la formazione linguistica, hai un colloquio con il tuo futuro datore di lavoro in lingua tedesca. Se ti viene offerto un impiego e accetti, otterrai un contratto che garantisce l'impiego a condizione che tu completi il corso di lingua. Il tuo contratto è sempre con il futuro datore di lavoro, in seguito con il sistema sanitario pubblico della Germania, non con Gesundheit Personal Netz."
            }
          ],
          "relocation": [
            {
              "q": "Posso scegliere la città in cui lavorare?",
              "a": "Sì, puoi! Durante il colloquio puoi scegliere da quali città preferisci ricevere offerte di lavoro da noi."
            },
            {
              "q": "Cosa succede se non mi piace il mio nuovo datore di lavoro?",
              "a": "Contatta il consulente di carriera GPN se hai problemi con il tuo nuovo datore di lavoro. Cercheremo di chiarire la situazione attraverso una conversazione."
            },
            {
              "q": "Devo pagare per altri servizi?",
              "a": "I biglietti aerei e i costi dell'hotel saranno pagati dal futuro datore di lavoro durante il viaggio di studio. Organizzeremo anche una guida personale che ti mostrerà in giro durante il tuo soggiorno."
            }
          ]
        }
      },
      "common": {
        "readMore": "Leggi di più",
        "applyNow": "Candidati Ora"
      }
    }
  },
  es: {
    translation: {
      "nav": {
        "home": "Inicio",
        "process": "El Proceso",
        "jobs": "Empleos",
        "employers": "Empleadores",
        "about": "Nosotros",
        "faq": "FAQ",
        "contact": "Contacto"
      },
      "home": {
        "hero": {
          "badge": "Aceptando solicitudes para 2025",
          "slides": [
            { "title": "Avanza tu carrera médica en Alemania", "subtitle": "Únete a hospitales y centros de salud de primer nivel con soporte completo de reubicación." },
            { "title": "Salario y Beneficios Premium", "subtitle": "Gana entre €2.800 – €4.560 mensuales con seguridad social completa." },
            { "title": "Soporte de integración sin problemas", "subtitle": "Desde la formación lingüística hasta el procesamiento de visas, manejamos cada paso por ti." }
          ]
        },
        "howItWorks": {
          "badge": "TU VIAJE",
          "title": "Camino a <1>Alemania</1>",
          "subtitle": "Un proceso de tres pasos diseñado para la excelencia médica y una integración sin problemas.",
          "steps": [
            { "title": "Registro y Perfil", "subtitle": "La Fundación", "description": "Comienza tu viaje creando un perfil profesional completo. Analizamos tus calificaciones según los estándares alemanes.", "details": ["Análisis de CV", "Evaluación de habilidades", "Optimización de perfil"] },
            { "title": "Dominio del idioma", "subtitle": "El Puente", "description": "Sumérgete en nuestro programa especializado de alemán médico. Desde A1 hasta B2, aseguramos que te comuniques con confianza.", "details": ["Cursos intensivos", "Terminología médica", "Coaching cultural"] },
            { "title": "Colocación y Reubicación", "subtitle": "El Destino", "description": "Asegura tu posición en una instalación médica alemana de primer nivel. Manejamos la logística, visa e integración.", "details": ["Coincidencia de trabajo", "Soporte de visa", "Asistencia de reubicación"] }
          ],
          "cta": { "start": "Inicia tu solicitud", "view": "Ver proceso completo" }
        },
        "opportunities": {
          "title": "Horizontes de <1>Carrera</1>",
          "subtitle": "Descubre oportunidades que coincidan con tu ambición. Nos asociamos con las instituciones de salud más prestigiosas de Alemania.",
          "viewAll": "Ver todas las vacantes",
          "cards": [
            { "title": "Medicina", "subtitle": "Médicos y Especialistas", "description": "Únete a equipos médicos de renombre mundial. Nos especializamos en colocar médicos en los mejores hospitales alemanes.", "salaryLabel": "Salario mensual", "locations": "Berlín, Múnich, Hamburgo" },
            { "title": "Enfermería", "subtitle": "Enfermeros Registrados y UCI", "description": "Eleva tu carrera de enfermería. Experimenta sistemas de salud avanzados y un equilibrio vida-trabajo excepcional.", "salaryLabel": "Salario mensual", "locations": "Nacional" },
            { "title": "Salud Aliada", "subtitle": "Terapeutas y Técnicos", "description": "Roles vitales en rehabilitación y diagnóstico. Fisioterapeutas, radiógrafos y técnicos de laboratorio tienen gran demanda.", "salaryLabel": "Salario mensual", "locations": "Grandes ciudades" }
          ]
        },
        "about": {
          "badge": "Quiénes Somos",
          "title": "Cerrando la brecha en <1>Salud Global</1>",
          "description": "Gesundheit Personal Netz es una agencia de reclutamiento alemana líder dedicada a conectar talentosos profesionales de la salud internacionales con instituciones médicas de primer nivel en Alemania.",
          "stats": {
            "placements": "Colocaciones",
            "retention": "Tasa de retención",
            "partners": "Socios",
            "support": "Soporte"
          },
          "cards": {
            "professionals": { "title": "Para Profesionales", "subtitle": "Avance profesional" },
            "employers": { "title": "Para Empleadores", "subtitle": "Personal de calidad" }
          },
          "benefits": [
            { "title": "100% Discreto y Profesional", "description": "Ofrecemos una solución de RRHH extremadamente asequible y de alta calidad." },
            { "title": "Recursos de Carrera", "description": "Te ayudamos a encontrar el empleador donde tu trabajo sea valorado." },
            { "title": "Mejores Ofertas", "description": "Trabajamos directamente con ejecutivos y personal de RRHH." },
            { "title": "Empleadores Certificados", "description": "Seleccionamos cuidadosamente a los empleadores y solo cooperamos con servicios de calidad." },
            { "title": "Soporte Lingüístico", "description": "Formación completa en idioma alemán para una comunicación efectiva." },
            { "title": "Nuestra Filosofía", "description": "Nuestro trabajo es exitoso cuando nuestros candidatos y empleadores se sienten cómodos con nosotros." }
          ]
        },
        "testimonials": {
          "badge": "Confiado por 500+ Profesionales",
          "title": "Historias de <1>Éxito</1>",
          "verified": "Colocación Verificada",
          "viewProfile": "Ver Perfil",
          "cards": [
            { "role": "Especialista UCI", "location": "De España", "quote": "El nivel de profesionalismo en Gesundheit PN es inigualable. No solo me encontraron un trabajo; crearon un camino profesional para mí." },
            { "role": "Cirujano Senior", "location": "De Egipto", "quote": "Trasladar mi práctica médica a Alemania parecía imposible hasta que conocí a este equipo. Me ahorraron meses de papeleo." },
            { "role": "Líder de Geriatría", "location": "De Nigeria", "quote": "Buscaba estabilidad y crecimiento. Gesundheit PN ofreció un proceso transparente de Lagos a Stuttgart. Hoy dirijo mi propio equipo." }
          ]
        }
      },
      "processPage": {
        "hero": {
          "badge": "TU HOJA DE RUTA",
          "title": "El Camino hacia <1>Alemania</1>",
          "subtitle": "Un viaje transparente y totalmente apoyado desde tu país de origen hasta la carrera de tus sueños en el sector sanitario alemán."
        },
        "phases": [
          {
            "title": "La Fundación",
            "subtitle": "Registro & Evaluación",
            "steps": [
              {
                "title": "Regístrate con nosotros",
                "description": "Envía tu CV en inglés y completa nuestro cuestionario profesional. Comenzamos inmediatamente a emparejar tu perfil con posiciones adecuadas.",
                "details": ["Manejo confidencial", "Análisis de perfil", "Emparejamiento inmediato"]
              },
              {
                "title": "Entrevista GPN",
                "description": "Una reunión en línea para entender tus expectativas, motivación y experiencia profesional. Aclaramos el proceso y respondemos todas tus preguntas.",
                "details": ["Establecimiento de expectativas", "Visión general del proceso", "Discusión de apoyo familiar"]
              },
              {
                "title": "Verificación de Referencias",
                "description": "Contactamos a dos de tus referencias (superiores o tutores) para verificar tu experiencia como médico especialista, dentista o enfermero.",
                "details": ["Verificación de habilidades", "Historia profesional", "Aseguramiento de calidad"]
              },
              {
                "title": "Entrevista con Empleador & Tour de Estudio",
                "description": "Los candidatos seleccionados son invitados a un tour de estudio de 2-3 días en Alemania. Conoce a tu futuro empleador, visita la clínica y explora la ciudad.",
                "details": ["Vuelo & Hotel cubiertos", "Conoce al equipo", "Exploración de la ciudad"],
                "highlight": "DESTACADO"
              }
            ]
          },
          {
            "title": "El Puente",
            "subtitle": "Dominio del Idioma",
            "steps": [
              {
                "title": "Curso Intensivo",
                "description": "17-20 semanas de entrenamiento intensivo en línea. Alcanza el nivel B1 desde casa, luego completa el B2 en Alemania.",
                "details": ["Plataforma en línea", "Horario flexible", "Terminología médica"]
              },
              {
                "title": "Apoyo Financiero",
                "description": "Recibe una asignación mensual durante tu curso. Invertimos en tu éxito antes de que comiences a trabajar.",
                "details": ["800€+ para Médicos", "600€+ para Enfermeros", "Tarifas del curso patrocinadas"]
              }
            ]
          },
          {
            "title": "El Destino",
            "subtitle": "Empleo & Reubicación",
            "steps": [
              {
                "title": "Visa & Reconocimiento",
                "description": "Apoyo completo para ciudadanos no-UE. Manejamos el reconocimiento de tu título y título de especialista.",
                "details": ["Reconocimiento de título", "Procesamiento de visa", "Permiso de trabajo"]
              },
              {
                "title": "Comienza Tu Carrera",
                "description": "Comienza tu nueva vida en Alemania con un contrato seguro, apoyo de alojamiento y una comunidad acogedora.",
                "details": ["Apoyo de integración", "Asistencia de vivienda", "Red comunitaria"]
              }
            ]
          }
        ],
        "cta": {
          "title": "¿Listo para comenzar tu viaje?",
          "button": "Aplica Ahora - Gratis"
        }
      },
      "jobsPage": {
        "hero": {
          "badge": "OPORTUNIDADES DE CARRERA",
          "badgeHiring": "CONTRATACIÓN ACTIVA",
          "title": "Encuentra Tu Lugar en la <1>Salud Alemana</1>",
          "subtitle": "Desde cirugía especializada hasta atención domiciliaria compasiva, te conectamos con empleadores prestigiosos en el sector de salud pública alemán."
        },
        "categories": {
          "title": "Campos Especializados",
          "subtitle": "Reclutamos para una amplia gama de especialidades médicas. Encuentra el camino que coincida con tu experiencia.",
          "items": [
            {
              "title": "Enfermería Domiciliaria",
              "description": "Proporciona atención compasiva en un entorno doméstico. Alta demanda debido a cambios demográficos.",
              "tags": ["Alta Demanda", "Flexible"]
            },
            {
              "title": "Cirugía",
              "description": "Únete a equipos quirúrgicos de élite en las mejores clínicas alemanas. Tecnología avanzada y crecimiento profesional.",
              "tags": ["Especialista", "Enfocado en Tecnología"]
            },
            {
              "title": "Diálisis",
              "description": "Atención especializada en un sector con estabilidad a largo plazo y oportunidades de crecimiento.",
              "tags": ["Estable", "Especializado"]
            },
            {
              "title": "Cuidados Intensivos",
              "description": "Excelencia en cuidados críticos. Trabaja con equipos de vanguardia en instalaciones modernas.",
              "tags": ["Cuidados Críticos", "Moderno"]
            },
            {
              "title": "Atención Hospitalaria",
              "description": "Atención integral al paciente en redes de médicos generales. Experimenta una variedad de casos médicos.",
              "tags": ["Diverso", "Orientado al Equipo"]
            },
            {
              "title": "Neurología",
              "description": "Avanza tu carrera en neurología. Creciente necesidad de especialistas en este campo.",
              "tags": ["Campo en Crecimiento", "Investigación"]
            }
          ],
          "viewDetails": "Ver Detalles"
        },
        "workModels": {
          "title": "Trabaja a Tu Manera",
          "subtitle": "Entendemos que cada profesional tiene necesidades diferentes. Ya sea que busques aceleración de carrera o equilibrio vida-trabajo, tenemos el modelo adecuado para ti.",
          "fullTime": {
            "title": "Tiempo Completo",
            "description": "Máximo crecimiento de carrera, beneficios completos y avances rápidos.",
            "imageTitle": "Acelera Tu Carrera",
            "imageSubtitle": "Acceso directo a los mejores empleadores alemanes con apoyo integral."
          },
          "partTime": {
            "title": "Tiempo Parcial",
            "description": "Horarios flexibles, equilibrio vida-trabajo y práctica profesional continua.",
            "imageTitle": "Equilibra Tu Vida",
            "imageSubtitle": "Acceso a los mejores trabajos de medio tiempo en la salud alemana."
          }
        },
        "cta": {
          "title": "¿Listo para Dar el Siguiente Paso?",
          "register": "Regístrate Ahora",
          "contact": "Contáctanos"
        }
      },
      "faqPage": {
        "hero": {
          "badge": "CENTRO DE SOPORTE",
          "title": "Preguntas <1>Frecuentes</1>",
          "subtitle": "Encuentra respuestas a preguntas comunes sobre registro, cursos de idiomas y trabajo en Alemania.",
          "searchPlaceholder": "Buscar respuestas..."
        },
        "sections": {
          "registration": "Registro",
          "language": "Curso de Idiomas",
          "relocation": "Reubicación / Trabajo"
        },
        "questions": {
          "registration": [
            {
              "q": "CUÁLES SON LOS REQUISITOS PARA SOLICITAR OFERTAS DE TRABAJO MÉDICO EN ALEMANIA?",
              "a": {
                "intro": "Para poder solicitar ofertas de trabajo médico en Alemania, debe cumplir con los siguientes requisitos:",
                "l1": "Ser médico especialista o dentista",
                "l2": "Tener su título de médico y título de especialista reconocidos por uno de los países miembros de la UE",
                "l3": "Si su título no es de la UE – Envíenos un correo a <1>non.eu.medicine@gesundheit-pn.de</1>"
              }
            },
            {
              "q": "Cuáles son los requisitos para solicitar un trabajo de enfermería en Alemania?",
              "a": {
                "p1": "<0>Debe tener sus calificaciones reconocidas en Alemania:</0> Si obtuvo sus calificaciones de enfermería fuera de la UE, debe tenerlas reconocidas en la UE. La autoridad competente verificará si las calificaciones profesionales que ha adquirido en el extranjero son totalmente equivalentes a la calificación correspondiente emitida en Alemania. Si este no es el caso, puede inscribirse en un curso de adaptación.",
                "p2": "<0>Debe hablar alemán lo suficientemente bien:</0> Dependiendo de la ciudad alemana en la que pretenda trabajar, debe demostrar que tiene un nivel de competencia en alemán B1 o B2 según el Marco Común Europeo de Referencia.",
                "p3": "<0>Debe tener buena salud:</0> Debe presentar un certificado emitido por un médico alemán o de la UE que indique que está física y mentalmente apto y capaz de trabajar en enfermería.",
                "p4": "<0>Debe ser confiable:</0> Para demostrar que es confiable, debe proporcionar un certificado de antecedentes penales. Dependiendo de su situación, será necesario un certificado de antecedentes penales emitido en Alemania o en su país de origen."
              }
            },
            {
              "q": "Cómo recibo entrevistas en Gesundheit personal netz?",
              "a": {
                "intro": "Comenzará a recibir entrevistas de nosotros en tres sencillos pasos:",
                "l1": "Regístrese en la plataforma Gesundheit-Pn.de a través del sitio web.",
                "l2": "Después de registrarse, organizaremos una reunión en línea.",
                "l3": "Un consejero de carrera de GPNz lo llamará para averiguar qué es particularmente importante para usted en su búsqueda de empleo. Le presentaremos las posiciones actualmente abiertas en su especialidad y le informaremos sobre el proceso de selección, los servicios y el apoyo que GPNz ofrece a usted y a su familia."
              }
            },
            {
              "q": "¿Están seguros mis datos en Gesundheit Personal Netz?",
              "a": "Nuestro objetivo es poner a nuestros candidatos primero, lo cual no sería posible si sus datos no estuvieran seguros y su privacidad respetada. Por lo tanto, nos comprometemos a manejar sus datos con el mayor cuidado y de acuerdo con las leyes apropiadas como el RGPD. Por ejemplo, su perfil personal solo es visible para usted y su consejero de carrera. Además, solo pasaremos su solicitud a terceros con su aprobación previa."
            }
          ],
          "language": [
            {
              "q": "¿Tengo que pagar por el curso?",
              "a": "Eso depende del acuerdo que tengamos con usted después de nuestra entrevista con usted; El curso de idiomas puede ser patrocinado por el empleador o por el gobierno de Alemania o por individuos."
            },
            {
              "q": "¿Es posible aprender alemán en cuatro meses?",
              "a": "Sí, si pone mucho esfuerzo en nuestros videos apilados en internet, así como en las clases intensivas en línea, tendrá un nivel lo suficientemente bueno para poder comenzar su empleo y comunicarse con colegas y pacientes."
            },
            {
              "q": "¿Cuál es la duración del curso de idiomas?",
              "a": {
                "p1": "El curso intensivo dura 16-20 semanas, dependiendo de su nivel de compromiso. Puede unirse a nuestro curso intensivo en línea. Le proporciona el conocimiento y el vocabulario necesarios para comunicarse con sus futuros colegas y pacientes.",
                "p2": "También puede asistir a nuestro curso intensivo en línea hasta los niveles A2 (10 semanas - 12 semanas) y continuar con B1 – B2 en Alemania."
              }
            },
            {
              "q": "¿Tengo un contrato que garantice el empleo cuando comience el curso de idiomas?",
              "a": "Cada enfermero que comienza el curso ya habrá calificado para una colocación laboral. No podemos saltar el proceso burocrático, las verificaciones y el curso de idiomas esencial. Durante la formación lingüística, tiene una entrevista con su futuro empleador en idioma alemán. Si se le ofrece empleo y acepta, obtendrá un contrato que garantiza el empleo con la condición de que complete el curso de idiomas. Su contrato es siempre con el futuro empleador, más tarde con el sistema de salud pública de Alemania, no con Gesundheit Personal Netz."
            }
          ],
          "relocation": [
            {
              "q": "¿Puedo elegir la ciudad para trabajar?",
              "a": "¡Sí, puede! Durante la entrevista puede elegir de qué ciudades prefiere recibir ofertas de trabajo de nosotros."
            },
            {
              "q": "¿Qué pasa si no me gusta mi nuevo empleador?",
              "a": "Póngase en contacto con el consejero de carrera de GPN si tiene problemas con su nuevo empleador. Intentaremos aclarar la situación a través de una conversación."
            },
            {
              "q": "¿Tengo que pagar por otros servicios?",
              "a": "Los boletos de avión y los costos de hotel serán pagados por el futuro empleador durante el viaje de estudio. También organizaremos una guía personal que le mostrará los alrededores durante su estancia."
            }
          ]
        }
      },
      "common": {
        "readMore": "Leer Más",
        "applyNow": "Aplica Ahora"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: true,
    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    },
    detection: {
      order: ['querystring', 'cookie', 'localStorage', 'navigator', 'htmlTag', 'path', 'subdomain'],
      caches: ['localStorage', 'cookie'],
    }
  });

export default i18n;
