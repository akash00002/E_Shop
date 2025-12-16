import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MdError } from 'react-icons/md';

import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { ref, set } from 'firebase/database';
import { auth, database } from '../../firebaseConfig';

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

    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');
        console.log("Auth instance:", auth.app?.options);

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
            const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredentials.user;

            await updateProfile(user, { displayName: name });

            await set(ref(database, `users/${user.uid}`), {
                name,
                email,
                createdAt: new Date().toISOString()
            });

            alert('Signup successful!');
            navigate('/login')
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }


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
        <div className="flex flex-col items-center min-h-screen justify-center py-12 px-4 bg-gray-100">
            <div className='max-w-xl bg-white rounded-xl border px-12 pb-10 pt-0 shadow-lg border-none flex flex-col items-center'>
                <img src={Logo} alt="E-Shop" className="w-30 h-30" />
                <form onSubmit={handleSignup} noValidate>
                    <h1 className='font-[700] text-[rgb(34,56,96)] text-4xl pb-3'>Create account</h1>
                    <div className='flex flex-col gap-3'>

                        <p className='font-semibold text-[17px] text-gray-700'>Your name</p>
                        <input
                            type="text"
                            id='name'
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder='First and last name'
                            className={`w-full font-normal px-3 py-1.5 border-2 rounded-lg bg-gray-100 focus:outline-[#3199a9] focus:ring-2 ${nameErrorClasses}`}
                        />
                        {isNameWrong && (
                            <p className="text-sm text-red-600 -mt-1 flex">
                                <MdError className="w-5 h-5 mr-1" />
                                Please enter your name.
                            </p>
                        )}

                        <p className='font-semibold text-[17px] text-gray-700'>Enter your email</p>
                        <input
                            type="email"
                            id='email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder='you@example.com'
                            className={`w-full font-normal px-3 py-1.5 border-2 rounded-lg focus:outline-[#3199a9] focus:ring-2 bg-gray-100 ${emailErrorClasses}
                                    transition-colors duration-200
                                `}
                        />
                        {isEmailWrong && (
                            <p className="text-sm text-red-600 -mt-1 flex">
                                <MdError className="w-5 h-5 mr-1" />
                                Please enter a valid email.
                            </p>
                        )}

                        <p className='font-semibold text-[17px] text-gray-700'>Password</p>
                        <input
                            type="password"
                            id='password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder='Atleast 6 character'
                            className={`w-full font-normal px-3 py-1.5 border-2 rounded-lg bg-gray-100 focus:outline-[#3199a9] focus:ring-2 ${passErrorClasses}`}
                        />
                        {isPassWrong && (
                            <p className="text-sm text-red-600 -mt-1 flex">
                                <MdError className="w-5 h-5 mr-1" />
                                Password must be at least 6 characters.
                            </p>
                        )}

                        <div className='flex flex-col justify-center items-center gap-3 pt-2'>
                            <button type='submit' disabled={loading} className='w-1/2 font-[600] text-[18px] text-white bg-[#3199a9] hover:bg-[#298492] cursor-pointer rounded-2xl py-1.5'>
                                {loading ? 'Creating...' : 'Create Account'}
                            </button>
                            {error && <p className="text-red-600 text-center text-sm mt-1">{error}</p>}
                            <hr className="w-full border-[1px] border-gray-200" />
                            <p className='text-[13px] font-semibold text-gray-500'>By continuing, you agree to <span className='text-[#298492]'>EShop's</span> Conditions of Use and Privacy Notice.</p>
                            <p className=' font-semibold justify-center hover:cursor-pointer group text-gray-500'>
                                Already a customer?{' '}
                                <Link to="/login" className=' text-[#298492] hover:underline'>Sign in instead</Link>
                            </p>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );

}

export default Signup;
