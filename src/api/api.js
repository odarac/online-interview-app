const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const JWT_TOKEN = import.meta.env.VITE_JWT_TOKEN;
const USERNAME = import.meta.env.VITE_USERNAME;

/**
 * Helper function to handle API requests.
 * It sets the Authorization token and optionally includes the request body.
 * 
 * @param {string} endpoint - The API endpoint to call.
 * @param {string} [method='GET'] - The HTTP method to use (GET, POST, PATCH).
 * @param {object} [body=null] - The request body to send, typically for POST or PATCH.
 * @returns {Promise<object>} - The JSON response from the API.
 * @throws Will throw an error if the HTTP response is not OK.
 */
async function apiRequest(endpoint, method = 'GET', body = null) {
  // // Base URL for the Interview App RESTful API
  // const API_BASE_URL = 'https://comp2140a2.uqcloud.net/api';

  // // JWT token for authorization, replace with your actual token from My Grades in Blackboard
  // // From the A2 JSON Web Token column, view Feedback to show your JWT
  // const JWT_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoic3R1ZGVudCIsInVzZXJuYW1lIjoiczQ5MTAzODUifQ.xJ4mXfG2F4gvrBq-mYELc5nIrKYLcpYeELrIpWkS0Do';

  // // Your UQ student username, used for row-level security to retrieve your records
  // const USERNAME = 's4910385';

  const options = {
    method, // Set the HTTP method (GET, POST, PATCH)
    headers: {
      'Content-Type': 'application/json', // Indicate that we are sending JSON data
      'Authorization': `Bearer ${JWT_TOKEN}` // Include the JWT token for authentication
    },
  };

  // If the method is POST or PATCH, we want the response to include the full representation
  if (method === 'POST' || method === 'PATCH') {
    options.headers['Prefer'] = 'return=representation';
  }

  // If a body is provided, add it to the request and include the username
  if (body) {
    options.body = JSON.stringify({ ...body, username: USERNAME });
  }

  // Make the API request and check if the response is OK
  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
  
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  if (response.status === 204) {
    return null; // nothing to parse
  }
  
  // Return the response as a JSON object
  return response.json();
}

/**
 * Function to insert a new interview into the database.
 * 
 * @param {object} interview - The interview data to insert.
 * @returns {Promise<object>} - The created interview object returned by the API.
 */
export async function createInterview(interview) {
  return apiRequest('/interview', 'POST', interview);
}

/**
 * Function to list all interviews associated with the current user.
 * 
 * @returns {Promise<Array>} - An array of interview objects.
 */
export async function getInterviews() {
  return apiRequest('/interview');
}

/**
 * Function to get a single interview by its ID.
 * @param {string} id - The ID of the interview to retrieve.
 * @returns {Promise<object>} - The interview object matching the ID.
 */
export async function getInterview(id) {
  return apiRequest(`/interview?id=eq.${id}`);
}

/**
 * Function to update an interview with given ID
  * @param {string} id - The ID of the interview to update.
  * @param {object} interview - The interview data to be updated with.
  * @returns {Promise<object>} - The updated interview object returned by the API.
 */
export async function updateInterview(id, interview) {
  return apiRequest(`/interview?id=eq.${id}`, 'PATCH', interview);
}

/**
 * Function to delete an interview with given ID
  * @param {string} id - The ID of the interview to delete.
  * @returns - status code
 */
export async function deleteInterview(id) {
  return apiRequest(`/interview?id=eq.${id}`, 'DELETE');
}

// Questions

/**
 * Function to insert a new question into the database.
 * 
 * @param {object} question - The interview data to insert.
 * @returns {Promise<object>} - The created question object returned by the API.
 */
export async function createQuestion(question) {
  return apiRequest('/question', 'POST', question);
}

/**
 * Function to list all questions associated with an interview ID.
 * 
 * @returns {Promise<Array>} - An array of question objects.
 * @param {string} id - The ID of the interview of which the questions will be retrieved.
 */
export async function getQuestions(int_id) {
  return apiRequest(`/question?interview_id=eq.${int_id}`);
}

/**
 * Function to get a single question by its ID.
 * @param {string} id - The ID of the question to retrieve.
 * @returns {Promise<object>} - The question object matching the ID.
 */
export async function getQuestion(id) {
  return apiRequest(`/question?id=eq.${id}`);
}

/**
 * Function to update an question with given ID
  * @param {string} id - The ID of the question to update.
  * @param {object} question - The question data to be updated with.
  * @returns {Promise<object>} - The updated question object returned by the API.
 */
export async function updateQuestion(id, question) {
  return apiRequest(`/question?id=eq.${id}`, 'PATCH', question);
}

/**
 * Function to delete a question with given ID
  * @param {string} id - The ID of the question to delete.
  * @returns - status code
 */
export async function deleteQuestion(id) {
  return apiRequest(`/question?id=eq.${id}`, 'DELETE');
}

// Applicants

/**
 * Function to insert a new applicant into the database.
 * 
 * @param {object} applicant - The applicant data to insert.
 * @returns {Promise<object>} - The created applicant object returned by the API.
 */
export async function createApplicant(applicant) {
  return apiRequest('/applicant', 'POST', applicant);
}

/**
 * Function to list all applicants associated with an interview ID.
 * 
 * @returns {Promise<Array>} - An array of applicant objects.
 * @param {string} id - The ID of the interview of which the applicants will be retrieved.
 */
export async function getApplicants(int_id) {
  return apiRequest(`/applicant?interview_id=eq.${int_id}`);
}

/**
 * Function to get a single applicant by its ID.
 * @param {string} id - The ID of the applicant to retrieve.
 * @returns {Promise<object>} - The applicant object matching the ID.
 */
export async function getApplicant(id) {
  return apiRequest(`/applicant?id=eq.${id}`);
}

/**
 * Function to update an applicant with given ID
  * @param {string} id - The ID of the applicant to update.
  * @param {object} app - The applicant data to be updated with.
  * @returns {Promise<object>} - The updated applicant object returned by the API.
 */
export async function updateApplicant(id, applicant) {
  return apiRequest(`/applicant?id=eq.${id}`, 'PATCH', applicant);
}

/**
 * Function to delete an applicant with given ID
  * @param {string} id - The ID of the applicant to delete.
  * @returns - status code
 */
export async function deleteApplicant(id) {
  return apiRequest(`/applicant?id=eq.${id}`, 'DELETE');
}

// Applicant Answers

/**
 * Function to insert a new applicant answer into the database.
 * 
 * @param {object} applicant - The applicant answer data to insert.
 * @returns {Promise<object>} - The created applicant answer object returned by the API.
 */
export async function setApplicantAnswer(answer) {
  return apiRequest('/applicant_answer', 'POST', answer);
}

/**
 * Function to list all answers associated with an applicant ID.
 * 
 * @returns {Promise<Array>} - An array of applicant answer objects.
 * @param {string} id - The ID of the applicant of whom the answers are retrieved.
 */
export async function getApplicantAnswers(app_id) {
  return apiRequest(`/applicant_answer?applicant_id=eq.${app_id}`);
}

/**
 * Function to get a single applicant answer by its ID.
 * @param {string} id - The ID of the applicant answer to retrieve.
 * @returns {Promise<object>} - The applicant answer object matching the ID.
 */
export async function getApplicantAnswer(id) {
  return apiRequest(`/applicant_answer?id=eq.${id}`);
}

/**
 * Function to update an applicant answer with given ID
  * @param {string} id - The ID of the applicant answer to update.
  * @param {object} app - The applicant answer data to be updated with.
  * @returns {Promise<object>} - The updated applicant answer object returned by the API.
 */
export async function updateApplicantAnswer(id, answer) {
  return apiRequest(`/applicant_answer?id=eq.${id}`, 'PATCH', answer);
}

/**
 * Function to delete an applicant answer with given ID
  * @param {string} id - The ID of the applicant answer to delete.
  * @returns - status code
 */
export async function deleteApplicantAnswer(id) {
  return apiRequest(`/applicant_answer?id=eq.${id}`, 'DELETE');
}

