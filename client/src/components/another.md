import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MdError } from 'react-icons/md';
import { motion } from 'framer-motion';
import { auth, database } from '../../firebaseConfig';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import Logo from '../assets/ESHOP.png';

function Signup() {
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
const [loading, setLoading] = useState(false);

    const [isEmailWrong, setIsEmailWrong] = useState(false);
    const [isPassWrong, setIsPassWrong] = useState(false);
    const [isNameWrong, setIsNameWrong] = useState(false);

    const navigate = useNavigate();

    const handleNameChange = (e) => {
        setName(e.target.value);
        if (isNameWrong) setIsNameWrong(false);
    };

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        if (isEmailWrong) setIsEmailWrong(false);
        if (error) setError('');
    };

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
        if (isPassWrong) setIsPassWrong(false);
    };

    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const emailValid = email && /\S+@\S+\.\S+/.test(email);
        const passwordValid = password.length >= 6;
        const nameValid = !!name;

        setIsEmailWrong(!emailValid);
        setIsPassWrong(!passwordValid);
        setIsNameWrong(!nameValid);

        if (!emailValid || !passwordValid || !nameValid) {
            setLoading(false);
            return;
        }

        try {
            // ✅ Create user
            const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredentials.user;

            // ✅ Update Firebase Auth profile
            await updateProfile(user, { displayName: name });

            // ✅ Save basic info to Firestore
            await setDoc(doc(database, "users", user.uid), {
                name,
                email,
                createdAt: new Date().toISOString(),
            });

            navigate('/'); // ✅ go to homepage after signup
        } catch (err) {
            console.error(err);
            if (err.code === 'auth/email-already-in-use') {
                setError('This email is already in use.');
            } else {
                setError('Failed to create account. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    const pageVariants = {
        initial: { opacity: 0, x: "100vw" },
        in: { opacity: 1, x: 0 },
        out: { opacity: 0, x: "-100vw" }
    };

    const emailErrorClasses = isEmailWrong
        ? 'border-red-600 ring-1 ring-red-600'
        : 'border-gray-300 focus:ring-[#3199a9]';
    const passErrorClasses = isPassWrong
        ? 'border-red-600 ring-1 ring-red-600'
        : 'border-gray-300 focus:ring-[#3199a9]';
    const nameErrorClasses = isNameWrong
        ? 'border-red-600 ring-1 ring-red-600'
        : 'border-gray-300 focus:ring-[#3199a9]';

    return (
        <motion.div
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={{ type: 'tween', ease: 'anticipate', duration: 0.5 }}
            className="flex flex-col items-center min-h-screen justify-center py-12 px-4 bg-gray-100 overflow-hidden"
        >
            <div className='max-w-xl bg-white rounded-xl px-6 sm:px-12 pb-10 pt-0 shadow-lg flex flex-col items-center w-full'>
                <img src={Logo} alt="E-Shop" className="w-30 h-30 mb-2" />
                <form onSubmit={handleSignup} noValidate className="w-full">
                    <h1 className='font-[700] text-[rgb(34,56,96)] text-3xl sm:text-4xl pb-3 text-center'>Create account</h1>
                    <div className='flex flex-col gap-3'>

                        {/* Name */}
                        <p className='font-semibold text-[17px] text-gray-700'>Your name</p>
                        <input
                            type="text"
                            value={name}
                            onChange={handleNameChange}
                            placeholder='First and last name'
                            className={`w-full px-3 py-1.5 border-2 rounded-lg bg-gray-100 ${nameErrorClasses}`}
                        />
                        {isNameWrong && (
                            <p className="text-sm text-red-600 -mt-1 flex">
                                <MdError className="w-5 h-5 mr-1" />
                                Please enter your name.
                            </p>
                        )}

                        {/* Email */}
                        <p className='font-semibold text-[17px] text-gray-700'>Enter your email</p>
                        <input
                            type="email"
                            value={email}
                            onChange={handleEmailChange}
                            placeholder='you@example.com'
                            className={`w-full px-3 py-1.5 border-2 rounded-lg bg-gray-100 ${emailErrorClasses}`}
                        />
                        {isEmailWrong && (
                            <p className="text-sm text-red-600 -mt-1 flex">
                                <MdError className="w-5 h-5 mr-1" />
                                Please enter a valid email.
                            </p>
                        )}

                        {/* Password */}
                        <p className='font-semibold text-[17px] text-gray-700'>Password</p>
                        <input
                            type="password"
                            value={password}
                            onChange={handlePasswordChange}
                            placeholder='At least 6 characters'
                            className={`w-full px-3 py-1.5 border-2 rounded-lg bg-gray-100 ${passErrorClasses}`}
                        />
                        {isPassWrong && (
                            <p className="text-sm text-red-600 -mt-1 flex">
                                <MdError className="w-5 h-5 mr-1" />
                                Password must be at least 6 characters.
                            </p>
                        )}

                        {/* Firebase Error */}
                        {error && (
                            <p className="text-red-600 text-center text-sm -mb-1 flex items-center justify-center">
                                <MdError className="w-5 h-5 mr-1 shrink-0" />
                                {error}
                            </p>
                        )}

                        {/* Submit */}
                        <div className='flex flex-col justify-center items-center gap-3 pt-2'>
                            <button type='submit' disabled={loading} className='w-full sm:w-1/2 font-[600] text-[18px] text-white bg-[#3199a9] hover:bg-[#298492] cursor-pointer rounded-2xl py-1.5 disabled:opacity-50 disabled:cursor-not-allowed'>
                                {loading ? 'Creating...' : 'Create Account'}
                            </button>
                            <hr className="w-full border-[1px] border-gray-200" />
                            <p className='text-[13px] font-semibold text-gray-500 text-center'>
                                By continuing, you agree to <span className='text-[#298492]'>EShop's</span> Conditions of Use and Privacy Notice.
                            </p>
                            <p className='font-semibold text-gray-500 text-center'>
                                Already a customer?{' '}
                                <Link to="/login" className='text-[#298492] hover:underline'>Sign in instead</Link>
                            </p>
                        </div>
                    </div>
                </form>
            </div>
        </motion.div>
    );

}

export default Signup;
