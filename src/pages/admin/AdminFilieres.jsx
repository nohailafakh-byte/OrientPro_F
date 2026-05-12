 import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Spinner from '../../components/Spinner';

export default function AdminFilieres() {
  const [filieres, setFilieres] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    nom: '', description: '', domaine: '',
    competences_requises: '', debouches: '',
  });

  useEffect(() => { fetchFilieres(); }, []);

  const fetchFilieres = () => {
    api.get('/filieres')
      .then((res) => setFilieres(res.data))
      .catch(() => toast.error('Erreur de chargement'))
      .finally(() => setLoading(false));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/filieres', form);
      toast.success('Filière ajoutée !');
      setShowForm(false);
      setForm({ nom: '', description: '', domaine: '', competences_requises: '', debouches: '' });
      fetchFilieres();
    } catch {
      toast.error('Erreur lors de l\'ajout');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Supprimer cette filière ?')) return;
    try {
      await api.delete(`/admin/filieres/${id}`);
      toast.success('Filière supprimée');
      fetchFilieres();
    } catch {
      toast.error('Erreur');
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10 w-full flex-1">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">🎓 Gestion des filières</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            {showForm ? '✕ Annuler' : '+ Ajouter'}
          </button>
        </div>

        {/* Formulaire */}
        {showForm && (
          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
            <h2 className="text-lg font-bold text-gray-800 mb-6">Nouvelle filière</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                  <input
                    type="text" required value={form.nom}
                    onChange={(e) => setForm({ ...form, nom: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: Génie Informatique"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Domaine</label>
                  <select
                    required value={form.domaine}
                    onChange={(e) => setForm({ ...form, domaine: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Sélectionner</option>
                    <option value="informatique">Informatique</option>
                    <option value="commerce">Commerce</option>
                    <option value="sante">Santé</option>
                    <option value="design">Design</option>
                    <option value="industrie">Industrie</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  required value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3} placeholder="Description de la filière..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Compétences requises</label>
                <input
                  type="text" required value={form.competences_requises}
                  onChange={(e) => setForm({ ...form, competences_requises: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ex: Python, Algorithmique, Bases de données"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Débouchés</label>
                <input
                  type="text" required value={form.debouches}
                  onChange={(e) => setForm({ ...form, debouches: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ex: Développeur, Ingénieur système"
                />
              </div>
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Ajouter la filière
              </button>
            </form>
          </div>
        )}

        {/* Liste des filières */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filieres.map((f) => (
            <div key={f.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-gray-800">{f.nom}</h3>
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full">
                    {f.domaine}
                  </span>
                </div>
                <button
                  onClick={() => handleDelete(f.id)}
                  className="bg-red-100 text-red-700 px-3 py-1 rounded-lg text-sm hover:bg-red-200 transition"
                >
                  Supprimer
                </button>
              </div>
              <p className="text-gray-500 text-sm mb-2">{f.description}</p>
              <p className="text-xs text-gray-400">
                <span className="font-semibold">Débouchés : </span>{f.debouches}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                <span className="font-semibold">Métiers : </span>{f.metiers?.length || 0} · 
                <span className="font-semibold"> Formations : </span>{f.formations?.length || 0}
              </p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
