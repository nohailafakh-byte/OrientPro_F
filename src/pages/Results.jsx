import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import api from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Spinner from '../components/Spinner';

export default function Results() {
  const { id }                = useParams();
  const [data,    setData]    = useState(null);
  const [ecoles,  setEcoles]  = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/resultats/${id}`)
      .then((res) => {
        setData(res.data);
        return api.get(`/ecoles/${res.data.resultat.domaine_principal}`);
      })
      .then((res) => setEcoles(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;
  if (!data)   return <div className="text-center py-20">Résultat introuvable</div>;

  const { resultat, recommandations } = data;

  const chartData = Object.entries(resultat.scores).map(([domaine, score]) => ({
    domaine,
    score,
  }));

  const domaineColors = {
    informatique: 'bg-blue-100 text-blue-800 border-blue-200',
    commerce:     'bg-green-100 text-green-800 border-green-200',
    sante:        'bg-red-100 text-red-800 border-red-200',
    design:       'bg-purple-100 text-purple-800 border-purple-200',
    industrie:    'bg-orange-100 text-orange-800 border-orange-200',
  };

  const domaineIcons = {
    informatique: '💻',
    commerce:     '💼',
    sante:        '🏥',
    design:       '🎨',
    industrie:    '⚙️',
  };

  const typeColors = {
    publique: 'bg-green-100 text-green-700',
    privee:   'bg-purple-100 text-purple-700',
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10 w-full flex-1">

        {/* Résultat principal */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-8 mb-8 text-center">
          <div className="text-6xl mb-4">
            {domaineIcons[resultat.domaine_principal] || '🎯'}
          </div>
          <h1 className="text-3xl font-bold mb-2">Ton domaine principal</h1>
          <span className="bg-white text-blue-600 px-6 py-2 rounded-full text-xl font-bold capitalize">
            {resultat.domaine_principal}
          </span>
          <p className="text-blue-100 mt-4 text-sm">
            Basé sur tes réponses, voici les recommandations personnalisées pour ton avenir
          </p>
        </div>

        {/* Graphique radar */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">
            📊 Tes scores par domaine
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={chartData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="domaine" />
              <Tooltip />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#2563EB"
                fill="#2563EB"
                fillOpacity={0.3}
              />
            </RadarChart>
          </ResponsiveContainer>

          {/* Scores détaillés */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6">
            {Object.entries(resultat.scores)
              .sort(([, a], [, b]) => b - a)
              .map(([domaine, score]) => (
                <div
                  key={domaine}
                  className={`rounded-xl p-4 text-center border ${domaineColors[domaine] || 'bg-gray-100'}`}
                >
                  <div className="text-2xl mb-1">{domaineIcons[domaine] || '🎯'}</div>
                  <p className="text-xs font-semibold capitalize">{domaine}</p>
                  <p className="text-2xl font-bold mt-1">{score}</p>
                </div>
              ))}
          </div>
        </div>

        {/* Filières recommandées */}
        {recommandations.filieres.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              🎓 Filières recommandées
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommandations.filieres.map((f) => (
                <div key={f.id} className="border border-gray-200 rounded-xl p-5 hover:border-blue-300 transition">
                  <h3 className="font-bold text-gray-800 mb-2">{f.nom}</h3>
                  <p className="text-sm text-gray-500 mb-3">{f.description}</p>
                  <div className="text-xs text-gray-400">
                    <span className="font-semibold">Débouchés : </span>{f.debouches}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    <span className="font-semibold">Compétences : </span>{f.competences_requises}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Métiers recommandés */}
        {recommandations.metiers.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              💼 Métiers recommandés
            </h2>
            <p className="text-sm text-gray-400 mb-6">Métiers du présent et du futur adaptés à ton profil</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommandations.metiers.map((m) => (
                <div key={m.id} className="border border-gray-200 rounded-xl p-5 hover:border-blue-300 transition">
                  <h3 className="font-bold text-gray-800 mb-2">{m.nom}</h3>
                  <p className="text-sm text-gray-500 mb-3">{m.description}</p>
                  <div className="text-xs text-gray-400">
                    <span className="font-semibold">Compétences : </span>{m.competences}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Écoles marocaines */}
        {ecoles.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              🏫 Écoles supérieures au Maroc
            </h2>
            <p className="text-sm text-gray-400 mb-6">
              Établissements recommandés pour ton domaine au Maroc
            </p>
            <div className="grid grid-cols-1 gap-4">
              {ecoles.map((e) => (
                <div key={e.id} className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 transition">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-gray-800">{e.nom}</h3>
                        {e.sigle && (
                          <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-full">
                            {e.sigle}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">📍 {e.ville}</span>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${typeColors[e.type]}`}>
                          {e.type}
                        </span>
                      </div>
                    </div>
                    {e.site_web && (
                      <a
                        href={e.site_web}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-blue-600 text-white text-xs px-3 py-2 rounded-lg hover:bg-blue-700 transition"
                      >
                        Visiter →
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mb-3">{e.description}</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="font-semibold text-gray-600 mb-1">📚 Filières proposées</p>
                      <p className="text-gray-500">{e.filieres_proposees}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="font-semibold text-gray-600 mb-1">📋 Conditions d'accès</p>
                      <p className="text-gray-500">{e.conditions_acces}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="font-semibold text-gray-600 mb-1">✏️ Concours</p>
                      <p className="text-gray-500">{e.concours || 'Sur dossier'}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Formations en ligne */}
        {recommandations.formations.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              📚 Formations en ligne recommandées
            </h2>
            <p className="text-sm text-gray-400 mb-6">
              Commence à te former dès maintenant avec ces ressources
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommandations.formations.map((f) => (
                <div key={f.id} className="border border-gray-200 rounded-xl p-5 hover:border-blue-300 transition">
                  <h3 className="font-bold text-gray-800 mb-2">{f.nom}</h3>
                  <p className="text-sm text-gray-500 mb-3">{f.description}</p>
                  <div className="flex gap-3 text-xs text-gray-400">
                    <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-lg font-medium">
                      🏫 {f.organisme}
                    </span>
                    <span className="bg-green-50 text-green-600 px-2 py-1 rounded-lg font-medium">
                      ⏱ {f.duree}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            to="/dashboard"
            className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            ← Retour au dashboard
          </Link>
          <Link
            to="/quiz"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            🔄 Repasser le test
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}