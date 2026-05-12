 import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Profile() {
  const { user, login } = useAuth();

  const [form, setForm] = useState({
    name:                   user?.name || '',
    niveau_etude:           user?.niveau_etude || '',
    domaine_prefere:        user?.domaine_prefere || '',
    objectif_professionnel: user?.objectif_professionnel || '',
  });

  const [passwords, setPasswords] = useState({
    current_password: '',
    password:         '',
    password_confirmation: '',
  });

  const [loadingProfile,  setLoadingProfile]  = useState(false);
  const [loadingPassword, setLoadingPassword] = useState(false);

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoadingProfile(true);
    try {
      await api.put('/profile', form);
      toast.success('Profil mis à jour !');
    } catch (err) {
      toast.error('Erreur lors de la mise à jour');
    } finally {
      setLoadingProfile(false);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (passwords.password !== passwords.password_confirmation) {
      toast.error('Les mots de passe ne correspondent pas');
      return;
    }
    setLoadingPassword(true);
    try {
      await api.put('/profile/password', passwords);
      toast.success('Mot de passe mis à jour !');
      setPasswords({ current_password: '', password: '', password_confirmation: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Erreur lors de la mise à jour');
    } finally {
      setLoadingPassword(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-10 w-full flex-1">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Mon Profil</h1>

        {/* Informations personnelles */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Informations personnelles
          </h2>
          <form onSubmit={handleProfileUpdate} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
              <input
                type="text" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email" value={user?.email} disabled
                className="w-full border border-gray-200 rounded-lg px-4 py-3 bg-gray-50 text-gray-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Niveau d'études</label>
              <select
                value={form.niveau_etude}
                onChange={(e) => setForm({ ...form, niveau_etude: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Sélectionner</option>
                <option value="bac">Baccalauréat</option>
                <option value="bac+1">Bac+1</option>
                <option value="bac+2">Bac+2</option>
                <option value="bac+3">Bac+3</option>
                <option value="bac+4">Bac+4</option>
                <option value="bac+5">Bac+5 et plus</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Domaine préféré</label>
              <select
                value={form.domaine_prefere}
                onChange={(e) => setForm({ ...form, domaine_prefere: e.target.value })}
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Objectif professionnel</label>
              <input
                type="text" value={form.objectif_professionnel}
                onChange={(e) => setForm({ ...form, objectif_professionnel: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: Devenir développeur web"
              />
            </div>
            <button
              type="submit" disabled={loadingProfile}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loadingProfile ? 'Mise à jour...' : 'Sauvegarder'}
            </button>
          </form>
        </div>

        {/* Changer mot de passe */}
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Changer le mot de passe
          </h2>
          <form onSubmit={handlePasswordUpdate} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe actuel</label>
              <input
                type="password" value={passwords.current_password}
                onChange={(e) => setPasswords({ ...passwords, current_password: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nouveau mot de passe</label>
              <input
                type="password" value={passwords.password}
                onChange={(e) => setPasswords({ ...passwords, password: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirmer le mot de passe</label>
              <input
                type="password" value={passwords.password_confirmation}
                onChange={(e) => setPasswords({ ...passwords, password_confirmation: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit" disabled={loadingPassword}
              className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition disabled:opacity-50"
            >
              {loadingPassword ? 'Mise à jour...' : 'Changer le mot de passe'}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}
