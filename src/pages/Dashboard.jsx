 import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Spinner from '../components/Spinner';

export default function Dashboard() {
  const { user }              = useAuth();
  const [resultats, setResultats] = useState([]);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    api.get('/profile/resultats')
      .then((res) => setResultats(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const domaineColors = {
    informatique: 'bg-blue-100 text-blue-800',
    commerce:     'bg-green-100 text-green-800',
    sante:        'bg-red-100 text-red-800',
    design:       'bg-purple-100 text-purple-800',
    industrie:    'bg-orange-100 text-orange-800',
  };

  const domaineIcons = {
    informatique: '💻',
    commerce:     '💼',
    sante:        '🏥',
    design:       '🎨',
    industrie:    '⚙️',
  };

  if (loading) return <Spinner />;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10 w-full flex-1">

        {/* Bienvenue */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl p-8 mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Bonjour, {user?.name} 👋
          </h1>
          <p className="text-blue-100">
            {resultats.length === 0
              ? 'Tu n\'as pas encore passé le test d\'orientation.'
              : `Tu as passé ${resultats.length} test(s) d'orientation.`}
          </p>
          <Link
            to="/quiz"
            className="inline-block mt-4 bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            {resultats.length === 0 ? 'Passer le test maintenant' : 'Repasser le test'}
          </Link>
        </div>

        {/* Infos profil */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { label: 'Niveau d\'études', value: user?.niveau_etude || 'Non renseigné', icon: '🎓' },
            { label: 'Domaine préféré', value: user?.domaine_prefere || 'Non renseigné', icon: '❤️' },
            { label: 'Objectif', value: user?.objectif_professionnel || 'Non renseigné', icon: '🎯' },
          ].map((item) => (
            <div key={item.label} className="bg-white rounded-xl p-6 shadow-sm">
              <div className="text-3xl mb-2">{item.icon}</div>
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="font-semibold text-gray-800 mt-1">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Historique des résultats */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Historique des tests
          </h2>

          {resultats.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <p className="text-gray-500 mb-4">Aucun test passé pour l'instant</p>
              <Link
                to="/quiz"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Passer mon premier test
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {resultats.map((resultat) => (
                <div
                  key={resultat.id}
                  className="border border-gray-200 rounded-xl p-5 flex items-center justify-between hover:border-blue-300 transition"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">
                      {domaineIcons[resultat.domaine_principal] || '🎯'}
                    </span>
                    <div>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${domaineColors[resultat.domaine_principal] || 'bg-gray-100 text-gray-800'}`}>
                        {resultat.domaine_principal}
                      </span>
                      <p className="text-sm text-gray-500 mt-1">
                        {new Date(resultat.created_at).toLocaleDateString('fr-FR', {
                          day: 'numeric', month: 'long', year: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                  <Link
                    to={`/results/${resultat.id}`}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
                  >
                    Voir les résultats
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
