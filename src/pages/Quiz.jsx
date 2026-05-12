 import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Spinner from '../components/Spinner';

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [reponses,  setReponses]  = useState({});
  const [current,   setCurrent]   = useState(0);
  const [loading,   setLoading]   = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/questions')
      .then((res) => setQuestions(res.data))
      .catch(() => toast.error('Erreur de chargement des questions'))
      .finally(() => setLoading(false));
  }, []);

  const handleReponse = (questionId, reponseId) => {
    setReponses({ ...reponses, [questionId]: reponseId });
  };

  const handleNext = () => {
    if (!reponses[questions[current].id]) {
      toast.error('Veuillez sélectionner une réponse');
      return;
    }
    setCurrent(current + 1);
  };

  const handlePrev = () => setCurrent(current - 1);

  const handleSubmit = async () => {
    if (Object.keys(reponses).length < questions.length) {
      toast.error('Veuillez répondre à toutes les questions');
      return;
    }

    const payload = Object.entries(reponses).map(([question_id, reponse_id]) => ({
      question_id: parseInt(question_id),
      reponse_id:  parseInt(reponse_id),
    }));

    setSubmitting(true);
    try {
      const res = await api.post('/resultats', { reponses: payload });
      toast.success('Test terminé !');
      navigate(`/results/${res.data.resultat.id}`);
    } catch (err) {
      toast.error('Erreur lors de la soumission');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Spinner />;

  const question    = questions[current];
  const progress    = Math.round(((current + 1) / questions.length) * 100);
  const isLast      = current === questions.length - 1;
  const isAnswered  = reponses[question?.id];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-10 w-full flex-1">

        {/* En-tête */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Question {current + 1} sur {questions.length}</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-blue-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
            {question?.categorie}
          </span>
          <h2 className="text-xl font-bold text-gray-800 mt-4 mb-8">
            {question?.question}
          </h2>

          <div className="space-y-3">
            {question?.reponses?.map((rep) => (
              <button
                key={rep.id}
                onClick={() => handleReponse(question.id, rep.id)}
                className={`w-full text-left px-5 py-4 rounded-xl border-2 transition font-medium ${
                  reponses[question.id] === rep.id
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-blue-300 text-gray-700'
                }`}
              >
                {rep.contenu}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={handlePrev}
            disabled={current === 0}
            className="px-6 py-3 rounded-lg border border-gray-300 font-semibold text-gray-600 hover:bg-gray-100 transition disabled:opacity-30"
          >
            ← Précédent
          </button>

          {isLast ? (
            <button
              onClick={handleSubmit}
              disabled={!isAnswered || submitting}
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50"
            >
              {submitting ? 'Envoi...' : '✅ Terminer le test'}
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!isAnswered}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              Suivant →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
