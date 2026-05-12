 import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Spinner from '../../components/Spinner';

export default function AdminQuestions() {
  const [questions, setQuestions] = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [showForm,  setShowForm]  = useState(false);
  const [form, setForm] = useState({
    question: '', categorie: '', ordre: '',
    reponses: [
      { contenu: '', score: 5, domaine: '' },
      { contenu: '', score: 3, domaine: '' },
      { contenu: '', score: 1, domaine: '' },
      { contenu: '', score: 0, domaine: '' },
    ],
  });

  useEffect(() => { fetchQuestions(); }, []);

  const fetchQuestions = () => {
    api.get('/questions')
      .then((res) => setQuestions(res.data))
      .catch(() => toast.error('Erreur de chargement'))
      .finally(() => setLoading(false));
  };

  const handleReponseChange = (index, field, value) => {
    const newReponses = [...form.reponses];
    newReponses[index][field] = value;
    setForm({ ...form, reponses: newReponses });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/questions', form);
      toast.success('Question ajoutée !');
      setShowForm(false);
      setForm({
        question: '', categorie: '', ordre: '',
        reponses: [
          { contenu: '', score: 5, domaine: '' },
          { contenu: '', score: 3, domaine: '' },
          { contenu: '', score: 1, domaine: '' },
          { contenu: '', score: 0, domaine: '' },
        ],
      });
      fetchQuestions();
    } catch {
      toast.error('Erreur lors de l\'ajout');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Supprimer cette question ?')) return;
    try {
      await api.delete(`/admin/questions/${id}`);
      toast.success('Question supprimée');
      fetchQuestions();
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
          <h1 className="text-3xl font-bold text-gray-800">❓ Gestion des questions</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            {showForm ? '✕ Annuler' : '+ Ajouter'}
          </button>
        </div>

        {/* Formulaire d'ajout */}
        {showForm && (
          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
            <h2 className="text-lg font-bold text-gray-800 mb-6">Nouvelle question</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Question</label>
                <input
                  type="text" required value={form.question}
                  onChange={(e) => setForm({ ...form, question: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Entrez la question..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                  <select
                    required value={form.categorie}
                    onChange={(e) => setForm({ ...form, categorie: e.target.value })}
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
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ordre</label>
                  <input
                    type="number" value={form.ordre}
                    onChange={(e) => setForm({ ...form, ordre: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: 13"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Réponses</label>
                <div className="space-y-3">
                  {form.reponses.map((rep, i) => (
                    <div key={i} className="grid grid-cols-3 gap-3 items-center">
                      <input
                        type="text" required value={rep.contenu}
                        onChange={(e) => handleReponseChange(i, 'contenu', e.target.value)}
                        className="col-span-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder={`Réponse ${i + 1}`}
                      />
                      <select
                        required value={rep.domaine}
                        onChange={(e) => handleReponseChange(i, 'domaine', e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Domaine</option>
                        <option value="informatique">Informatique</option>
                        <option value="commerce">Commerce</option>
                        <option value="sante">Santé</option>
                        <option value="design">Design</option>
                        <option value="industrie">Industrie</option>
                      </select>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-500">Score:</span>
                        <input
                          type="number" min="0" max="5" value={rep.score}
                          onChange={(e) => handleReponseChange(i, 'score', parseInt(e.target.value))}
                          className="w-16 border border-gray-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Ajouter la question
              </button>
            </form>
          </div>
        )}

        {/* Liste des questions */}
        <div className="space-y-4">
          {questions.map((q) => (
            <div key={q.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                      {q.categorie}
                    </span>
                    <span className="text-gray-400 text-xs">Ordre: {q.ordre}</span>
                  </div>
                  <p className="text-gray-800 font-medium">{q.question}</p>
                  <p className="text-gray-400 text-sm mt-1">{q.reponses?.length} réponses</p>
                </div>
                <button
                  onClick={() => handleDelete(q.id)}
                  className="bg-red-100 text-red-700 px-3 py-1 rounded-lg text-sm hover:bg-red-200 transition ml-4"
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
