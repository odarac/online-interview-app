import { useEffect, useState } from "react";
import { getInterview, getApplicants } from '../api/api';
import { useNavigate, useParams } from "react-router-dom";

const ApplicantList = () => {
  const [applicants, setApplicants] = useState([]);
  const [interviewTitle, setInterviewTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    getApplicants(id)
      .then((data) => {
        setApplicants(data); 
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

  const copyLink = (copyText) => {
    const baseUrl = window.location.origin;
    const fullLink = `${baseUrl}${copyText}`;
    navigator.clipboard.writeText(fullLink);
  };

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
          <h1 className="text-2xl font-bold">Applicant Management</h1>
          <p>Interview: {interviewTitle}</p>
        </div>
        <button className="btn btn-accent" onClick={() => navigate(`/${id}/applicants/new`)}>Add Applicant</button>
      </div>
      
      <div className="rounded-box border border-base-content/5 bg-base-200 p-2 m-5">
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>First Name</th>
              <th>Surname</th>
              <th>Phone Number</th>
              <th>Email Address</th>
              <th>Interview Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {applicants.map((applicant) => (
              <tr key={applicant.id} className="hover:bg-base-300">
                <td>{applicant.title}</td>
                <td>{applicant.firstname}</td>
                <td>{applicant.surname}</td>
                <td>{applicant.phone_number}</td>
                <td>{applicant.email_address}</td>
                <td>{applicant.interview_status}</td>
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
                      <ul tabIndex={0} className="dropdown-content menu bg-base-100 rounded-box z-10 w-52 p-2 shadow-sm absolute right-0 z-50">
                        <li>
                          <button 
                            className="w-full text-left" 
                            onClick={() => navigate(`/${id}/applicants/edit/${applicant.id}`)}
                          >
                            Edit
                          </button>
                        </li>
                        <li>
                          <button 
                            className="w-full text-left"
                            onClick={() => copyLink(`/${id}/${applicant.id}/interview`)}
                          >
                            Copy Link
                          </button>
                        </li>
                        <li>
                          <button 
                            className="w-full text-left"
                            onClick={() => navigate(`/${id}/${applicant.id}/interview`)}
                          >
                            Take Interview
                          </button>
                        </li>
                        <li>
                          <button 
                            className="w-full text-left"
                            onClick={() => navigate(`/${id}/applicants/answers/${applicant.id}`)}
                          >
                            View Answers
                          </button>
                        </li>
                        <li>
                          <button 
                            className="w-full text-left"
                            onClick={() => navigate(`/${id}/applicants/summary/${applicant.id}`)}
                          >
                            View Summary
                          </button>
                        </li>
                        <li>
                          <button 
                            className="w-full text-left text-red-500"
                            onClick={() => navigate(`/${id}/applicants/del/${applicant.id}`)}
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

export default ApplicantList;
