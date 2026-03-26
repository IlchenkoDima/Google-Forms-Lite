import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateFormMutation } from '../services/apiSlice';
import { useFormEditor } from '../hooks/useFormEditor';
import { QuestionType, CreateFormInput } from '../shared/types';
import '../styles/CreateForm.scss'; 

export const CreateForm: React.FC = () => {
  const navigate = useNavigate();
  const [createForm, { isLoading, error }] = useCreateFormMutation();
  
  const {
    title, setTitle,
    description, setDescription,
    questions,
    addQuestion,
    updateQuestionLabel,
    removeQuestion,
    addOption,
    updateOption
  } = useFormEditor();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: CreateFormInput = { 
        title, 
        description: description || undefined, 
        questions: questions.map(q => ({
            type: q.type,
            label: q.label,
            options: (q.type === QuestionType.MULTIPLE_CHOICE || q.type === QuestionType.CHECKBOX) 
                     ? q.options 
                     : undefined
        })) 
    };

    try {
      await createForm(payload).unwrap();
      navigate('/');
    } catch (err) {
      console.error('Помилка:', err);
    }
  };

  if (error) return <div className="container">Помилка завантаження</div>;

  return (
    <div className="editor-container">
      <form onSubmit={handleSubmit}>
        <div className="header-section">
          <input
            className="title-input"
            type="text"
            placeholder="Назва форми"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            className="desc-input"
            placeholder="Опис форми"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={1}
          />
        </div>

        {questions.map((q, qIndex) => (
          <div key={qIndex} className="question-block">
            <div className="q-header">
              <span>Тип: {q.type}</span>
              <button type="button" className="btn-danger" onClick={() => removeQuestion(qIndex)}>
                Видалити
              </button>
            </div>
            
            <input
              className="q-label-input"
              type="text"
              placeholder="Запитання"
              value={q.label}
              onChange={(e) => updateQuestionLabel(qIndex, e.target.value)}
              required
            />

            {(q.type === QuestionType.MULTIPLE_CHOICE || q.type === QuestionType.CHECKBOX) && (
              <div className="options-container">
                {q.options?.map((opt, optIndex) => (
                  <div key={optIndex} className="option-row">
                    <div className={`icon-placeholder ${q.type === QuestionType.MULTIPLE_CHOICE ? 'circle' : 'square'}`} />
                    <input 
                      type="text" 
                      value={opt} 
                      onChange={(e) => updateOption(qIndex, optIndex, e.target.value)}
                      required
                    />
                  </div>
                ))}
                <button type="button" className="add-type-btn" onClick={() => addOption(qIndex)}>
                  + Додати варіант
                </button>
              </div>
            )}
          </div>
        ))}

        <div className="controls-panel">
          <button type="button" className="add-type-btn" onClick={() => addQuestion(QuestionType.TEXT)}>+ Текст</button>
          <button type="button" className="add-type-btn" onClick={() => addQuestion(QuestionType.MULTIPLE_CHOICE)}>+ Один з багатьох</button>
          <button type="button" className="add-type-btn" onClick={() => addQuestion(QuestionType.CHECKBOX)}>+ Прапорці</button>
          <button type="button" className="add-type-btn" onClick={() => addQuestion(QuestionType.DATE)}>+ Дата</button>
        </div>

        <button 
          type="submit" 
          className="submit-btn" 
          disabled={isLoading || !title || questions.length === 0}
        >
          {isLoading ? 'Збереження...' : 'Опублікувати форму'}
        </button>
      </form>
    </div>
  );
};