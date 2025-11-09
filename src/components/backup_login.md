import { useState } from 'react';
import Logo from '../assets/ESHOP.png';
import { MdError } from "react-icons/md";
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

function Login() {
const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [emailSubmitted, setEmailSubmitted] = useState(false);

    const [isEmailWrong, setIsEmailWrong] = useState(false);
    const [isPassWrong, setIsPassWrong] = useState(false);

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        if (isEmailWrong) {
            setIsEmailWrong(false);
        }
    }

    const handlePassChange = (e) => {
        setPassword(e.target.value);
        if (isPassWrong) {
            setIsPassWrong(false);
        }
    }

    const isEmailInvalid = isEmailWrong && (!email || !/\S+@\S+\.\S+/.test(email));
    const isPasswordInvalid = isPassWrong && password.length < 6;

    // This handleSubmit logic already supports your goal
    const handleSubmit = (e) => {
        e.preventDefault();

        // Step 1: Validate Email
        if (!emailSubmitted) {
            const emailValid = email && /\S+@\S+\.\S+/.test(email);
            if (emailValid) {
                setEmailSubmitted(true); // Move to password step
                setIsEmailWrong(false);
            } else {
                setIsEmailWrong(true);
            }
            return;
        }

        // Step 2: Validate Password
        const passwordValid = password.length >= 6;
        setIsPassWrong(!passwordValid);

        if (passwordValid) {
            console.log('Form is valid. Submitting with:', { email, password });
            // navigate('/home'); // Go to next page
        }
    }

    const pageVariants = {
        initial: { opacity: 0, filter: "blur(10px)" },
        in: { opacity: 1, filter: "blur(0px)" },
        out: { opacity: 0, filter: "blur(10px)" }
    };

    // --- 1. FIXED: Created separate error classes for each input ---
    const emailErrorClasses = isEmailInvalid ? 'border-red-600 ring-1 ring-red-600' : 'border-[#3199a9] focus:ring-[#3199a9]';
    const passErrorClasses = isPasswordInvalid ? 'border-red-600 ring-1 ring-red-600' : 'border-[#3199a9] focus:ring-[#3199a9]';

    return (
        <div className="flex flex-col items-center min-h-screen justify-center py-12 px-4 bg-gray-100">
            <motion.div
                initial="initial"
                animate="in"
                exit="out"
                variants={pageVariants}
                transition={{ type: 'tween', ease: 'easeInOut', duration: 0.2 }}
            >
                <div className='max-w-xl bg-white rounded-xl border px-12 pb-10 pt-0 shadow-lg border-none flex flex-col items-center'>
                    <img src={Logo} alt="E-Shop" className="w-30 h-30" />
                    <form onSubmit={handleSubmit} noValidate>
                        <h1 className='font-[600] text-[rgb(34,56,96)] text-4xl pb-3'>Sign in or create account</h1>
                        <div className='flex flex-col gap-3'>

                            {/* --- 2. SHOW EMAIL INPUT (If email NOT submitted) --- */}
                            {!emailSubmitted && (
                                <>
                                    <p className='font-semibold text-[17px] text-gray-700'>Enter your email</p>
                                    <input
                                        type="email"
                                        id='email'
                                        value={email}
                                        onChange={handleEmailChange}
                                        placeholder='you@example.com'
                                        className={`w-full font-normal px-3 py-1.5 border-2 rounded-lg focus:outline-none focus:ring-2 ${emailErrorClasses}
                                            transition-colors duration-200
                                        `}
                                    />
                                    {isEmailInvalid && (
                                        <p className="text-sm text-red-600 -mt-1 flex">
                                            <MdError className="w-5 h-5 mr-1" />
                                            Please enter a valid email.
                                        </p>
                                    )}
                                </>
                            )}

                            {/* --- 3. SHOW PASSWORD INPUT (If email IS submitted) --- */}
                            {emailSubmitted && (
                                <>
                                    {/* Added this block so user can see email and go back */}
                                    <div className="flex justify-between items-center bg-gray-100 p-2 rounded-lg">
                                        <p className="text-sm text-gray-700 font-medium">{email}</p>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setEmailSubmitted(false);
                                                setIsPassWrong(false);
                                            }}
                                            className="text-sm text-[#3199a9] hover:underline font-semibold"
                                        >
                                            Change
                                        </button>
                                    </div>

                                    <p className='font-semibold text-[17px] text-gray-700'>Enter your password</p>
                                    <input
                                        type="password"
                                        id='password'
                                        value={password}
                                        onChange={handlePassChange}
                                        placeholder='Atleast 6 character'
                                        // --- 4. FIXED: Used correct password error class ---
                                        className={`w-full font-normal px-3 py-1.5 border-2 rounded-lg focus:outline-none focus:ring-2 ${passErrorClasses}
                                            transition-colors duration-200
                                        `}
                                    />
                                    {isPasswordInvalid && (
                                        <p className="text-sm text-red-600 -mt-1 flex">
                                            <MdError className="w-5 h-5 mr-1" />
                                            Password must be at least 6 characters.
                                        </p>
                                    )}
                                </>
                            )}

                            {/* --- This section is always visible --- */}
                            <div className='flex flex-col justify-center items-center gap-3 pt-2'>
                                <button type='submit' className='w-1/2 font-[600] text-[18px] text-white bg-[#3199a9] hover:bg-[#298492] cursor-pointer rounded-2xl py-1.5'>
                                    Continue
                                </button>
                                <hr className="w-full border-[1px] border-gray-200" />
                                <p className='text-[13px] font-semibold text-gray-500'>By continuing, you agree to <span className='text-[#298492]'>EShop's</span> Conditions of Use and Privacy Notice.</p>
                                <p className='font-semibold text-gray-500 text-center hover:cursor-pointer group'>
                                    New to EShop?{' '}
                                    <Link to="/signup" className='text-[#298492] group-hover:underline'>
                                        Create Account
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </form>
                </div>
            </motion.div>
        </div>
    );

}

export default Login;
