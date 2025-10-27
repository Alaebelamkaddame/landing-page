import { useState } from "react";
import { Link } from "react-router-dom";
import CoverImage from "../assets/image.png";
import {
  FileUp,
  Brain,
  LockKeyhole,
  Sheet,
  Check,
  Eye,
  FileText,
  Lightbulb,
  Zap,
  ShieldCheck,
  Settings,
  Upload,
  Scan,
  Download,
  Info,
  Calculator,
  CheckCircle,
  Code,
  Database,
  FileSpreadsheet,
  Layers,
  Table,
  ChevronUp,
  type LucideIcon,
} from "lucide-react";

// Type definitions
interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface PricingPack {
  name: string;
  price: string;
  Duree: string;
  for: string;
  features: string[];
  isPopular: boolean;
}

interface WhyChooseItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

interface QAItem {
  question: string;
  answer: string;
}

function YoComptaAI() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Features data
  const features: Feature[] = [
    {
      icon: FileUp,
      title: "Extraction fiable",
      description:
        "Vue d'ensemble complète de votre activité avec métriques en temps réel.",
    },
    {
      icon: Brain,
      title: "TVA intelligente",
      description:
        "Gestion complète de vos clients et historique des locations.",
    },
    {
      icon: Sheet,
      title: "Prêt pour Excel",
      description:
        "Administration des équipes avec rôles et permissions personnalisés.",
    },
    {
      icon: LockKeyhole,
      title: "Sécurité",
      description:
        "Catalogue complet avec statuts, maintenance et disponibilités.",
    },
  ];

  // Pricing packs data
  const pricingPacks: PricingPack[] = [
    {
      name: "Free",
      price: "0",
      Duree: "",
      for: "Pour tester",
      features: [
        "5 extractions de factures",
        "Tous les champs extraits",
        "Nom de Moteur TVA intelligent",
        "Export Excel/Sheets/CSV",
        "Accès à l'interface web",
        "Support par email",
      ],
      isPopular: false,
    },
    {
      name: "Pro",
      price: "499",
      Duree: "Dhs/mois",
      for: "Pour PME & cabinets",
      features: [
        "Jusqu'à 500 factures/mois",
        "Extractions illimitées",
        "Exports illimités",
        "API REST incluse",
        "Traitement par lots",
        "Support email prioritaire",
        "Historique 12 mois",
        "Multi-utilisateurs (5 comptes)",
      ],
      isPopular: true,
    },
    {
      name: "Business",
      price: "Sur devis",
      Duree: "",
      for: "Pour grandes entreprises",
      features: [
        "Volumes illimités",
        "API prioritaire",
        "SSO & authentification avancée",
        "Hébergement dédié (Maroc/UE)",
        "SLA garanti 99,9%",
        "Support téléphone & WhatsApp",
        "Formation équipe incluse",
        "Intégrations sur mesure",
        "Gestionnaire de compte dédié",
      ],
      isPopular: false,
    },
  ];

  // Why choose us data
  const whyChooseItems: WhyChooseItem[] = [
    {
      icon: Zap,
      title: "Gain de Temps Massif",
      desc: "Éliminez la saisie manuelle et consacrez vos heures précieuses à ce qui compte vraiment. Votre tableau TVA se remplit instantanément.",
    },
    {
      icon: ShieldCheck,
      title: "Précision Inégalée",
      desc: "Réduisez les erreurs humaines grâce à l'IA qui extrait les données de vos factures PDF avec une fiabilité optimale.",
    },
    {
      icon: FileText,
      title: "Conformité Simplifiée",
      desc: "Assurez une tenue de registre impeccable et facilite les contrôles fiscaux grâce à des données structurées et complètes.",
    },
    {
      icon: Eye,
      title: "Visibilité Claire",
      desc: "Obtenez un aperçu instantané de votre TVA déductible sans effort, pour une meilleure prise de décision.",
    },
    {
      icon: Lightbulb,
      title: "Technologie Intelligente",
      desc: "Profitez de la puissance de l'intelligence artificielle pour transformer la gestion de vos factures et TVA.",
    },
    {
      icon: Settings,
      title: "Intégration Facile",
      desc: "Notre solution est conçue pour s'adapter à vos processus existants sans friction, pour un démarrage rapide.",
    },
  ];

  // FAQ data
  const QA: QAItem[] = [
    {
      question: "Qu'est-ce que YoCompta AI ?",
      answer:
        "YoCompta AI est une solution d'automatisation intelligente qui utilise l'intelligence artificielle pour extraire et gérer les données de vos factures PDF, facilitant ainsi la gestion de la déduction de la TVA.",
    },
    {
      question: "Et si un montant n'est pas lisible sur la facture ?",
      answer: "Notre moteur TVA intelligent recalcule automatiquement les montants manquants. Si on détecte le Taux TVA et au moins un des montants (HT, TVA ou TTC), on peut reconstituer les autres grâce aux formules fiscales. Par exemple : si on a HT et le taux à 20%, on calcule TVA = HT × 0,20 et TTC = HT × 1,20."
    },
    {
      question: "Quels formats de fichiers sont acceptés ?",
      answer: "YoCompta AI accepte les fichiers PDF, qu'ils soient scannés (images) ou natifs (texte sélectionnable). Notre OCR avancé traite les deux formats avec la même précision."
    },
    {
      question: "Quelle est la précision de l'extraction ?",
      answer: "Notre système est optimisé pour les factures marocaines avec leurs formats spécifiques (IF, ICE, mentions légales). La précision dépasse 95% sur les factures bien formatées. Pour les documents plus complexes, une validation manuelle rapide est proposée avant export."
    },
    {
      question: "Comment fonctionne l'essai gratuit ?",
      answer: "L'essai gratuit vous offre 5 extractions complètes sans carte bancaire. Vous pouvez tester toutes les fonctionnalités : import PDF, extraction des champs, moteur TVA intelligent, et export vers Excel/Sheets. Idéal pour évaluer la solution sur vos propres factures."
    },
    {
      question: "Quelles intégrations sont disponibles ?",
      answer: "YoCompta AI s'intègre directement avec Excel et Google Sheets pour le tableau de déduction TVA. Nous proposons aussi des exports CSV et une API REST. Les connecteurs Sage et Odoo sont en cours de développement (disponibles prochainement)."
    },
    {
      question: "Comment mes données sont-elles sécurisées ?",
      answer: "Nous appliquons un chiffrement de bout en bout (en transit et au repos), des contrôles d'accès stricts, et des logs d'audit complets. Vos factures peuvent être hébergées au Maroc ou dans l'UE selon votre offre. Suppression des données à la demande garantie."
    },
    {
      question: "Puis-je traiter plusieurs factures en même temps ?",
      answer: "Oui, l'import par lots est supporté. Vous pouvez glisser-déposer plusieurs fichiers PDF simultanément. Le système les traite en parallèle et génère un export groupé pour votre tableau de déduction TVA."
    },
  ];

  return (
    <div className="bg-zinc-50 text-black font-sans antialiased overflow-hidden">
      <main className="container mx-auto px-4 md:px-6 pt-24 md:pt-32">
        {/* Hero Section */}
        <section className="text-center mx-auto max-w-6xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tighter text-black mb-4 md:mb-6">
            YoCompta AI – L'automatisation intelligente pour une gestion TVA précise de vos factures PDF.
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-zinc-600 mx-auto mb-6 md:mb-8 max-w-3xl">
            Gérez vos clients, vos véhicules, vos réservations et vos équipes depuis une seule plateforme
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 md:gap-4 mb-8 md:mb-12">
            <Link to="/contact" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto px-6 py-3 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 transition-colors text-sm md:text-base">
                Commencer l'essai gratuit
              </button>
            </Link>
            <button className="w-full sm:w-auto px-6 py-3 bg-white text-orange-500 border-2 border-orange-500 font-bold rounded-lg hover:bg-orange-600 hover:text-white transition-colors text-sm md:text-base">
              Réserver une démo
            </button>
          </div>
          <div className="flex items-center justify-center">
            <img
              src={CoverImage}
              alt="Tableau de bord de YoCompta AI"
              className="rounded-2xl shadow-xl w-full max-w-4xl object-cover border border-zinc-200"
            />
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black">
              Fonctionnalités du YoCompta AI
            </h2>
            <p className="text-base md:text-lg text-zinc-600 mt-2 max-w-2xl mx-auto">
              YoCompta AI – La solution complète pour une gestion intelligente et automatisée de votre déduction TVA.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex items-start gap-3 md:gap-4 p-4 md:p-6 bg-white rounded-xl border border-zinc-200 hover:shadow-md transition-shadow"
              >
                <feature.icon
                  className="w-6 h-6 md:w-8 md:h-8 text-orange-500 flex-shrink-0 mt-1"
                  strokeWidth={1.5}
                />
                <div>
                  <h3 className="font-bold text-base md:text-lg text-black">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-600 text-xs md:text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-16 md:py-24 bg-white rounded-2xl border border-zinc-200">
          <div className="text-center mb-8 md:mb-12 px-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black">
              Choisissez le pack qui correspond à vos besoins
            </h2>
            <p className="text-base md:text-lg text-zinc-600 mt-2 max-w-2xl mx-auto">
              YoCompta AI – Deux solutions complètes : lecture intelligente et déduction TVA automatisée pour vos factures.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-7xl mx-auto px-4 md:px-6">
            {pricingPacks.map((pack) => (
              <div
                key={pack.name}
                className={`rounded-2xl p-6 md:p-8 flex flex-col transition-all duration-500 ease-in-out ${
                  pack.isPopular
                    ? "border-2 border-orange-500 bg-orange-50 transform scale-105"
                    : "border border-zinc-200 bg-zinc-50 hover:border-2 hover:border-orange-500"
                }`}
              >
                <div className="flex-grow">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl md:text-2xl font-bold text-black">
                      {pack.name}
                    </h3>
                  </div>
                  <p className="text-sm text-zinc-600 mb-4 md:mb-6">{pack.for}</p>
                  <p className="text-3xl md:text-4xl font-extrabold text-black mb-2">
                    {pack.price}{" "}
                    <span className="text-lg md:text-xl text-gray-400 font-normal">
                      {pack.Duree}
                    </span>
                  </p>
                  <button className={`px-4 md:px-6 py-2 md:py-3 mb-4 border-2 border-orange-500 font-bold rounded-lg ease-in-out duration-300 ${
                    pack.isPopular
                      ? "bg-orange-500 text-white hover:bg-orange-600"
                      : "bg-white text-orange-500 hover:bg-orange-600 hover:text-white"
                  } transition-colors w-full text-sm md:text-base`}>
                    Démarrer {pack.name}
                  </button>
                  <ul className="space-y-2 md:space-y-3">
                    {pack.features.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 md:gap-3">
                        <Check className="h-4 w-4 md:h-5 md:w-5 text-green-500 flex-shrink-0" />
                        <span className="text-zinc-700 text-xs md:text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-16 md:py-24">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black">
              Pourquoi choisir YoCompta AI ?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto px-4">
            {whyChooseItems.map((item) => (
              <div key={item.title} className="text-center p-4">
                <div className="inline-block p-3 md:p-4 bg-orange-100 rounded-full mb-3 md:mb-4">
                  <item.icon
                    className="h-6 w-6 md:h-8 md:w-8 text-orange-500"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-black mb-2">
                  {item.title}
                </h3>
                <p className="text-zinc-600 text-sm md:text-base">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-8 md:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                Comment ça marche ?
              </h2>
              <p className="text-base md:text-lg text-gray-600 mt-2 md:mt-3">
                Trois étapes simples pour automatiser votre comptabilité
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
              <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="mb-4 md:mb-6">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-orange-100 rounded-2xl flex items-center justify-center">
                    <Upload className="w-5 h-5 md:w-6 md:h-6 text-orange-600" />
                  </div>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  1. Importer
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  Glissez vos factures PDF (scannées ou numériques) dans l'interface. Traitement par lots supporté.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="mb-4 md:mb-6">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-orange-100 rounded-2xl flex items-center justify-center">
                    <Scan className="w-5 h-5 md:w-6 md:h-6 text-orange-600" />
                  </div>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  2. Extraire & valider
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  YoCompta AI extrait automatiquement tous les champs : N° facture, dates, fournisseur, IF (7 chiffres), ICE (15 chiffres), montants HT/TVA/TTC.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 hover:shadow-lg transition-shadow">
                <div className="mb-4 md:mb-6">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-orange-100 rounded-2xl flex items-center justify-center">
                    <Download className="w-5 h-5 md:w-6 md:h-6 text-orange-600" />
                  </div>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3">
                  3. Exporter
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                  Un clic pour remplir votre tableau de déduction TVA (Excel/Sheets), ou intégrer via API à votre système comptable.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Notes Section */}
        <section className="py-12 md:py-16 bg-gradient-to-br from-orange-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-amber-600 rounded-xl flex items-center justify-center">
                <Info className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                Notes techniques importantes
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3 md:mb-4">
                  Formats de numéros
                </h3>
                <div className="space-y-1 md:space-y-2 text-gray-700 text-sm md:text-base">
                  <p>
                    <span className="font-semibold">IF</span> : exactement 7 chiffres (repérés en header/footer)
                  </p>
                  <p>
                    <span className="font-semibold">ICE</span> : exactement 15 chiffres (grands titres prioritaires)
                  </p>
                  <p>
                    <span className="font-semibold">N° facture</span> : accepte Facture N°, NF, mixtes lettres/chiffres
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3 md:mb-4">
                  Dates & Paiement
                </h3>
                <div className="space-y-1 md:space-y-2 text-gray-700 text-sm md:text-base">
                  <p>
                    Dates normalisées en <span className="font-semibold">dd/mm/yyyy</span>
                  </p>
                  <p>
                    Priorité aux documents <span className="font-semibold">2025 et plus</span>
                  </p>
                  <p>Mode : cash, virement, chèque, carte (ou NA)</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3 md:mb-4">
                  Détection fournisseur
                </h3>
                <div className="space-y-1 md:space-y-2 text-gray-700 text-sm md:text-base">
                  <p>
                    Ignore le <span className="font-semibold">bénéficiaire</span> si présent
                  </p>
                  <p>
                    Privilégie le <span className="font-semibold">fournisseur</span> (SARL, SA, etc.)
                  </p>
                  <p>Extraction du nom complet avec forme juridique</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100">
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3 md:mb-4">
                  Contrôle qualité
                </h3>
                <div className="space-y-1 md:space-y-2 text-gray-700 text-sm md:text-base">
                  <p>Validation de cohérence HT + TVA = TTC</p>
                  <p>Gestion intelligente des arrondis</p>
                  <p>Signalement des anomalies pour vérification</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TVA Engine Section */}
        <section className="py-12 md:py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <div className="text-center mb-6 md:mb-8">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-600 rounded-xl flex items-center justify-center">
                  <Calculator className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Moteur TVA intelligent
                </h2>
              </div>
              <p className="text-gray-600 text-sm md:text-base">
                Logique intégrée de recalcul automatique quand un montant est illisible ou manquant
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-amber-600 via-amber-400 to-orange-400 p-4 md:p-6">
                <h3 className="text-white font-bold text-lg md:text-xl">
                  Algorithme de reconstitution des montants
                </h3>
                <p className="text-white text-xs md:text-sm mt-1 opacity-90">
                  Basé sur le Taux TVA détecté (t), exemple : 20% → t = 0,20
                </p>
              </div>

              <div className="p-4 md:p-6 space-y-3 md:space-y-4">
                <div className="border-l-4 border-blue-500 bg-blue-50 rounded-r-2xl p-3 md:p-5">
                  <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
                    <div className="w-5 h-5 md:w-6 md:h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs md:text-sm font-bold">1</span>
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm md:text-base">
                      Si on connaît Taux TVA (t) et HT
                    </h4>
                  </div>
                  <div className="ml-6 md:ml-9 space-y-1 text-xs md:text-sm text-gray-700">
                    <p className="font-mono">TVA = HT × t</p>
                    <p className="font-mono">TTC = HT × (1 + t)</p>
                    <p className="mt-2 md:mt-3 text-gray-600">
                      Exemple : HT = 10,000 MAD, t = 0,20 → TVA = 2,000 MAD, TTC = 12,000 MAD
                    </p>
                  </div>
                </div>

                <div className="border-l-4 border-purple-500 bg-purple-50 rounded-r-2xl p-3 md:p-5">
                  <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
                    <div className="w-5 h-5 md:w-6 md:h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs md:text-sm font-bold">2</span>
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm md:text-base">
                      Si on connaît Taux TVA (t) et TTC
                    </h4>
                  </div>
                  <div className="ml-6 md:ml-9 space-y-1 text-xs md:text-sm text-gray-700">
                    <p className="font-mono">HT = TTC ÷ (1 + t)</p>
                    <p className="font-mono">TVA = TTC - HT</p>
                    <p className="mt-2 md:mt-3 text-gray-600">
                      Exemple : TTC = 12,000 MAD, t = 0,20 → HT = 10,000 MAD, TVA = 2,000 MAD
                    </p>
                  </div>
                </div>

                <div className="border-l-4 border-orange-500 bg-orange-50 rounded-r-2xl p-3 md:p-5">
                  <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
                    <div className="w-5 h-5 md:w-6 md:h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs md:text-sm font-bold">3</span>
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm md:text-base">
                      Si on connaît Taux TVA (t) et TVA
                    </h4>
                  </div>
                  <div className="ml-6 md:ml-9 space-y-1 text-xs md:text-sm text-gray-700">
                    <p className="font-mono">HT = TVA ÷ t</p>
                    <p className="font-mono">TTC = HT + TVA</p>
                    <p className="mt-2 md:mt-3 text-gray-600">
                      Exemple : TVA = 2,000 MAD, t = 0,20 → HT = 10,000 MAD, TTC = 12,000 MAD
                    </p>
                  </div>
                </div>

                <div className="border-l-4 border-green-500 bg-green-50 rounded-r-2xl p-3 md:p-5">
                  <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
                    <div className="w-5 h-5 md:w-6 md:h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-3 h-3 md:w-4 md:h-4 text-white" />
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm md:text-base">
                      Vérification de cohérence
                    </h4>
                  </div>
                  <div className="ml-6 md:ml-9 text-xs md:text-sm text-gray-700">
                    <p>
                      Après chaque calcul, YoCompta AI vérifie que <span className="font-semibold">HT + TVA = TTC</span> (en tenant compte des arrondis commerciaux). En cas d'incohérence, le système signale la facture pour validation manuelle.
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-3 md:p-4 mt-4 md:mt-6">
                  <p className="text-xs md:text-sm text-gray-700">
                    <span className="font-semibold">Note</span> : Le moteur s'active uniquement si le <span className="font-semibold">Taux TVA</span> est clairement identifiable sur la facture (10%, 14%, 20%, etc.). Si aucun taux n'est détecté, tous les montants présents sont extraits tels quels sans recalcul.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video Demo Section */}
        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 md:px-6">
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 md:mb-3">
                Voyez YoCompta AI en action
              </h2>
              <p className="text-base md:text-lg text-gray-600">
                De l'import PDF à l'export Excel en quelques secondes
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-slate-900 rounded-3xl overflow-hidden shadow-2xl mb-4 md:mb-6">
              <div className="relative aspect-video flex items-center justify-center">
                <video
                  className="w-full h-full object-cover rounded-3xl"
                  controls
                  muted
                  playsInline
                >
                  <source src="/path-to-your-video.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 md:p-4">
                  <div className="flex items-center gap-2 md:gap-3 text-white text-xs md:text-sm">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="font-medium">
                      Démo - Extraction automatique
                    </span>
                    <span className="ml-auto">1:24</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              <div className="bg-white border border-gray-200 rounded-2xl p-4 md:p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-2xl md:text-3xl font-bold text-orange-600 mb-1 md:mb-2">
                  2 sec
                </div>
                <p className="text-xs md:text-sm text-gray-600">Import PDF</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-4 md:p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-2xl md:text-3xl font-bold text-orange-600 mb-1 md:mb-2">
                  8 sec
                </div>
                <p className="text-xs md:text-sm text-gray-600">Extraction</p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-4 md:p-6 text-center hover:shadow-lg transition-shadow">
                <div className="text-2xl md:text-3xl font-bold text-orange-600 mb-1 md:mb-2">
                  1 sec
                </div>
                <p className="text-xs md:text-sm text-gray-600">Export Excel</p>
              </div>
            </div>
          </div>
        </section>

        {/* Integrations Section */}
        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 md:mb-3">
                Intégrations & exports
              </h2>
              <p className="text-base md:text-lg text-gray-600">
                Connectez YoCompta AI à vos outils existants pour un flux de travail optimal
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
              <div className="bg-white border border-gray-200 rounded-2xl p-4 md:p-6 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3 md:mb-4">
                  <FileSpreadsheet className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1 md:mb-2">
                  Microsoft Excel
                </h3>
                <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4">
                  Export direct vers vos tableaux de déduction TVA
                </p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-xs md:text-sm font-medium text-green-600">
                    Disponible
                  </span>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-4 md:p-6 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3 md:mb-4">
                  <Table className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1 md:mb-2">
                  Google Sheets
                </h3>
                <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4">
                  Synchronisation automatique en temps réel
                </p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-xs md:text-sm font-medium text-green-600">
                    Disponible
                  </span>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-4 md:p-6 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3 md:mb-4">
                  <FileText className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1 md:mb-2">
                  Export CSV
                </h3>
                <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4">
                  Format universel pour tous vos outils
                </p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-xs md:text-sm font-medium text-green-600">
                    Disponible
                  </span>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-4 md:p-6 hover:shadow-lg transition-shadow">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3 md:mb-4">
                  <Code className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1 md:mb-2">
                  API REST
                </h3>
                <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4">
                  Intégration personnalisée dans vos systèmes
                </p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-xs md:text-sm font-medium text-green-600">
                    Disponible
                  </span>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-4 md:p-6 hover:shadow-lg transition-shadow relative">
                <span className="absolute top-3 right-3 md:top-4 md:right-4 bg-orange-100 text-orange-600 text-xs font-semibold px-2 py-1 rounded-full">
                  Bientôt
                </span>
                <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-3 md:mb-4">
                  <Database className="w-5 h-5 md:w-6 md:h-6 text-orange-600" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1 md:mb-2">
                  Sage
                </h3>
                <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4">
                  Connecteur natif pour Sage comptabilité
                </p>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-4 md:p-6 hover:shadow-lg transition-shadow relative">
                <span className="absolute top-3 right-3 md:top-4 md:right-4 bg-orange-100 text-orange-600 text-xs font-semibold px-2 py-1 rounded-full">
                  Bientôt
                </span>
                <div className="w-10 h-10 md:w-12 md:h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-3 md:mb-4">
                  <Layers className="w-5 h-5 md:w-6 md:h-6 text-orange-600" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1 md:mb-2">
                  Odoo
                </h3>
                <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4">
                  Intégration ERP Odoo complète
                </p>
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4 md:p-6 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4">
              <div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-1 md:mb-2">
                  Besoin d'une intégration personnalisée ?
                </h3>
                <p className="text-xs md:text-sm text-gray-600">
                  Notre API REST permet de connecter YoCompta AI à n'importe quel système. Documentation complète et support technique inclus.
                </p>
              </div>
              <button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-4 md:px-6 py-2 md:py-3 rounded-xl transition-colors whitespace-nowrap text-sm md:text-base w-full md:w-auto">
                Voir la documentation API
              </button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 md:mb-3">
              Questions fréquentes
            </h2>
            <p className="text-base md:text-lg text-gray-600">
              Tout ce que vous devez savoir sur YoCompta AI
            </p>
          </div>
          <div className="max-w-3xl mx-auto px-4">
            {QA.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 mb-3 md:mb-4"
                >
                  <button
                    className="flex justify-between items-center p-4 md:p-6 cursor-pointer w-full text-left hover:bg-gray-50 transition-colors"
                    onClick={() => toggleOpen(index)}
                  >
                    <h3 className="text-base md:text-lg font-semibold text-gray-900 pr-4">
                      {item.question}
                    </h3>
                    <ChevronUp
                      className={`w-4 h-4 md:w-5 md:h-5 text-gray-500 transition-transform duration-300 flex-shrink-0 ${
                        isOpen ? "" : "rotate-180"
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 md:px-6 pb-4 md:pb-6 pt-0">
                      <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex justify-center mt-6 md:mt-8">
            <button className="px-6 py-3 bg-white text-orange-500 border-2 border-orange-500 font-bold rounded-lg hover:bg-orange-600 hover:text-white transition-colors text-sm md:text-base">
              Contacter notre équipe
            </button>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-3 md:mb-4">
              Passez de la saisie manuelle à l'automatisation en 1 jour
            </h2>
            <p className="text-base md:text-lg text-zinc-600 leading-relaxed">
              Ajoutez vos factures dans YoCompta AI, l'IA extrait toutes les données automatiquement et remplit votre tableau de déduction TVA instantanément.
            </p>
          </div>
          <div>
            <img
              src="https://yodigital.ma/assets/light-mode-AVbn8GJp.jpg"
              alt="Automatisation YoCompta AI"
              className="rounded-xl shadow-lg border w-full"
            />
          </div>
        </section>
      </main>
    </div>
  );
}

export default YoComptaAI;