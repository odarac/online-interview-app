import { useNavigate, useParams } from "react-router-dom";
import { deleteQuestion } from "../api/api";

const DeleteQuestion = () => {
  const { id, qid } = useParams();
  const navigate = useNavigate();

  const handleDelete = async (e) => {
    e.preventDefault();
    await deleteQuestion(qid);
    navigate(`/${id}/questions`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 flex justify-center items-start pt-20 pb-20">
        <div className="card card-border bg-base-100 w-96">
          <div className="card-body">
            <h2 className="card-title">Delete Question?</h2>
            <p>Are you sure you want to delete this question?</p>
            <div className="card-actions justify-end">
              <button className="btn" onClick={() => navigate(`/${id}/questions`)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleDelete}>Delete</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DeleteQuestion;