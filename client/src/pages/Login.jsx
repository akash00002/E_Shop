import { useState } from 'react';
import Logo from '../assets/ESHOP.png';
import { MdError } from "react-icons/md";
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebaseConfig';
import LoginInput from '../components/LoginInput';
import FormError from '../components/FormError';

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [emailSubmitted, setEmailSubmitted] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [direction, setDirection] = useState(1); // 👈 +1 for forward, -1 for backward

    const [isEmailWrong, setIsEmailWrong] = useState(false);
    const [isPassWrong, setIsPassWrong] = useState(false);

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        if (isEmailWrong) setIsEmailWrong(false);
    };

    const handlePassChange = (e) => {
        setPassword(e.target.value);
        if (isPassWrong) setIsPassWrong(false);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        if (!emailSubmitted) {
            if (!email || !/\S+@\S+\.\S+/.test(email)) {
                setIsEmailWrong(true);
                return;
            }
            setDirection(1); // Move left (forward)
            setEmailSubmitted(true);
            return;
        }

        if (password.length < 6) {
            setIsPassWrong(true);
            return;
        }

        try {
            setLoading(true);
            await signInWithEmailAndPassword(auth, email, password);
            navigate('/');
        } catch (err) {
            console.error(err);
            if (err.code === 'auth/user-not-found') {
                setError('No user found with this email.');
            } else if (err.code === 'auth/wrong-password') {
                setError('Incorrect password.');
            } else {
                setError('Failed to login. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleChangeEmail = () => {
        setDirection(-1); // Move right (backward)
        setEmailSubmitted(false);
        setIsPassWrong(false);
    };


    return (
        <div className="relative flex flex-col items-center min-h-screen justify-center py-12 px-4 bg-gray-100">
            <motion.div
                initial={{ opacity: 0, filter: "blur(10px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(10px)" }}
                transition={{ duration: 0.3 }}
            >
                <div className='max-w-xl bg-white rounded-xl px-12 pb-10 pt-0 shadow-lg flex flex-col items-center'>
                    <img src={Logo} alt="E-Shop" className="w-30 h-30" />
                    <form onSubmit={handleLogin} noValidate>
                        <h1 className='font-[600] text-[rgb(34,56,96)] text-4xl pb-3'>
                            Sign in or create account
                        </h1>

                        <LoginInput
                            email={email}
                            password={password}
                            handleEmailChange={handleEmailChange}
                            handlePassChange={handlePassChange}
                            handleChangeEmail={handleChangeEmail}
                            isEmailWrong={isEmailWrong}
                            isPassWrong={isPassWrong}
                            emailSubmitted={emailSubmitted}
                            direction={direction}
                        />

                        <FormError message={error} center />

                        <div className='flex flex-col justify-center items-center gap-3 pt-2 tracking-normal'>
                            <button
                                type='submit'
                                disabled={loading}
                                className='w-1/2 font-[600] text-[18px] text-white bg-[#3199a9] hover:bg-[#298492] rounded-2xl py-1.5 disabled:opacity-70 hover:cursor-pointer '
                            >
                                {loading ? 'Signing in...' : 'Continue'}
                            </button>
                            <hr className="w-full border-[1px] border-gray-200" />
                            <p className='text-[13px] font-semibold text-gray-500'>
                                By continuing, you agree to <span className='text-[#298492]'>EShop's</span> Conditions of Use and Privacy Notice.
                            </p>
                            <p className='font-semibold text-gray-500 text-center '>
                                New to EShop?{' '}
                                <Link to="/signup" className='text-[#298492] hover:cursor-pointer hover:underline'>
                                    Create Account
                                </Link>
                            </p>
                        </div>

                    </form>
                </div>
            </motion.div >
        </div >
    );
}

export default Login;
