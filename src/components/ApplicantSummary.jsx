import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import * as z from "zod";
import { getApplicant } from "../api/api";

const ApplicantSummary = () => {
  const ApplicantSummarySchema = z.object({
    strengths: z.string(),
    weaknesses: z.string(),
    overall_impression: z.string(),
  });

  const [summary, setSummary] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [interview_status, setStatus] = useState('');

  const { id, aid } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (aid) {
      const fetchApplicant = async () => {
        const [applicant] = await getApplicant(aid);
        if (applicant) {
          setStatus(applicant.interview_status);
        }
      };
      fetchApplicant();
    }
  }, [aid]);

  useEffect(() => {
    async function fetchSummary() {
      try {
        const res = await fetch(`http://localhost:3001/api/applicant-summary/${aid}`);
        if (!res.ok) throw new Error("Failed to fetch summary");
        const data = await res.json();

        const parsed = ApplicantSummarySchema.safeParse(data);
        if (!parsed.success) throw new Error("Invalid summary structure" + JSON.stringify(parsed.error.format()));

        setSummary(parsed.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchSummary();
  }, [aid]);

  if (interview_status === "Not Started") {
    return <p className="text-center mt-6">Applicant has not completed the interview.</p>;
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    );
  }
  if (error) return <p className="text-red-500">Error: {error}</p>;
  return (
    <div>
      <button 
        className="btn btn-ghost mb-2"
        onClick={() => navigate(`/${id}/applicants`)} 
      >
        ← Back to Applicants
      </button>
      <div className="max-w-2xl mx-auto p-10 m-10 bg-base-200 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4">Applicant Summary</h2>
        <h3 className="font-semibold">Strengths</h3>
        <p className="whitespace-pre-wrap">{summary.strengths}</p>

        <h3 className="font-semibold mt-4">Weaknesses</h3>
        <p className="whitespace-pre-wrap">{summary.weaknesses}</p>

        <h3 className="font-semibold mt-4">Overall Impression</h3>
        <p className="whitespace-pre-wrap">{summary.overall_impression}</p>
      </div>
    </div>
  );
}

export default ApplicantSummary;

