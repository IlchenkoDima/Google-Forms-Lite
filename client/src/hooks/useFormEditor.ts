import { useState } from 'react';
import { QuestionType, Question } from '../shared/types';

type LocalQuestion = Omit<Question, 'id'>;

export const useFormEditor = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState<LocalQuestion[]>([]);

  const addQuestion = (type: QuestionType) => {
    setQuestions([...questions, { 
      type, 
      label: '', 
      options: (type === QuestionType.MULTIPLE_CHOICE || type === QuestionType.CHECKBOX) ? ['Варіант 1'] : undefined 
    }]);
  };

  const updateQuestionLabel = (index: number, label: string) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], label };
    setQuestions(updated);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const addOption = (qIndex: number) => {
    const updated = [...questions];
    const opts = [...(updated[qIndex].options || [])];
    opts.push(`Варіант ${opts.length + 1}`);
    updated[qIndex] = { ...updated[qIndex], options: opts };
    setQuestions(updated);
  };

  const updateOption = (qIndex: number, optIndex: number, value: string) => {
    const updated = [...questions];
    if (updated[qIndex].options) {
      const opts = [...updated[qIndex].options!];
      opts[optIndex] = value;
      updated[qIndex] = { ...updated[qIndex], options: opts };
      setQuestions(updated);
    }
  };

  return {
    title, setTitle,
    description, setDescription,
    questions,
    addQuestion,
    updateQuestionLabel,
    removeQuestion,
    addOption,
    updateOption
  };
};