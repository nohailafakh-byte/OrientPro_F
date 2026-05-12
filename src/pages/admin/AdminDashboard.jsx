 import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Spinner from '../../components/Spinner';

export default function AdminDashboard() {
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats')
      .then((res) => setStats(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  const domaineIcons = {
    informatique: '💻',
    commerce:     '💼',
    sante:        '🏥',
    design:       '🎨',
    industrie:    '⚙️',
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-10 w-full flex-1">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          🛠️ Tableau de bord Admin
        </h1>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { label: 'Utilisateurs',  value: stats?.total_users,     icon: '👤', color: 'bg-blue-500' },
            { label: 'Tests passés',  value: stats?.total_tests,     icon: '📝', color: 'bg-green-500' },
            { label: 'Questions',     value: stats?.total_questions,  icon: '❓', color: 'bg-purple-500' },
          ].map((item) => (
            <div key={item.label} className="bg-white rounded-2xl shadow-sm p-6 flex items-center gap-4">
              <div className={`${item.color} text-white text-3xl w-16 h-16 rounded-xl flex items-center justify-center`}>
                {item.icon}
              </div>
              <div>
                <p className="text-gray-500 text-sm">{item.label}</p>
                <p className="text-3xl font-bold text-gray-800">{item.value ?? 0}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Domaines populaires */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Domaines les plus choisis
          </h2>
          {stats?.domaines_stats?.length === 0 ? (
            <p className="text-gray-400 text-center py-8">Aucun test passé pour l'instant</p>
          ) : (
            <div className="space-y-4">
              {stats?.domaines_stats?.map((d) => {
                const max = stats.domaines_stats[0]?.total || 1;
                const pct = Math.round((d.total / max) * 100);
                return (
                  <div key={d.domaine_principal}>
                    <div className="flex justify-between mb-1">
                      <span className="font-medium text-gray-700">
                        {domaineIcons[d.domaine_principal]} {d.domaine_principal}
                      </span>
                      <span className="text-gray-500 text-sm">{d.total} tests</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3">
                      <div
                        className="bg-blue-600 h-3 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Raccourcis */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Gérer les utilisateurs', to: '/admin/users',     icon: '👥', color: 'border-blue-400'   },
            { label: 'Gérer les questions',    to: '/admin/questions', icon: '❓', color: 'border-purple-400' },
            { label: 'Gérer les filières',     to: '/admin/filieres',  icon: '🎓', color: 'border-green-400'  },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`bg-white rounded-xl p-6 border-l-4 ${item.color} shadow-sm hover:shadow-md transition flex items-center gap-4`}
            >
              <span className="text-3xl">{item.icon}</span>
              <span className="font-semibold text-gray-700">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
