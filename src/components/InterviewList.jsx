import { useEffect, useState } from "react";
import { getInterviews, getApplicants, getQuestions } from '../api/api';
import { useNavigate } from "react-router-dom";

const InterviewList = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  
  useEffect(() => {
    getInterviews()
      .then(async (data) => {
        const interviewData = await Promise.all(
          data.map(async (interview) => {
            const applicants = await getApplicants(interview.id);
            const questions = await getQuestions(interview.id);

            const completedApplicants = applicants.filter(applicant => applicant.interview_status === "Completed");
            const notStartedApplicants = applicants.filter(applicant => applicant.interview_status === "Not Started");

            return {
              ...interview,
              applicantCount: applicants.length,
              questionCount: questions.length,
              completedApplicantCount: completedApplicants.length,
              notStartedApplicantsCount: notStartedApplicants.length,
            };
          })
        );

        setInterviews(interviewData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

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
      <div className="flex justify-between items-center p-2 px-8 py-6">
        <h1 className="text-2xl font-bold">Interview Management</h1>
        <button className="btn btn-primary" onClick={() => navigate("/new")}>New Interview</button>
      </div>

      <div className="p-6 space-y-6">
        {interviews.map((interview) => (
          <div key={interview.id} className="card card-border bg-base-300 w-full shadow-sm">
            <div className="absolute top-2 right-2 dropdown dropdown-end">
            <button tabIndex={0} className="btn btn-ghost btn-sm">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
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
        <ul
          tabIndex={0}
          className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-40"
        >
          <li>
            <button onClick={() => navigate(`/edit/${interview.id}`)}>Edit</button>
          </li>
          <li>
            <button className="text-red-500" onClick={() => navigate(`/del/${interview.id}`)}>Delete</button>
          </li>
        </ul>
      </div>
            <div className="card-body">
              <div className="flex items-center gap-2">
                <h2 className="card-title text-lg font-bold">{interview.title}</h2>
                <div className="badge badge-secondary text-xs px-2 py-1">{interview.status}</div>
              </div>
              <h3 className="text-sm font-medium">{interview.job_role}</h3>
              <p>{interview.description}</p>
              <div className="card-actions flex justify-between items-center">    
                <div className="flex items-center gap-2">            
                  <button 
                    className="btn btn-neutral" 
                    onClick={() => navigate(`/${interview.id}/applicants`)}
                  >
                    {interview.applicantCount} Applicants
                  </button>
                  <div className="badge badge-success">{interview.completedApplicantCount} Completed</div>
                  <div className="badge badge-warning">{interview.notStartedApplicantsCount} Not Started</div>            
                </div>
                <button 
                  className="btn btn-neutral" 
                  onClick={() => navigate(`/${interview.id}/questions`)}
                >
                  {interview.questionCount} Questions
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default InterviewList;