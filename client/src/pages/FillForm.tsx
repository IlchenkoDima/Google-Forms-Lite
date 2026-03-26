import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetFormsQuery, useSubmitResponseMutation } from '../services/apiSlice';
import { Form, Question } from '../shared/types';

export const FillForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: formsData, isLoading } = useGetFormsQuery();
  const [submitResponse, { isLoading: isSubmitting }] = useSubmitResponseMutation();

  const currentForm = formsData?.forms.find((f: Form) => f.id === id);

  const [answers, setAnswers] = useState<Record<string, string>>({});

  const updateAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    const formattedAnswers = Object.entries(answers).map(([questionId, value]) => ({
      questionId,
      value,
    }));

    try {
      await submitResponse({ formId: id, answers: formattedAnswers }).unwrap();
      alert('Дякуємо! Вашу відповідь надіслано.');
      navigate('/');
    } catch (err) {
      console.error('Помилка при надсиланні:', err);
      alert('Сталася помилка при надсиланні відповіді.');
    }
  };

  if (isLoading) return <div className="container"><p>Завантаження форми...</p></div>;
  if (!currentForm) return <div className="container"><p>Форму не знайдено.</p></div>;

  return (
    <div className="fill-form-container">
      <div className="form-card header-card">
        <h3>{currentForm.title}</h3>
        {currentForm.description && <p className="description">{currentForm.description}</p>}
      </div>

      <form onSubmit={handleSubmit}>
        {currentForm.questions.map((q: Question) => (
          <div key={q.id} className="question-item">
            <label className="question-label">{q.label}</label>

            {q.type === 'TEXT' && (
              <input
                type="text"
                className="form-input"
                placeholder="Ваша відповідь"
                value={answers[q.id] || ''}
                onChange={(e) => updateAnswer(q.id, e.target.value)}
                required
              />
            )}

            {q.type === 'DATE' && (
              <input
                type="date"
                className="form-input"
                value={answers[q.id] || ''}
                onChange={(e) => updateAnswer(q.id, e.target.value)}
                required
              />
            )}

            {(q.type === 'MULTIPLE_CHOICE' || q.type === 'CHECKBOX') && (
              <div className="options-group">
                {q.options?.map((opt: string, idx: number) => (
                  <label key={idx} className="option-field">
                    <input
                      type={q.type === 'MULTIPLE_CHOICE' ? 'radio' : 'checkbox'}
                      name={q.id}
                      value={opt}
                      checked={answers[q.id] === opt}
                      onChange={(e) => updateAnswer(q.id, e.target.value)}
                      required={q.type === 'MULTIPLE_CHOICE'}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}

        <div className="submit-footer">
          <button 
            type="submit" 
            className="btn-primary" 
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Надсилання...' : 'Надіслати'}
          </button>
          <button 
            type="button" 
            className="clear-btn" 
            onClick={() => setAnswers({})}
          >
            Очистити форму
          </button>
        </div>
      </form>
    </div>
  );
};