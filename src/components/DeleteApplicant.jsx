import { useNavigate, useParams } from "react-router-dom";
import { deleteApplicant } from "../api/api";

const DeleteApplicant = () => {
  const { id, aid } = useParams();
  const navigate = useNavigate();

  const handleDelete = async (e) => {
    e.preventDefault();
    await deleteApplicant(aid);
    navigate(`/${id}/applicants`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 flex justify-center items-start pt-20 pb-20">
        <div className="card card-border bg-base-100 w-96">
          <div className="card-body">
            <h2 className="card-title">Delete Applicant?</h2>
            <p>Are you sure you want to delete this applicant?</p>
            <div className="card-actions justify-end">
              <button className="btn" onClick={() => navigate(`/${id}/applicants`)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DeleteApplicant;