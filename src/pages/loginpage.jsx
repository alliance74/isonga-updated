import React, { useState } from 'react';
import { Eye, EyeOff, X } from 'lucide-react';

const SignupComponent = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (e) => {
    setFormData(prev => ({
      ...prev,
      agreeToTerms: e.target.checked
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("❌ Passwords do not match. Please try again.");
      return;
    }

    if (!formData.agreeToTerms) {
      alert("⚠️ Please agree to the terms and conditions.");
      return;
    }

    alert("✅ Account created successfully!");
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="text-gray-500 text-sm mb-6">SIGNUP</div>

      <div className="flex bg-white rounded-3xl shadow-2xl overflow-hidden max-w-6xl mx-auto">
        {/* Left Panel */}
        <div className="w-1/2 bg-gradient-to-br from-blue-500 to-blue-600 p-12 flex flex-col justify-center relative">
          <div className="absolute top-8 left-8">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-blue-600 font-bold text-lg">D</span>
              </div>
              <span className="font-bold text-lg">DNGA</span>
            </div>
          </div>

          <div className="text-white text-center">
            <h1 className="text-4xl font-bold mb-6">Welcome Admin!</h1>
            <p className="text-blue-100 mb-12 max-w-md mx-auto leading-relaxed">
              Sign up to continue your journey with seamless interactions that help
              you explore limitless possibilities in sports growth.
            </p>
          </div>

          <div className="relative mx-auto">
            <img 
              src="./images/image.png" 
              alt="Sports" 
              className="w-80 h-64 object-contain"
            />
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-1/2 p-12 flex flex-col justify-center relative">
          <button className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition">
            <X className="w-6 h-6" />
          </button>

          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
              <div className="w-8 h-8 bg-white rounded-full"></div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Create account</h2>
            <p className="text-gray-600">Fill your information below</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input
                name="firstName"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleInputChange}
                required
                className="w-full h-12 px-4 border border-gray-200 rounded-lg"
              />
              <input
                name="lastName"
                placeholder="Last name"
                value={formData.lastName}
                onChange={handleInputChange}
                required
                className="w-full h-12 px-4 border border-gray-200 rounded-lg"
              />
            </div>

            <input
              name="email"
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full h-12 px-4 border border-gray-200 rounded-lg"
            />

            <input
              name="phone"
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
              className="w-full h-12 px-4 border border-gray-200 rounded-lg"
            />

            <div className="relative">
              <input
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="w-full h-12 px-4 pr-10 border border-gray-200 rounded-lg"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>

            <input
              name="confirmPassword"
              type="password"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              required
              className="w-full h-12 px-4 border border-gray-200 rounded-lg"
            />

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="terms"
                checked={formData.agreeToTerms}
                onChange={handleCheckboxChange}
              />
              <label htmlFor="terms" className="text-sm text-gray-600">
                I agree to the <a href="#" className="text-blue-600 underline">terms & policy</a>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <button
                type="submit"
                className="h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
              >
                Sign up
              </button>
              <button
                type="button"
                className="h-12 border border-gray-300 rounded-lg text-gray-700"
              >
                Sign up with Google
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600 mb-4">
              Already have an account?{" "}
              <a href="#" className="text-blue-600 underline">Sign in</a>
            </p>

            <div className="flex justify-center items-center space-x-4 text-sm text-gray-500">
              <span>Available on:</span>
              <div className="flex space-x-2">
                <div className="w-8 h-8 bg-black rounded flex items-center justify-center text-white text-xs">📱</div>
                <div className="w-8 h-8 bg-black rounded flex items-center justify-center text-white text-xs">▶</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupComponent;
