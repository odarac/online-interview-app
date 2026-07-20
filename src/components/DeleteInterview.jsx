import { useNavigate, useParams } from "react-router-dom";
import { deleteInterview } from "../api/api";

const DeleteInterview = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleDelete = async (e) => {
    e.preventDefault();
    await deleteInterview(id);
    navigate('/');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 flex justify-center items-start pt-20 pb-20">
        <div className="card card-border bg-base-100 w-96">
          <div className="card-body">
            <h2 className="card-title">Delete Interview?</h2>
            <p>Are you sure you want to delete this interview?</p>
            <div className="card-actions justify-end">
              <button className="btn" onClick={() => navigate('/')}>Cancel</button>
              <button className="btn btn-primary" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DeleteInterview;