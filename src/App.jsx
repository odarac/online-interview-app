import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import InterviewList from './components/InterviewList'
import AddEditInterview from './components/AddEditInterview';
import DeleteInterview from './components/DeleteInterview';
import QuestionList from './components/QuestionList';
import AddEditQuestion from './components/AddEditQuestion';
import DeleteQuestion from './components/DeleteQuestion';
import ApplicantList from './components/ApplicantList';
import AddEditApplicant from './components/AddEditApplicant';
import DeleteApplicant from './components/DeleteApplicant';
import TakeInterview from './components/TakeInterview';
import ApplicantSummary from './components/ApplicantSummary';
import ApplicantAnswers from './components/ApplicantAnswers';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<InterviewList />} />
            <Route path="/new" element={<AddEditInterview />} />
            <Route path="/edit/:id" element={<AddEditInterview />} /> 
            <Route path="/del/:id" element={<DeleteInterview />} />

            <Route path="/:id/questions" element={<QuestionList />} />
            <Route path="/:id/questions/new" element={<AddEditQuestion />} />
            <Route path="/:id/questions/edit/:qid" element={<AddEditQuestion />} />
            <Route path="/:id/questions/del/:qid" element={<DeleteQuestion />} />

            <Route path="/:id/applicants" element={<ApplicantList />} />
            <Route path="/:id/applicants/new" element={<AddEditApplicant />} />
            <Route path="/:id/applicants/edit/:aid" element={<AddEditApplicant />} />
            <Route path="/:id/applicants/del/:aid" element={<DeleteApplicant />} />

            <Route path="/:id/:aid/interview" element={<TakeInterview />} />
            <Route path="/:id/applicants/answers/:aid" element={<ApplicantAnswers />} />
            <Route path="/:id/applicants/summary/:aid" element={<ApplicantSummary />} />
          </Routes>
        </main>       

        <Footer />
      </div>
    </Router>
  )
}

export default App
