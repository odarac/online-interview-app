import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getQuestion, createQuestion, updateQuestion } from '../api/api';

const AddEditQuestion = () => {
  const [question, setQuestion] = useState('');
  const [difficulty, setDifficulty] = useState('');

  const { id, qid } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
      if (qid) {
        const fetchQuestion = async () => {
          const [q] = await getQuestion(qid);
          if (q) {
            setQuestion(q.question);
            setDifficulty(q.difficulty);
          }
        };
        fetchQuestion();
      }
    }, [qid]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const questionData = { interview_id: id, question, difficulty };
    try {
      if (qid) {
        await updateQuestion(qid, questionData);
      } else {
        await createQuestion(questionData);
      }
      navigate(`/${id}/questions`);
    } catch (err) {
      alert("Submission failed: " + err.message);
    }
  };
  return (
    <div>
      <button 
        className="btn btn-ghost mb-2"
        onClick={() => navigate(`/${id}/questions`)} 
      >
        ← Back to Questions
      </button>
      <form className="max-w-md mx-auto mt-5 bg-base-200 shadow-md rounded-lg p-6 space-y-4" onSubmit={handleSubmit}>
        <h2 className="text-xl font-bold">{qid ? 'Edit' : 'Add'} Question</h2>

          <label className="floating-label">
            <span>Question</span>
            <input 
              type="text" 
              className="input w-full" 
              id="question" 
              value={question} 
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Question" 
              required 
            />
          </label>

          <label className="select">
            <span className="label">Difficulty</span>
            <select 
              className="select"
              placeholder="Select difficulty" 
              id="difficulty" 
              value={difficulty} 
              onChange={(e) => setDifficulty(e.target.value)} 
              required
            >
              <option value="" disabled={true}>Select difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </label>

          <button type="submit" className="btn btn-primary mt-4 w-full">{qid ? "Update" : "Add"} Question</button>
      </form>
    </div>
  )
}

export default AddEditQuestion;