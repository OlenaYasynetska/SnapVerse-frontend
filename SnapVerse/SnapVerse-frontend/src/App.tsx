import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Welcome from './pages/Welcome/Welcome';
import Login from './pages/Login/Login';
import Signup from './pages/Signup/Signup';
import Main from './pages/Main/Main';
import Profile from './pages/Profile/Profile';
import Messages from './pages/Messages/Messages';
import Interest from './pages/Interest/Interest';
import AddPost from './pages/AddPost/AddPost';
import EditPost from './pages/EditPost/EditPost';
import EditProfile from './pages/EditProfile/EditProfile';
import NotFound from './pages/NotFound/NotFound';
import Reset from './pages/Reset/Reset';
import './App.css';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/signup-error" element={<Signup />} />
            <Route path="/reset" element={<Reset />} />
            <Route path="/404" element={<NotFound />} />

            {/* Public Routes */}
            <Route path="/" element={<Welcome />} />
            
            {/* Protected Routes */}
            <Route path="/main" element={<Main />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/:userId" element={<Profile />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/interest" element={<Interest />} />
            <Route path="/search" element={<Main />} />
            <Route path="/notifications" element={<Main />} />
            <Route path="/add-post" element={<AddPost />} />
            <Route path="/edit-post/:id" element={<EditPost />} />
            <Route path="/post/:id" element={<EditPost />} />
            <Route path="/edit-profile" element={<EditProfile />} />
            <Route path="/my-profile" element={<Profile />} />
            <Route path="/other-profile" element={<Profile />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;

