import React, { useState } from 'react';
import { useSignIn } from '../hooks/useSignIn';
import { IoFlash, IoLockClosedOutline, IoMailOutline } from 'react-icons/io5';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { mutate: signIn, isPending } = useSignIn();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    signIn({ email, password });
  };

  return (
    <div className='bg-bg-app flex min-h-screen flex-col items-center justify-center p-6'>
      <div className='bg-surface border-border-subtle w-full max-w-md space-y-6 rounded-2xl border p-8 shadow-sm'>
        {/* Logo and Headings */}
        <div className='space-y-2 text-center'>
          <div className='bg-brand-primary mb-1 inline-flex rounded-xl p-3 text-white shadow-xs'>
            <IoFlash className='text-3xl' />
          </div>
          <h2 className='text-text-main text-2xl font-black tracking-tight'>
            VoltShare Portal
          </h2>
          <p className='text-text-muted text-xs'>
            Authorized micro-grid manager credentials required
          </p>
        </div>

        {/* Form Elements */}
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label className='text-text-muted mb-1.5 block text-xs font-bold tracking-wider uppercase'>
              Email Address
            </label>
            <div className='relative'>
              <span className='text-text-muted absolute inset-y-0 left-0 flex items-center pl-3.5'>
                <IoMailOutline className='text-base' />
              </span>
              <input
                type='email'
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder='landlord@voltshare.com'
                className='bg-bg-app border-border-subtle text-text-main focus:outline-brand-primary w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm font-medium'
              />
            </div>
          </div>

          <div>
            <label className='text-text-muted mb-1.5 block text-xs font-bold tracking-wider uppercase'>
              Security Password
            </label>
            <div className='relative'>
              <span className='text-text-muted absolute inset-y-0 left-0 flex items-center pl-3.5'>
                <IoLockClosedOutline className='text-base' />
              </span>
              <input
                type='password'
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder='••••••••'
                className='bg-bg-app border-border-subtle text-text-main focus:outline-brand-primary w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm'
              />
            </div>
          </div>

          <button
            type='submit'
            disabled={isPending}
            className='bg-brand-primary mt-2 w-full cursor-pointer rounded-xl border border-sky-600 py-3 pt-2.5 text-sm font-bold text-white shadow-xs transition-all hover:bg-sky-600 active:scale-99 disabled:opacity-50'
          >
            {isPending ? 'Verifying Credentials...' : 'Sign In to Hub'}
          </button>
        </form>
      </div>
    </div>
  );
}
