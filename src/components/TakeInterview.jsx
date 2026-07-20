import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { setApplicantAnswer, getQuestions, getApplicant, getInterview, updateApplicant } from "../api/api";
import SpeechTranscript from "./SpeechTranscript";

const TakeInterview = () => {
  const { id, aid } = useParams();

  const [questions, setQuestions] = useState([]);

  const [title, setTitle] = useState("");
  const [firstname, setFirstname] = useState("");
  const [surname, setSurname] = useState("");
  const [phone_number, setPhoneNumber] = useState('');
  const [email_address, setEmail] = useState("");
  const [applicantStatus, setApplicantStatus] = useState("");

  const [interviewTitle, setInterviewTitle] = useState('');
  const [description, setDescription] = useState('');

  const [step, setStep] = useState("welcome");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInterview = async () => {
      const [interview] = await getInterview(id);
      if (interview) {
        setInterviewTitle(interview.title);
        setDescription(interview.description);
      }
    };
    fetchInterview();
  }, [id]);

  useEffect(() => {
    const fetchApplicant = async () => {
      const [applicant] = await getApplicant(aid);
      if (applicant) {
        setTitle(applicant.title);
        setFirstname(applicant.firstname);
        setSurname(applicant.surname);
        setPhoneNumber(applicant.phone_number);
        setEmail(applicant.email_address);
        setApplicantStatus(applicant.interview_status);
      }
    };
    fetchApplicant();
  }, [aid]);

  useEffect(() => {
    if (applicantStatus === "Completed") {
      setStep("completed");
    }
  }, [applicantStatus]);

  useEffect(() => {
    getQuestions(id)
      .then((data) => {
        setQuestions(data); 
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleInput = async () => {
    const currentQ = questions[currentIndex];
    const answerList = [ ...answers, { qid: currentQ.id, ans: userInput }];
    setAnswers(answerList);
    setUserInput("");

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      handleSubmit(answerList);
    }
  };

  const handleSubmit = async (answerList) => {
    alert(JSON.stringify(answerList));
    for (const i of answerList) {
      const currentAnswer = { interview_id: id, question_id: i.qid, applicant_id: aid, answer: i.ans };
      await setApplicantAnswer(currentAnswer);
    }

    const updatedStatus = "Completed";
    setApplicantStatus(updatedStatus);
    const applicant = { 
        interview_id: id, 
        title, 
        firstname, 
        surname, 
        phone_number, 
        email_address, 
        interview_status: updatedStatus 
      };

    await updateApplicant(aid, applicant);
    setStep("completed");
  }

  if (loading) return <p>Loading quiz...</p>;
  if (error) return <p>Error loading interview.</p>;
  if (questions.length === 0) return <p>No questions available.</p>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-base-200 rounded-lg shadow-md m-20">
      {step === "welcome" && (
        <div>
          <h1 className="text-2xl font-bold mb-4 text-center">Welcome to Your Interview Quiz</h1>
          <h2 className="text-l font-bold">Applicant Details: </h2>
          <p>{title} {firstname} {surname}</p>
          <p>{email_address}</p>
          <br/>
          <h2 className="text-l font-bold">Interview Details: </h2>
          <p>{interviewTitle}</p>
          <p>{description}</p>
          <br/>
          <p className="mb-6">
            You will be presented with {questions.length} questions. 
            Once you start, you cannot go back.
          </p>
          <button
            className="btn btn-primary"
            onClick={() => setStep("questions")}
          >
            Start Quiz
          </button>
        </div>
      )}

      {step === "questions" && (
        <div>
          <h2 className="text-lg font-semibold mb-4">
            Question {currentIndex + 1} of {questions.length}
          </h2>
          <p className="mb-6">{questions[currentIndex].question}</p>

          <div className="mb-6">
            <SpeechTranscript 
              key={questions[currentIndex].id}
              onTranscript={(text) => setUserInput(text)}
            />
          </div>

         <button
            className="btn btn-primary w-full"
            onClick={handleInput}
            disabled={!userInput.trim()}
          >
            {currentIndex === questions.length - 1 ? "Submit Quiz" : "Next"}
          </button>
        </div>
      )}

      {step === "completed" && (
        <div>
          <h1 className="text-xl font-bold mb-4">Thank you for completing the interview.</h1>
          <p className="mb-2">Your responses were successfully recorded.</p>
          <p className="mb-2">Our team will review your interview and get back to you soon.</p>
          <p className="mb-2 font-bold">{interviewTitle} completed by {firstname} {surname}</p>
        </div>
      )}
    </div>
  );
};

export default TakeInterview;
