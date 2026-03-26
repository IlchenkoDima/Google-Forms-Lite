import React from 'react';
import { useParams } from 'react-router-dom';
import { useGetResponsesQuery, useGetFormsQuery } from '../services/apiSlice';

export const Responses = () => {
  const { id } = useParams<{ id: string }>();
  const { data: responses, isLoading } = useGetResponsesQuery(id!);
  const { data: formsData } = useGetFormsQuery();
  
  const currentForm = formsData?.forms.find(f => f.id === id);

  if (isLoading) return <div className="container">Завантаження...</div>;

  return (
    <div className="container">
      <div className="form-card header-card">
        <h1>Відповіді на "{currentForm?.title}"</h1>
        <p>Всього отримано: {responses?.length || 0}</p>
      </div>

      {responses?.map((res, index) => (
        <div key={res.id} className="form-card">
          <h4>Відповідь №{index + 1}</h4>
          {res.answers.map(ans => {
            const question = currentForm?.questions.find(q => q.id === ans.questionId);
            return (
              <div key={ans.questionId} style={{marginBottom: '10px'}}>
                <b style={{display: 'block'}}>{question?.label}:</b>
                <span>{ans.value}</span>
              </div>
            );
          })}
        </div>
      ))}
      
      {responses?.length === 0 && <p>На це опитування ще ніхто не відповів.</p>}
    </div>
  );
};