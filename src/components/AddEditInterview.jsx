import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getInterview, createInterview, updateInterview } from '../api/api';

const AddEditInterview = () => {
  const [title, setTitle] = useState('');
  const [job_role, setRole] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('');

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      const fetchInterview = async () => {
        const [interview] = await getInterview(id);
        if (interview) {
          setTitle(interview.title);
          setRole(interview.job_role);
          setDescription(interview.description);
          setStatus(interview.status);
        }
      };
      fetchInterview();
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const interview = { title, job_role, description, status };
    if (id) {
      await updateInterview(id, interview);
    } else {
      await createInterview(interview);
    }
    navigate('/');
  };

  return (
    <div>
      <button 
        className="btn btn-ghost mb-2"
        onClick={() => navigate('/')} 
      >
        ← Back to Interviews
      </button>
      <form className="max-w-md mx-auto mt-2 bg-base-200 shadow-md rounded-lg p-6 space-y-4" onSubmit={handleSubmit}>
        <h2 className="text-xl font-bold">{id ? 'Edit' : 'Add'} Interview</h2>

          <label className="floating-label">
            <span>Title</span>
            <input 
              type="text" 
              className="input w-full" 
              id="title" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title" 
              required 
            />
          </label>

          <label className="floating-label">
            <span>Job Role</span>
            <input 
              type="text" 
              className="input w-full" 
              id="job_role" 
              value={job_role} 
              onChange={(e) => setRole(e.target.value)}
              placeholder="Job Role" 
              required 
            />
          </label>

          <textarea 
            className="textarea w-full" 
            id="desc" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optionally add a description" 
            rows="3"
          />

          <label className="select">
            <span className="label">Status</span>
            <select 
              className="select"
              placeholder="Select Status" 
              id="status" 
              value={status} 
              onChange={(e) => setStatus(e.target.value)} 
              required
            >
              <option value="" disabled={true}>Select Status</option>
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
              <option value="Archived">Archived</option>
            </select>
          </label>

          <button type="submit" className="btn btn-primary mt-4 w-full">{id ? "Update" : "Create"} Interview</button>
      </form>
    </div>
  )
};

export default AddEditInterview;