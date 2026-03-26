import { Link } from "react-router-dom";
import { useDeleteFormMutation, useGetFormsQuery } from "../services/apiSlice";

export const Home = () => {
  const { data, isLoading } = useGetFormsQuery();
  const [deleteForm] = useDeleteFormMutation();

  if (isLoading) return <div className="container">Завантаження...</div>;

  return (
    <div className="container">
      <div className="form-card header-card">
        <h1>Мої опитування</h1>
        <p>Керуйте вашими формами тут або створіть <Link to="/forms/new">нову</Link></p>
      </div>

      <div className="forms-list">
        {data?.forms.map((form) => (
          <div key={form.id} className="form-card">
            <div className="form-card-content">
              <div>
                <h3>{form.title}</h3>
                <p className="description">{form.description || "Немає опису"}</p>
                <span className="questions-count">Питань: {form.questions.length}</span>
              </div>
              
              <div className="form-card-actions">
                <Link to={`/forms/${form.id}/fill`} className="btn btn-primary">
                  Відкрити
                </Link>
                <Link to={`/forms/${form.id}/responses`} className="btn btn-outline">
                  Відповіді
                </Link>

                <button 
                  className="btn btn-danger" 
                  onClick={() => {
                    if(window.confirm('Видалити цю форму?')) deleteForm(form.id)
                  }}
                >
                  Видалити
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {data?.forms.length === 0 && (
        <div className="empty-state">
          <p>У вас ще немає створених форм.</p>
          <Link to="/forms/new" className="btn btn-primary">Створити першу форму</Link>
        </div>
      )}
    </div>
  );
};