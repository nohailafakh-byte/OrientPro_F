 import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            Trouve ta voie avec <span className="text-yellow-300">OrientPro</span>
          </h1>
          <p className="text-xl text-blue-100 mb-10">
            Réponds à notre test d'orientation et découvre les filières, métiers
            et formations qui correspondent à ton profil.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/register"
              className="bg-yellow-400 text-gray-900 px-8 py-3 rounded-xl font-bold text-lg hover:bg-yellow-300 transition"
            >
              Commencer gratuitement
            </Link>
            <Link
              to="/login"
              className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold text-lg hover:bg-blue-50 transition"
            >
              Se connecter
            </Link>
          </div>
        </div>
      </section>

      {/* Étapes */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Comment ça fonctionne ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', icon: '👤', title: 'Crée ton profil', desc: 'Inscris-toi et renseigne ton niveau d\'études et tes préférences.' },
              { step: '2', icon: '📝', title: 'Passe le test', desc: 'Réponds à notre questionnaire d\'orientation personnalisé.' },
              { step: '3', icon: '🎯', title: 'Reçois tes recommandations', desc: 'Découvre les filières et métiers adaptés à ton profil.' },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-8 shadow-md text-center">
                <div className="text-5xl mb-4">{item.icon}</div>
                <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Domaines */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Domaines couverts
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { icon: '💻', label: 'Informatique' },
              { icon: '💼', label: 'Commerce' },
              { icon: '🏥', label: 'Santé' },
              { icon: '🎨', label: 'Design' },
              { icon: '⚙️', label: 'Industrie' },
            ].map((d) => (
              <div key={d.label} className="bg-blue-50 rounded-xl p-6 text-center hover:bg-blue-100 transition">
                <div className="text-4xl mb-2">{d.icon}</div>
                <p className="font-semibold text-blue-800">{d.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-16 px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Prêt à découvrir ta voie ?</h2>
        <p className="text-blue-100 mb-8">Rejoins des milliers d'étudiants qui ont trouvé leur orientation.</p>
        <Link
          to="/register"
          className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold text-lg hover:bg-blue-50 transition"
        >
          Commencer maintenant
        </Link>
      </section>

      <Footer />
    </div>
  );
}
