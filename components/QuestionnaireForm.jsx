'use client';

import { useState } from 'react';

export default function QuestionnaireForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    height: '',
    favoriteColor: '',
    birthDate: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus('');

    try {
      const response = await fetch('/api/send-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('Анкета успешно отправлена');

        setFormData({
          name: '',
          height: '',
          favoriteColor: '',
          birthDate: '',
        });
      } else {
        setStatus(data.error || 'Ошибка отправки');
      }
    } catch {
      setStatus('Ошибка соединения');
    }

    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 space-y-5"
    >
      <h2 className="text-3xl font-bold text-white">
        Анкета
      </h2>

      <input
        type="text"
        name="name"
        placeholder="Ваше имя"
        value={formData.name}
        onChange={handleChange}
        required
        className="w-full p-3 rounded-xl bg-white/10 text-white border border-white/20 outline-none"
      />

      <input
        type="number"
        name="height"
        placeholder="Рост (см)"
        value={formData.height}
        onChange={handleChange}
        required
        className="w-full p-3 rounded-xl bg-white/10 text-white border border-white/20 outline-none"
      />

      <input
        type="text"
        name="favoriteColor"
        placeholder="Любимый цвет"
        value={formData.favoriteColor}
        onChange={handleChange}
        required
        className="w-full p-3 rounded-xl bg-white/10 text-white border border-white/20 outline-none"
      />

      <input
        type="date"
        name="birthDate"
        value={formData.birthDate}
        onChange={handleChange}
        required
        className="w-full p-3 rounded-xl bg-white/10 text-white border border-white/20 outline-none"
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-xl bg-white text-black font-semibold hover:opacity-90 transition"
      >
        {loading ? 'Отправка...' : 'Отправить'}
      </button>

      {status && (
        <p className="text-center text-white">
          {status}
        </p>
      )}
    </form>
  );
}