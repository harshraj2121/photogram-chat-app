import React, { useContext, useState } from 'react';
import { Eye, EyeOff, CheckCircle } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const { setAuthUser } = useAuthContext()


  const isEmailValid = /\S+@\S+\.\S+/.test(formData.email);

    const handlesubmit = async (e) => {
      e.preventDefault();
      const res = await axios.post('http://localhost:3000/api/user/login', formData, {withCredentials: true});
      console.log(res.data);



      // Step A: LocalStorage mein save karo (Taaki refresh pe data rahe)
        localStorage.setItem("user-info", JSON.stringify(res.data)); 

        // Step B: State update karo (Taaki abhi ke abhi UI badal jaye)
        setAuthUser(res.data);



      if (await res.data._id) {
        navigate('/home');
      }
    }

  return (
    <div className="min-h-screen flex w-full bg-white">
      
      {/* LEFT SIDE: Brand/Visuals (Hidden on mobile, visible on Large screens) */}
      <div className="hidden lg:flex w-1/2 bg-blue-600 relative overflow-hidden items-center justify-center">
        {/* Background Pattern/Image Overlay */}
        <div className="absolute inset-0 bg-linear-to-br from-blue-600 to-indigo-900 opacity-90 z-10" />
        <img 
            src="https://images.unsplash.com/photo-1497294815431-9365093b7331?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
            alt="Office background" 
            className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Value Proposition Text */}
        <div className="relative z-20 text-white p-12 max-w-lg">
            <h1 className="text-5xl font-bold mb-6 tracking-tight">Welcome back.</h1>
            <p className="text-xl text-blue-100 font-light leading-relaxed">
                Connect with your team and continue your journey where you left off.
            </p>
        </div>
      </div>

      {/* RIGHT SIDE: The Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24">
        <div className="w-full max-w-md space-y-8">
          
          {/* Header */}
          <div className="text-left">
            <h2 className="text-3xl font-bold text-gray-900">Log In</h2>
            <p className="mt-2 text-gray-500">
              Don't have an account?{' '}
              <a href="/" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                Register
              </a>
            </p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={handlesubmit}>
            
            {/* Email Field with Floating Label */}
            <div className="relative group">
              <input
                id="email"
                name="email"
                type="email"
                required
                className="peer w-full h-14 px-4 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-transparent focus:outline-none focus:border-blue-600 focus:ring-0 transition-all bg-white"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
              <label
                htmlFor="email"
                className="absolute left-4 -top-2.5 bg-white px-1 text-sm text-gray-500 transition-all 
                           peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                           peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-blue-600"
              >
                Email Address
              </label>
              {/* Validation Icon */}
              {/* {email && (
                  <div className={`absolute right-4 top-4 transition-colors ${isEmailValid ? 'text-green-500' : 'text-gray-300'}`}>
                      <CheckCircle size={20} />
                  </div>
              )} */}
            </div>

            {/* Password Field */}
            <div className="relative group">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                className="peer w-full h-14 px-4 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-transparent focus:outline-none focus:border-blue-600 focus:ring-0 transition-all bg-white"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
              <label
                htmlFor="password"
                className="absolute left-4 -top-2.5 bg-white px-1 text-sm text-gray-500 transition-all 
                           peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                           peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-blue-600"
              >
                Password
              </label>
              
              {/* Show/Hide Toggle */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 focus:outline-none"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="flex items-center justify-end">
              <div className="text-sm">
                <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                  Forgot your password?
                </a>
              </div>
            </div>

            {/* Primary Action */}
            <button
              type="submit"
              className="w-full flex justify-center py-4 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform active:scale-[0.98]"
            >
              Log In
            </button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">OR</span>
              </div>
            </div>

            {/* Social Login */}
            <button
              type="button"
              className="w-full flex justify-center items-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
            >
              <svg className="h-5 w-5 mr-3" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Continue with Google
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;