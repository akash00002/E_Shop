import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MdError } from 'react-icons/md';
import Input from '../components/Input';
import FormError from '../components/FormError';

import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { ref, set } from 'firebase/database';
import { auth, database } from '../config/firebaseConfig'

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
            console.error(err);
            if (err.code === 'auth/email-already-in-use') {
                setError('This email is already in use.');
            } else {
                setError('Failed to create account. Please try again.');
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex flex-col items-center min-h-screen justify-center py-12 px-4 bg-gray-100">
            <div className='max-w-xl bg-white rounded-xl border px-12 pb-10 pt-0 shadow-lg border-none flex flex-col items-center'>
                <img src={Logo} alt="E-Shop" className="w-30 h-30" />
                <form onSubmit={handleSignup} noValidate>
                    <h1 className='font-[700] text-[rgb(34,56,96)] text-4xl pb-3'>Create account</h1>
                    <div className='flex flex-col gap-3'>
                        <Input
                            label="Your name"
                            type="text"
                            id="name"
                            value={name}
                            onChange={handleNameChange}
                            placeholder="First and last name"
                            showError={isNameWrong}
                            errorMessage="Please enter your name."
                        />

                        <Input
                            label="Enter your email"
                            type="email"
                            id="email"
                            value={email}
                            onChange={handleEmailChange}
                            placeholder="you@example.com"
                            showError={isEmailWrong}
                            errorMessage="Please enter a valid email."
                        />

                        <Input
                            label="Password"
                            type="password"
                            id="password"
                            value={password}
                            onChange={handlePasswordChange}
                            placeholder="At least 6 characters"
                            showError={isPassWrong}
                            errorMessage="Password must be at least 6 characters."
                        />

                        <div className='flex flex-col justify-center items-center gap-3 pt-2 tracking-normal'>
                            <button type='submit' disabled={loading} className='w-1/2 font-[600] text-[18px] text-white bg-[#3199a9] hover:bg-[#298492] cursor-pointer rounded-2xl py-1.5'>
                                {loading ? 'Creating...' : 'Create Account'}
                            </button>
                            <FormError message={error} center={false} />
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
