import { Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import './App.css';

import Login from './Login/Login';
import Logout from './Logout/Logout';
import Admin_Homepage from './Admin_Homepage/Admin_Homepage';
import Student_Homepage from './Student_Homepage/Student_Homepage';
import Register_Institution from './Register_Institution/Register_Institution';
import List_Institutions from './List_Institutions/List_Institution';
import HomeButton from './HomeButton/HomeButton';
import Register_Institution_Admin from './Register_Institution_Admin/Register_Institution_Admin';
import InstAdmin_Homepage from './InstAdmin_Homepage/InstAdmin_Homepage';
import Manage_Users from './Manage_Users/Manage_Users';
import Register_User from './Register_User/Register_User';
import Change_Password from './Change_Password/Change_Password';
import MyCourses from './My_Courses/My_Courses';
import MyGrades from './My_Grades/My_Grades';
import MyCoursesButton from './My_Courses_Button/My_Courses_Button';
import AskForReview from './Ask_For_Review/Ask_For_Review';
import ViewReviewStatus from './ViewReviewStatus/ViewReviewStatus';
import ViewStatistics from './View_Statistics/View_Statistics';
import InstAdminAllCourses from './InstAdmin_All_Courses/InstAdmin_All_Courses';
import InstructorHomePage from './Instructor_Homepage/Instructor_Homepage';
import UploadGradesForm from './Upload_Grades_Form/Upload_Grades_Form';
import ManageReviews from './Manage_Reviews/Manage_Reviews';
import ReplyToReview from './Reply_To_Review/Reply_To_Review';
import ManageReviews_Button from './ManageReviews_Button/ManageReviews_Button';
import AllCoursesButton from './All_Courses_Button/All_Courses_Button';
import InstitutionPage from './Institution_Page/Institution_Page';
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded.exp * 1000 > Date.now()) {
          setIsAuthenticated(true);
          setUserDetails(decoded);
        } else {
          handleLogout();
        }
      } catch (error) {
        console.error('Invalid token', error);
        handleLogout();
      }
    } else {
      setIsAuthenticated(false); // Ensure the user is logged out if no token exists
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userDetails');
    setIsAuthenticated(false);
    setUserDetails(null);
  };

  // This function handles updating authentication state
  const handleLogin = (decodedToken) => {
    setIsAuthenticated(true);
    setUserDetails(decodedToken);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route
        path="/login"
        element={<Login onLogin={handleLogin} />} // Pass handleLogin as a prop
      />

      {/* Protected Admin Route */}
      <Route
        path="/admin_homepage"
        element={
          isAuthenticated && userDetails?.username === 'admin' ? (
            <>
              <div className="logout-container">
                <Logout onLogout={handleLogout} />
              </div>
              <Admin_Homepage />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/student_homepage"
        element={
          isAuthenticated && userDetails?.role_id === 1 ? (
            <>
              <div className="logout-container">
                <Logout onLogout={handleLogout} />
              </div>
              <Student_Homepage />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/my_courses"
        element={
          isAuthenticated && userDetails?.role_id === 1 ? (
          <>
            <div className="logout-container">
            <HomeButton isAuthenticated={isAuthenticated} userDetails={userDetails} />
            </div>
            <div className="institution-page-container">
              <MyCourses />
            </div>
          </>
        ) : (
          <Navigate to="/" replace />
        )
      }
      />
      
      <Route
        path="/view_statistics"
        element={
          isAuthenticated && [1, 2, 3].includes(userDetails?.role_id) ? (
            <>
              <div className="logout-container">
                {/* {userDetails?.role_id === 1 ? (
                  <MyCoursesButton isAuthenticated={isAuthenticated} userDetails={userDetails} />
                ) : ( */}
                  <AllCoursesButton isAuthenticated={isAuthenticated} userDetails={userDetails} />
                {/* )} */}
              </div>
              <div className="institution-page-container">
                <ViewStatistics />
              </div>
            </>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      <Route
        path="/my_grades"
        element={
          isAuthenticated && userDetails?.role_id === 1 ? (
          <>
            <div className="logout-container">
            <MyCoursesButton isAuthenticated={isAuthenticated} userDetails={userDetails} />
            </div>
            <div className="institution-page-container">
              <MyGrades />
            </div>
          </>
        ) : (
          <Navigate to="/" replace />
        )
      }
      />
      <Route
        path="/ask_for_review/:gradeId"
        element={
          isAuthenticated && userDetails?.role_id === 1 ? (
          <>
            <div className="logout-container">
            <MyCoursesButton isAuthenticated={isAuthenticated} userDetails={userDetails} />
            </div>
            <div className="institution-page-container">
              <AskForReview />
            </div>
          </>
        ) : (
          <Navigate to="/" replace />
        )
      }
      />
      <Route
        path="/view_review_status"
        element={
          isAuthenticated && userDetails?.role_id === 1 ? (
          <>
            <div className="logout-container">
            <MyCoursesButton isAuthenticated={isAuthenticated} userDetails={userDetails} />
            </div>
            <div className="institution-page-container">
              <ViewReviewStatus />
            </div>
          </>
        ) : (
          <Navigate to="/" replace />
        )
      }
      />
      
      <Route
        path="/instructor_homepage"
        element={
          isAuthenticated && userDetails?.role_id === 2 ? (
            <>
              <div className="logout-container">
                <Logout onLogout={handleLogout} />
              </div>
              <InstructorHomePage />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/upload_grades"
        element={
          isAuthenticated && userDetails?.role_id === 2 ? (
            <>
              <div className="logout-container">
                <HomeButton isAuthenticated={isAuthenticated} userDetails={userDetails} />
              </div>
              <UploadGradesForm />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
      }
      />
      <Route
        path="/manage_reviews"
        element={
          isAuthenticated && userDetails?.role_id === 2 ? (
            <>
              <div className="logout-container">
                <HomeButton isAuthenticated={isAuthenticated} userDetails={userDetails} />
              </div>
              <ManageReviews />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />     
      <Route
        path="/reply_to_review/:gradeId"
        element={
          isAuthenticated && userDetails?.role_id === 2 ? (
            <>
              <div className="logout-container">
                <ManageReviews_Button isAuthenticated={isAuthenticated} userDetails={userDetails} />
              </div>
              <ReplyToReview />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />    
      <Route
        path="/institution_admin_homepage"
        element={
          isAuthenticated && userDetails?.role_id === 3 ? (
            <>
              <div className="logout-container">
                <Logout onLogout={handleLogout} />
              </div>
              <InstAdmin_Homepage />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/institution_all_courses"
        element={
          isAuthenticated && [2, 3].includes(userDetails?.role_id)? (
            <>
              <div className="logout-container">
                <HomeButton isAuthenticated={isAuthenticated} userDetails={userDetails} />
              </div>
              <InstAdminAllCourses />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="register_institution"
        element={
          isAuthenticated && userDetails?.username === 'admin' ? (
            <>
              <div className="logout-container">
                <HomeButton isAuthenticated={isAuthenticated} userDetails={userDetails} />
              </div>
              <InstitutionPage isAuthenticated={isAuthenticated} userDetails={userDetails} />
            </>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />


      <Route
        path="/register_institution_admin"
        element={
          isAuthenticated && userDetails?.username === "admin" ? (
            <>
              <div className="logout-container">
                <HomeButton isAuthenticated={isAuthenticated} userDetails={userDetails} />
              </div>
              <Register_Institution_Admin />
            </>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/manage_users"
        element={
          isAuthenticated && userDetails?.role_id === 3 ? (
          <>
            <div className="logout-container">
            <HomeButton isAuthenticated={isAuthenticated} userDetails={userDetails} />
            </div>
            <div className="institution-page-container">
              <Manage_Users />
            </div>
          </>
        ) : (
          <Navigate to="/" replace />
        )
      }
      />
      <Route
        path="/register_user"
        element={
          isAuthenticated && userDetails?.role_id === 3 ? (
          <>
            <div className="logout-container">
            <HomeButton isAuthenticated={isAuthenticated} userDetails={userDetails} />
            </div>
            <div className="institution-page-container">
              <Register_User />
            </div>
          </>
        ) : (
          <Navigate to="/" replace />
        )
      }
      />
      <Route
        path="/change_password"
        element={
          isAuthenticated && userDetails?.role_id === 3 ? (
          <>
            <div className="logout-container">
            <HomeButton isAuthenticated={isAuthenticated} userDetails={userDetails} />
            </div>
            <div className="institution-page-container">
              <Change_Password />
            </div>
          </>
        ) : (
          <Navigate to="/" replace />
        )
      }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
