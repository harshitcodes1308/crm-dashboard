'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, Building, Eye, EyeOff, Loader2 } from 'lucide-react';
import { trpc } from '@/lib/trpc';

export default function LoginPage() {
    const router = useRouter();
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        companyName: '',
    });

    const signup = trpc.auth.signup.useMutation({
        onSuccess: async (data) => {
            // After signup, sign in with credentials
            const result = await signIn('credentials', {
                email: formData.email,
                password: formData.password,
                redirect: false,
            });

            if (result?.ok) {
                // Set auth cookie
                document.cookie = `auth_token=${data.token}; path=/; max-age=${7 * 24 * 60 * 60}`;
                router.push('/');
                router.refresh();
            }
        },
        onError: (err) => {
            setError(err.message);
            setIsLoading(false);
        },
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        if (isLogin) {
            const result = await signIn('credentials', {
                email: formData.email,
                password: formData.password,
                redirect: false,
            });

            if (result?.error) {
                setError('Invalid email or password');
                setIsLoading(false);
            } else if (result?.ok) {
                router.push('/');
                router.refresh();
            }
        } else {
            signup.mutate({
                email: formData.email,
                password: formData.password,
                name: formData.name,
                companyName: formData.companyName,
            });
        }
    };

    const handleGoogleSignIn = () => {
        setIsLoading(true);
        signIn('google', { callbackUrl: '/' });
    };

    return (
        <div style={{
            width: '100%',
            maxWidth: 440,
            padding: 40,
        }}>
            {/* Logo */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                marginBottom: 48,
            }}>
                <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: 'linear-gradient(135deg, #D4A853, #A67B22)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 32px rgba(212, 168, 83, 0.3)',
                }}>
                    <span style={{
                        fontSize: 24,
                        fontWeight: 800,
                        color: '#000',
                    }}>W</span>
                </div>
                <span style={{
                    fontSize: 32,
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #D4A853, #F5D799)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.5px',
                }}>Weekli</span>
            </div>

            {/* Card */}
            <div style={{
                background: 'rgba(20, 20, 20, 0.8)',
                backdropFilter: 'blur(20px)',
                borderRadius: 24,
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: 32,
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            }}>
                <h1 style={{
                    fontSize: 24,
                    fontWeight: 600,
                    color: '#FFF',
                    marginBottom: 8,
                    textAlign: 'center',
                }}>
                    {isLogin ? 'Welcome back' : 'Create your account'}
                </h1>
                <p style={{
                    fontSize: 14,
                    color: '#888',
                    textAlign: 'center',
                    marginBottom: 32,
                }}>
                    {isLogin
                        ? 'Sign in to continue to your CRM'
                        : 'Start managing your sales pipeline'}
                </p>

                {/* Google Sign In */}
                <button
                    onClick={handleGoogleSignIn}
                    disabled={isLoading}
                    style={{
                        width: '100%',
                        padding: '14px 20px',
                        borderRadius: 12,
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#FFF',
                        fontSize: 14,
                        fontWeight: 500,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 12,
                        marginBottom: 24,
                        transition: 'all 0.2s',
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continue with Google
                </button>

                {/* Divider */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    marginBottom: 24,
                }}>
                    <div style={{ flex: 1, height: 1, background: 'rgba(255, 255, 255, 0.1)' }} />
                    <span style={{ fontSize: 12, color: '#666', textTransform: 'uppercase', letterSpacing: 1 }}>or</span>
                    <div style={{ flex: 1, height: 1, background: 'rgba(255, 255, 255, 0.1)' }} />
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <>
                            <div style={{ marginBottom: 16 }}>
                                <label style={{
                                    display: 'block',
                                    color: '#888',
                                    fontSize: 12,
                                    marginBottom: 8,
                                    textTransform: 'uppercase',
                                    letterSpacing: 1,
                                }}>Full Name</label>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12,
                                    padding: '12px 16px',
                                    borderRadius: 10,
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                }}>
                                    <User style={{ width: 18, height: 18, color: '#666' }} />
                                    <input
                                        type="text"
                                        required={!isLogin}
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder="John Doe"
                                        style={{
                                            flex: 1,
                                            background: 'transparent',
                                            border: 'none',
                                            outline: 'none',
                                            color: '#FFF',
                                            fontSize: 14,
                                        }}
                                    />
                                </div>
                            </div>
                            <div style={{ marginBottom: 16 }}>
                                <label style={{
                                    display: 'block',
                                    color: '#888',
                                    fontSize: 12,
                                    marginBottom: 8,
                                    textTransform: 'uppercase',
                                    letterSpacing: 1,
                                }}>Company Name</label>
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12,
                                    padding: '12px 16px',
                                    borderRadius: 10,
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                }}>
                                    <Building style={{ width: 18, height: 18, color: '#666' }} />
                                    <input
                                        type="text"
                                        required={!isLogin}
                                        value={formData.companyName}
                                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                        placeholder="Acme Inc."
                                        style={{
                                            flex: 1,
                                            background: 'transparent',
                                            border: 'none',
                                            outline: 'none',
                                            color: '#FFF',
                                            fontSize: 14,
                                        }}
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    <div style={{ marginBottom: 16 }}>
                        <label style={{
                            display: 'block',
                            color: '#888',
                            fontSize: 12,
                            marginBottom: 8,
                            textTransform: 'uppercase',
                            letterSpacing: 1,
                        }}>Email</label>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            padding: '12px 16px',
                            borderRadius: 10,
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                        }}>
                            <Mail style={{ width: 18, height: 18, color: '#666' }} />
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="you@company.com"
                                style={{
                                    flex: 1,
                                    background: 'transparent',
                                    border: 'none',
                                    outline: 'none',
                                    color: '#FFF',
                                    fontSize: 14,
                                }}
                            />
                        </div>
                    </div>

                    <div style={{ marginBottom: 24 }}>
                        <label style={{
                            display: 'block',
                            color: '#888',
                            fontSize: 12,
                            marginBottom: 8,
                            textTransform: 'uppercase',
                            letterSpacing: 1,
                        }}>Password</label>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            padding: '12px 16px',
                            borderRadius: 10,
                            background: 'rgba(255, 255, 255, 0.05)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                        }}>
                            <Lock style={{ width: 18, height: 18, color: '#666' }} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                required
                                minLength={8}
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                placeholder="••••••••"
                                style={{
                                    flex: 1,
                                    background: 'transparent',
                                    border: 'none',
                                    outline: 'none',
                                    color: '#FFF',
                                    fontSize: 14,
                                }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    color: '#666',
                                    padding: 0,
                                    display: 'flex',
                                }}
                            >
                                {showPassword ? (
                                    <EyeOff style={{ width: 18, height: 18 }} />
                                ) : (
                                    <Eye style={{ width: 18, height: 18 }} />
                                )}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div style={{
                            padding: '12px 16px',
                            borderRadius: 10,
                            background: 'rgba(248, 113, 113, 0.1)',
                            border: '1px solid rgba(248, 113, 113, 0.2)',
                            color: '#F87171',
                            fontSize: 13,
                            marginBottom: 16,
                        }}>
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        style={{
                            width: '100%',
                            padding: '14px 20px',
                            borderRadius: 12,
                            background: 'linear-gradient(135deg, #D4A853, #A67B22)',
                            border: 'none',
                            color: '#000',
                            fontSize: 14,
                            fontWeight: 600,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 8,
                            boxShadow: '0 4px 20px rgba(212, 168, 83, 0.3)',
                            opacity: isLoading ? 0.7 : 1,
                        }}
                    >
                        {isLoading && <Loader2 style={{ width: 18, height: 18, animation: 'spin 1s linear infinite' }} />}
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                {/* Toggle */}
                <p style={{
                    textAlign: 'center',
                    marginTop: 24,
                    fontSize: 14,
                    color: '#888',
                }}>
                    {isLogin ? "Don't have an account? " : 'Already have an account? '}
                    <button
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setError('');
                        }}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: '#D4A853',
                            cursor: 'pointer',
                            fontWeight: 500,
                            fontSize: 14,
                        }}
                    >
                        {isLogin ? 'Sign up' : 'Sign in'}
                    </button>
                </p>
            </div>

            {/* Footer */}
            <p style={{
                textAlign: 'center',
                marginTop: 32,
                fontSize: 13,
                color: '#666',
            }}>
                AI-Powered Sales CRM
            </p>

            <style jsx global>{`
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}
