import React, { useState } from 'react';
import { ChevronRight, RefreshCw, Award, Shield, Anchor, Zap, Users, Compass, Book, Heart, Sword, BarChart3 } from 'lucide-react';

const App = () => {
  const [step, setStep] = useState('welcome');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({
    ruben: 0, simeon: 0, levi: 0, juda: 0, 
    issachar: 0, zabulon: 0, dan: 0, naphtali: 0,
    gad: 0, asher: 0, joseph: 0, benjamin: 0
  });

  const questions = [
    {
      text: "Dans un groupe, quel rôle occupez-vous naturellement ?",
      options: [
        { text: "Le leader qui prend les décisions finales.", tribe: "juda" },
        { text: "L'analyste qui observe et conseille.", tribe: "issachar" },
        { text: "Le protecteur qui veille sur la sécurité.", tribe: "benjamin" },
        { text: "Le médiateur qui apaise les tensions.", tribe: "levi" }
      ]
    },
    {
      text: "Quelle est votre plus grande force ?",
      options: [
        { text: "Une résilience à toute épreuve malgré les trahisons.", tribe: "joseph" },
        { text: "Une loyauté indéfectible envers mes proches.", tribe: "benjamin" },
        { text: "Une capacité à générer de l'abondance et du confort.", tribe: "asher" },
        { text: "Une éloquence naturelle et un esprit libre.", tribe: "naphtali" }
      ]
    },
    {
      text: "Comment réagissez-vous face à une injustice flagrante ?",
      options: [
        { text: "Ma colère est immédiate et explosive.", tribe: "simeon" },
        { text: "Je cherche à rendre justice de manière tactique et rusée.", tribe: "dan" },
        { text: "Je protège les victimes sans hésiter à me battre.", tribe: "gad" },
        { text: "Je m'en remets à une autorité supérieure ou spirituelle.", tribe: "levi" }
      ]
    },
    {
      text: "Quel environnement vous correspond le mieux ?",
      options: [
        { text: "Les ports animés et les voyages lointains.", tribe: "zabulon" },
        { text: "Les terres fertiles et les jardins paisibles.", tribe: "asher" },
        { text: "Les centres de commandement ou les capitales.", tribe: "juda" },
        { text: "Les zones frontalières ou les grands espaces sauvages.", tribe: "gad" }
      ]
    },
    {
      text: "Quel est votre rapport au travail ?",
      options: [
        { text: "Je suis un travailleur acharné et patient, comme un laboureur.", tribe: "issachar" },
        { text: "Je suis un entrepreneur mobile et opportuniste.", tribe: "zabulon" },
        { text: "Je préfère organiser et gérer les ressources des autres.", tribe: "joseph" },
        { text: "Je me consacre au service des autres ou à une cause.", tribe: "levi" }
      ]
    },
    {
      text: "Face à un grand changement émotionnel, vous êtes plutôt :",
      options: [
        { text: "Impétueux et changeant comme l'eau.", tribe: "ruben" },
        { text: "Stable et ancré dans mes valeurs.", tribe: "juda" },
        { text: "Vif et adaptable comme une gazelle.", tribe: "naphtali" },
        { text: "Tendu et prêt à bondir.", tribe: "benjamin" }
      ]
    },
    {
      text: "Quelle image vous définit le mieux ?",
      options: [
        { text: "Un lion majestueux et dominant.", tribe: "juda" },
        { text: "Une biche élancée et gracieuse.", tribe: "naphtali" },
        { text: "Un serpent rusé et vigilant.", tribe: "dan" },
        { text: "Un loup tenace et combatif.", tribe: "benjamin" }
      ]
    },
    {
      text: "Quelle erreur avez-vous tendance à commettre ?",
      options: [
        { text: "Prendre des décisions impulsives que je regrette.", tribe: "ruben" },
        { text: "Être trop passif par confort personnel.", tribe: "issachar" },
        { text: "M'isoler du groupe pour suivre ma propre voie.", tribe: "dan" },
        { text: "Accorder trop d'importance à la richesse matérielle.", tribe: "asher" }
      ]
    },
    {
      text: "Qu'est-ce qui est le plus important pour vous ?",
      options: [
        { text: "Le respect des traditions et du sacré.", tribe: "levi" },
        { text: "La réussite de mes projets et de ma famille.", tribe: "joseph" },
        { text: "L'honneur et la réputation de mon nom.", tribe: "juda" },
        { text: "La liberté de mouvement et d'esprit.", tribe: "naphtali" }
      ]
    },
    {
      text: "Comment abordez-vous la stratégie ?",
      options: [
        { text: "Par la force brute et l'assaut frontal.", tribe: "gad" },
        { text: "Par l'analyse des signes et des temps.", tribe: "issachar" },
        { text: "Par la ruse et l'effet de surprise.", tribe: "dan" },
        { text: "Par la négociation et les alliances commerciales.", tribe: "zabulon" }
      ]
    },
    {
      text: "En période de crise nationale, vous seriez :",
      options: [
        { text: "En première ligne pour défendre les frontières.", tribe: "gad" },
        { text: "Au conseil pour guider les chefs.", tribe: "issachar" },
        { text: "En train de sécuriser l'approvisionnement en nourriture.", tribe: "asher" },
        { text: "Celui qui appelle le peuple à la repentance.", tribe: "levi" }
      ]
    },
    {
      text: "Quel est votre rapport au passé ?",
      options: [
        { text: "Je porte le poids de mes erreurs mais cherche à me racheter.", tribe: "ruben" },
        { text: "Le passé m'a forgé mais je regarde toujours vers l'avenir.", tribe: "joseph" },
        { text: "Je suis le gardien de l'histoire et des généalogies.", tribe: "levi" },
        { text: "Je m'adapte au présent sans trop de nostalgie.", tribe: "zabulon" }
      ]
    },
    {
      text: "Si vous deviez choisir un métier symbolique :",
      options: [
        { text: "Juge ou Arbitre.", tribe: "dan" },
        { text: "Navigateur ou Commerçant.", tribe: "zabulon" },
        { text: "Berger ou Éleveur.", tribe: "ruben" },
        { text: "Orfèvre ou Artisan de luxe.", tribe: "asher" }
      ]
    },
    {
      text: "Quelle est votre vision de la famille ?",
      options: [
        { text: "Une dynastie à construire et à protéger.", tribe: "juda" },
        { text: "Un clan soudé où l'on se protège mutuellement par la force.", tribe: "simeon" },
        { text: "Une source de bénédiction et de joie.", tribe: "asher" },
        { text: "Le socle de ma responsabilité de premier-né.", tribe: "ruben" }
      ]
    },
    {
      text: "Quel trait de caractère vous agace le plus chez les autres ?",
      options: [
        { text: "La trahison et l'infidélité.", tribe: "joseph" },
        { text: "L'indécision et la faiblesse.", tribe: "juda" },
        { text: "L'irrespect des choses sacrées.", tribe: "levi" },
        { text: "La paresse intellectuelle.", tribe: "issachar" }
      ]
    },
    {
      text: "Comment aimeriez-vous que l'on se souvienne de vous ?",
      options: [
        { text: "Comme celui qui a sauvé les siens.", tribe: "joseph" },
        { text: "Comme un leader juste.", tribe: "juda" },
        { text: "Comme un sage visionnaire.", tribe: "issachar" },
        { text: "Comme un protecteur loyal.", tribe: "benjamin" }
      ]
    },
    {
      text: "Quel don aimeriez-vous posséder ?",
      options: [
        { text: "Interpréter les rêves et les opportunités.", tribe: "joseph" },
        { text: "Gouverner avec assurance.", tribe: "juda" },
        { text: "Parler avec grâce et éloquence.", tribe: "naphtali" },
        { text: "Maîtriser l'art de la guerre.", tribe: "gad" }
      ]
    },
    {
      text: "Où puisez-vous votre énergie ?",
      options: [
        { text: "Dans le service dévoué.", tribe: "levi" },
        { text: "Dans le mouvement et l'aventure.", tribe: "zabulon" },
        { text: "Dans les plaisirs de la table et du foyer.", tribe: "asher" },
        { text: "Dans l'étude et la réflexion.", tribe: "issachar" }
      ]
    },
    {
      text: "Quel est votre rapport à l'autorité ?",
      options: [
        { text: "Je suis né pour commander.", tribe: "juda" },
        { text: "Je respecte les lois sacrées.", tribe: "levi" },
        { text: "Je cherche l'indépendance avant tout.", tribe: "naphtali" },
        { text: "Je sers l'autorité pour protéger le clan.", tribe: "benjamin" }
      ]
    },
    {
      text: "Votre mot d'ordre dans la vie :",
      options: [
        { text: "Dignité.", tribe: "ruben" },
        { text: "Justice.", tribe: "dan" },
        { text: "Fécondité.", tribe: "joseph" },
        { text: "Bravoure.", tribe: "gad" }
      ]
    }
  ];

  const tribeData = {
    juda: { name: "Juda", color: "bg-amber-600", icon: <Award className="w-8 h-8 text-white" />, desc: "Le Lion. Autorité naturelle, leadership et justice.", trait: "Leadership & Noblesse" },
    joseph: { name: "Joseph", color: "bg-green-600", icon: <Zap className="w-8 h-8 text-white" />, desc: "Le Rameau. Résilience, pardon et prospérité malgré les épreuves.", trait: "Résilience & Fécondité" },
    levi: { name: "Lévi", color: "bg-blue-600", icon: <Book className="w-8 h-8 text-white" />, desc: "Le Sacerdoce. Dévouement au sacré et service communautaire.", trait: "Spiritualité & Service" },
    issachar: { name: "Issachar", color: "bg-purple-600", icon: <Compass className="w-8 h-8 text-white" />, desc: "L'Analyste. Intelligence des temps et sagesse pratique.", trait: "Sagesse & Travail" },
    zabulon: { name: "Zabulon", color: "bg-cyan-600", icon: <Anchor className="w-8 h-8 text-white" />, desc: "L'Entrepreneur. Mobilité, commerce et ouverture sur le monde.", trait: "Commerce & Mobilité" },
    benjamin: { name: "Benjamin", color: "bg-red-600", icon: <Shield className="w-8 h-8 text-white" />, desc: "Le Loup. Loyauté farouche et protection du cercle proche.", trait: "Loyauté & Bravoure" },
    gad: { name: "Gad", color: "bg-slate-700", icon: <Sword className="w-8 h-8 text-white" />, desc: "Le Guerrier. Courage martial et défense des frontières.", trait: "Courage & Défense" },
    asher: { name: "Asher", color: "bg-emerald-500", icon: <Heart className="w-8 h-8 text-white" />, desc: "Le Béni. Générosité, confort et plaisir de vivre.", trait: "Abondance & Joie" },
    naphtali: { name: "Naphtali", color: "bg-orange-400", icon: <Users className="w-8 h-8 text-white" />, desc: "La Biche. Éloquence, grâce et liberté de mouvement.", trait: "Éloquence & Liberté" },
    dan: { name: "Dan", color: "bg-indigo-600", icon: <Zap className="w-8 h-8 text-white" />, desc: "Le Juge. Ruse tactique et vigilance pour la justice.", trait: "Justice & Ruse" },
    ruben: { name: "Ruben", color: "bg-stone-500", icon: <RefreshCw className="w-8 h-8 text-white" />, desc: "Le Premier-Né. Dignité, passion et sensibilité émotionnelle.", trait: "Dignité & Passion" },
    simeon: { name: "Siméon", color: "bg-rose-700", icon: <Sword className="w-8 h-8 text-white" />, desc: "Le Zélé. Ferveur puissante et engagement total.", trait: "Zèle & Unité" }
  };

  const handleOptionClick = (tribe) => {
    setScores(prev => ({ ...prev, [tribe]: prev[tribe] + 1 }));
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setStep('result');
    }
  };

  const getTopTwo = () => {
    return Object.entries(scores)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 2);
  };

  const restart = () => {
    setStep('welcome');
    setCurrentQuestion(0);
    setScores({
      ruben: 0, simeon: 0, levi: 0, juda: 0, 
      issachar: 0, zabulon: 0, dan: 0, naphtali: 0,
      gad: 0, asher: 0, joseph: 0, benjamin: 0
    });
  };

  const topTwo = getTopTwo();

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans text-slate-900">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
        
        {step === 'welcome' && (
          <div className="p-8 text-center">
            <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
              <Compass className="w-10 h-10 text-amber-700" />
            </div>
            <h1 className="text-3xl font-bold text-slate-800 mb-4">L'Héritage des 12 Tribus</h1>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Quelles lignées coulent dans vos veines spirituelles ? Ce test analyse vos réponses pour révéler votre **Top 2** : votre nature profonde et votre domaine d'impact.
            </p>
            <button 
              onClick={() => setStep('quiz')}
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2 group shadow-lg"
            >
              Commencer l'analyse
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}

        {step === 'quiz' && (
          <div className="p-8">
            <div className="flex justify-between items-center mb-8">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Question {currentQuestion + 1} / {questions.length}</span>
              <div className="h-2 w-32 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-amber-500 transition-all duration-300" 
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold text-slate-800 mb-8 min-h-[4rem] leading-snug">
              {questions[currentQuestion].text}
            </h2>
            
            <div className="grid gap-4">
              {questions[currentQuestion].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(option.tribe)}
                  className="w-full text-left p-5 border border-slate-200 rounded-2xl hover:border-amber-400 hover:bg-amber-50/50 transition-all group relative overflow-hidden"
                >
                  <span className="relative z-10 text-lg font-medium text-slate-700 group-hover:text-amber-900 leading-tight">
                    {option.text}
                  </span>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ChevronRight className="w-5 h-5 text-amber-500" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'result' && (
          <div className="p-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-black uppercase tracking-tighter mb-4">
                <BarChart3 className="w-3 h-3" /> Résultats d'Affinité
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Votre Double Profil</h2>
            </div>
            
            <div className="space-y-6 mb-10">
              {topTwo.map(([id, score], index) => (
                <div key={id} className={`relative rounded-3xl p-6 border ${index === 0 ? 'bg-white border-amber-200 shadow-md ring-4 ring-amber-50' : 'bg-slate-50 border-slate-200 opacity-90'}`}>
                  <div className="absolute -top-3 left-6 px-3 py-1 bg-slate-900 text-white text-[10px] font-bold rounded-full uppercase tracking-widest">
                    {index === 0 ? "Tribu Principale (Nature)" : "Tribu Secondaire (Impact)"}
                  </div>
                  
                  <div className="flex items-start gap-5">
                    <div className={`${tribeData[id].color} p-3 rounded-2xl shadow-lg shrink-0`}>
                      {tribeData[id].icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-baseline mb-1">
                        <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tight">{tribeData[id].name}</h3>
                        <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Score: {score}</span>
                      </div>
                      <div className="text-amber-600 text-xs font-bold uppercase tracking-wider mb-2">{tribeData[id].trait}</div>
                      <p className="text-slate-600 text-sm leading-relaxed">{tribeData[id].desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-900 rounded-2xl p-6 text-white text-center mb-8">
              <p className="text-xs uppercase tracking-widest font-bold opacity-60 mb-2">Synthèse Prophétique</p>
              <p className="italic text-slate-300 leading-relaxed text-sm">
                "Vous possédez la force de {tribeData[topTwo[0][0]].name} pour votre vie intérieure, 
                complétée par l'élan de {tribeData[topTwo[1][0]].name} pour vos accomplissements extérieurs."
              </p>
            </div>

            <button 
              onClick={restart}
              className="w-full flex items-center justify-center gap-2 py-4 text-slate-500 font-bold hover:text-slate-900 transition-colors"
            >
              <RefreshCw className="w-5 h-5" />
              Recommencer l'étude
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default App;