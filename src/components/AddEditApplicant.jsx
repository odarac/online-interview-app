import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getApplicant, createApplicant, updateApplicant } from '../api/api';

const AddEditApplicant = () => {

  const [title, setTitle] = useState('');
  const [firstname, setFirstname] = useState('');
  const [surname, setSurname] = useState('');
  const [phone_number, setPhoneNumber] = useState('');
  const [email_address, setEmail] = useState('');
  const [interview_status, setStatus] = useState('');

  const { id, aid } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (aid) {
      const fetchApplicant = async () => {
        const [applicant] = await getApplicant(aid);
        if (applicant) {
          setTitle(applicant.title);
          setFirstname(applicant.firstname);
          setSurname(applicant.surname);
          setPhoneNumber(applicant.phone_number);
          setEmail(applicant.email_address);
          setStatus(applicant.interview_status);
        }
      };
      fetchApplicant();
    }
  }, [aid]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const defaultInterviewStatus = "Not Started";
    const applicant = { interview_id: id, title, firstname, surname, phone_number, email_address, interview_status: defaultInterviewStatus };
    try {
      if (aid) {
        await updateApplicant(aid, applicant);
      } else {
        await createApplicant(applicant);
      }
      navigate(`/${id}/applicants`);
    } catch (err) {
      alert("Submission failed: " + err.message);
    }
  };

  return (
    <div>
      <button 
        className="btn btn-ghost mb-2"
        onClick={() => navigate(`/${id}/applicants`)} 
      >
        ← Back to Applicants
      </button>
      <form className="max-w-md mx-auto mt-2 bg-base-200 shadow-md rounded-lg p-6 space-y-4" onSubmit={handleSubmit}>
        <h2 className="text-xl font-bold">{aid ? 'Edit' : 'Add'} Applicant</h2>

          <label className="select">
            <span className="label">Title</span>
            <select 
              className="select"
              id="title" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              required
            >
              <option value="" disabled={true}>Select title</option>
              <option value="Mr">Mr</option>
              <option value="Ms">Ms</option>
              <option value="Dr">Dr</option>
            </select>
          </label>
          
          <label className="floating-label">
            <span>First Name</span>
            <input 
              type="text" 
              className="input w-full" 
              id="firstname" 
              value={firstname} 
              onChange={(e) => setFirstname(e.target.value)}
              placeholder="First Name" 
              required 
            />
          </label>

          <label className="floating-label">
            <span>Surname</span>
            <input 
              type="text" 
              className="input w-full" 
              id="surname" 
              value={surname} 
              onChange={(e) => setSurname(e.target.value)}
              placeholder="Surname" 
              required 
            />
          </label>

          <div>
            <label className="floating-label validator">
              <span>Phone Number</span>
              <input 
                type="text" 
                className="input w-full" 
                id="phone_number"
                pattern='[0-9]{10}' 
                value={phone_number} 
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Phone Number"  
              />
            </label>
            <div className="validator-hint hidden">Enter valid phone number</div>
          </div>

          <div>
            <label className="floating-label validator">
              <span>Email Address</span>
              <input 
                type="email" 
                className="input w-full" 
                id="email_address" 
                value={email_address} 
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address" 
                required 
              />
            </label>
            <div className="validator-hint hidden">Enter valid email address</div>
          </div>
          <button type="submit" className="btn btn-primary mt-4 w-full">{aid ? "Update" : "Add"} Applicant</button>
      </form>
    </div>
  )
}

export default AddEditApplicant;