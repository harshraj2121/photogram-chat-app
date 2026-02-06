import React, { useState } from 'react';
import { Eye, EyeOff, CheckCircle, ArrowRight } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    agreed: false
  });

  // Simple strength check logic for visual feedback
  const getPasswordStrength = (pass) => {
    if (pass.length === 0) return 0;
    if (pass.length < 6) return 1;
    if (pass.length < 10) return 2;
    return 3;
  };

  const handlesubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:3000/api/user/signup', formData, {withCredentials: true});
    console.log(res.data);

    // Step A: LocalStorage mein save karo (Taaki refresh pe data rahe)
    localStorage.setItem("user-info", JSON.stringify(data)); 
    // Step B: State update karo (Taaki abhi ke abhi UI badal jaye)
    setAuthUser(data);


    if (await res.data._id) {
      navigate('/home');
    }
  }

  const strength = getPasswordStrength(formData.password);

  return (
    <div className="min-h-screen flex w-full bg-white">
      
      {/* LEFT SIDE: Brand/Visuals - "Growth" Theme */}
      <div className="hidden lg:flex w-1/2 bg-green-600 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-linear-to-br from-green-600 to-teal-900 opacity-90 z-10" />
        <img 
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
            alt="Nature growth background" 
            className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 text-white p-12 max-w-lg">
            <h1 className="text-5xl font-bold mb-6 tracking-tight">Join Us.</h1>
            <p className="text-xl text-green-100 font-light leading-relaxed">
                Start building your future today. Create an account to unlock full access.
            </p>
        </div>
      </div>

      {/* RIGHT SIDE: The Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24">
        <div className="w-full max-w-md space-y-8">
          
          <div className="text-left">
            <h2 className="text-3xl font-bold text-gray-900">Create an account</h2>
            <p className="mt-2 text-gray-500">
              Already have an account?{' '}
              <a href="/login" className="font-medium text-green-600 hover:text-green-500 transition-colors">
                Log In
              </a>
            </p>
          </div>

          <form className="mt-8 space-y-6" onSubmit={handlesubmit}>
            
            {/* Full Name */}
            <div className="relative group">
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                className="peer w-full h-14 px-4 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-transparent focus:outline-none focus:border-green-600 focus:ring-0 transition-all bg-white"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              />
              <label
                htmlFor="fullName"
                className="absolute left-4 -top-2.5 bg-white px-1 text-sm text-gray-500 transition-all 
                           peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                           peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-green-600"
              >
                Full Name
              </label>
            </div>

            {/* Email Address */}
            <div className="relative group">
              <input
                id="email"
                name="email"
                type="email"
                required
                className="peer w-full h-14 px-4 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-transparent focus:outline-none focus:border-green-600 focus:ring-0 transition-all bg-white"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
              <label
                htmlFor="email"
                className="absolute left-4 -top-2.5 bg-white px-1 text-sm text-gray-500 transition-all 
                           peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                           peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-green-600"
              >
                Email Address
              </label>
            </div>

            {/* Password Field with Strength Meter */}
            <div className="relative group">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                className="peer w-full h-14 px-4 border-2 border-gray-200 rounded-lg text-gray-900 placeholder-transparent focus:outline-none focus:border-green-600 focus:ring-0 transition-all bg-white"
                placeholder="Create Password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
              <label
                htmlFor="password"
                className="absolute left-4 -top-2.5 bg-white px-1 text-sm text-gray-500 transition-all 
                           peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                           peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-green-600"
              >
                Create Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 focus:outline-none"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {/* Password Strength Indicator (Senior UX Detail) */}
            {formData.password && (
                <div className="flex gap-1 h-1 mt-1 px-1">
                    <div className={`h-full rounded flex-1 transition-all duration-300 ${strength >= 1 ? 'bg-red-500' : 'bg-gray-200'}`} />
                    <div className={`h-full rounded flex-1 transition-all duration-300 ${strength >= 2 ? 'bg-yellow-500' : 'bg-gray-200'}`} />
                    <div className={`h-full rounded flex-1 transition-all duration-300 ${strength >= 3 ? 'bg-green-500' : 'bg-gray-200'}`} />
                </div>
            )}

            {/* Terms Checkbox */}
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  checked={formData.agreed}
                  onChange={(e) => setFormData({...formData, agreed: e.target.checked})}
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded cursor-pointer"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="terms" className="font-medium text-gray-700 cursor-pointer select-none">
                  I agree to the <a href="#" className="text-green-600 hover:text-green-500">Terms and Conditions</a>
                </label>
              </div>
            </div>

            {/* Primary Action */}
            <button
              type="submit"
              disabled={!formData.agreed}
              className={`w-full flex justify-center py-4 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white transition-all transform 
                ${formData.agreed 
                    ? 'bg-green-600 hover:bg-green-700 active:scale-[0.98] cursor-pointer' 
                    : 'bg-green-300 cursor-not-allowed'}`}
            >
              Create Account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;