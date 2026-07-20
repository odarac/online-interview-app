import { useEffect, useState } from "react";
import { getInterview, getQuestions } from '../api/api';
import { useNavigate, useParams } from "react-router-dom";

const QuestionList = () => {
  const [questions, setQuestions] = useState([]);
  const [interviewTitle, setInterviewTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    getQuestions(id)
      .then((data) => {
        setQuestions(data); 
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    getInterview(id)
      .then((data) => {
        setInterviewTitle(data[0].title);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    );
  }
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <button 
        className="btn btn-ghost mb-2"
        onClick={() => navigate('/')} 
      >
        ← Back to Interviews
      </button>
      <div className="flex justify-between items-center p-2 px-8 py-6">
        <div>
          <h1 className="text-2xl font-bold">Question Management</h1>
          <p>Interview: {interviewTitle}</p>
        </div>
        <button className="btn btn-accent"><a onClick={() => navigate(`/${id}/questions/new`)}>Add Question</a></button>
      </div>
      
      <div className="rounded-box border border-base-content/5 bg-base-200 p-2 m-5">
        <table className="table">
          <thead>
            <tr>
              <th>Question</th>
              <th>Interview</th>
              <th>Difficulty</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {questions.map((question) => (
              <tr key={question.id} className="hover:bg-base-300">
                <td>{question.question}</td>
                <td>{interviewTitle}</td>
                <td>{question.difficulty}</td>
                <td>
                  <div className="flex-none relative">
                    <div className="dropdown dropdown-end">
                      <button tabIndex={0} className="btn btn-square btn-ghost">
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          fill="none" viewBox="0 0 24 24" 
                          className="inline-block h-5 w-5 stroke-current"
                        > 
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth="2" 
                            d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"
                          >
                          </path> 
                        </svg>
                      </button>
                      <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm absolute right-0 z-50">
                        <li>
                          <button 
                            className="w-full text-left" 
                            onClick={() => navigate(`/${id}/questions/edit/${question.id}`)}
                          >
                            Edit
                          </button>
                        </li>
                        <li>
                          <button 
                            className="w-full text-left text-red-500"
                            onClick={() => navigate(`/${id}/questions/del/${question.id}`)}
                          >
                            Delete
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default QuestionList;