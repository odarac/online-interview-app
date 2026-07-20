import { useEffect, useState } from "react";
import { getInterview, getApplicantAnswers, getQuestion, getQuestions } from '../api/api';
import { useNavigate, useParams } from "react-router-dom";

const ApplicantAnswers = () => {
  const [interviewTitle, setInterviewTitle] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [description, setDescription] = useState("");

  const [answers, setAnswers] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [QnAs, setQnAs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { id, aid } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    getQuestions(id)
      .then((data) => {
        setQuestions(data); 
      })
      .catch((err) => {
        setError(err.message);
      });
  }, [id]);

  useEffect(() => {
    getApplicantAnswers(aid)
      .then((data) => {
        setAnswers(data); 
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [aid]);

  useEffect(() => {
    getInterview(id)
      .then((data) => {
        setInterviewTitle(data[0].title);
        setJobRole(data[0].job_role);
        setDescription(data[0].description);
      })
      .catch((err) => {
        setError(err.message);
      });
  }, [id]);

  useEffect(() => {
    const qna = answers.map((a) => {
      const question = questions.find((q) => q.id === a.question_id);
      return {
        id: a.id,
        question: question?.question || "Question not found",
        answer: a.answer,
      };
    });
    setQnAs(qna);
  }, [answers, questions]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    );
  }
  if (error) return <p>Error: {error}</p>;

  if (QnAs.length === 0) return <p className="p-4 text-gray-500">No answers found for this applicant.</p>;

  return (
    <div>      
      <button 
        className="btn btn-ghost mb-2"
        onClick={() => navigate(`/${id}/applicants`)} 
      >
        ← Back to Applicants
      </button>
      <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-200 p-2 m-5">
        <table className="table">
          <thead>
            <tr>
              <th>Question</th>
              <th>Answer</th>
            </tr>
          </thead>
          <tbody>
            {QnAs.map((QnA) => (
              <tr key={QnA.id} className="hover:bg-base-300">
                <td>{QnA.question}</td>
                <td>{QnA.answer}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ApplicantAnswers;
