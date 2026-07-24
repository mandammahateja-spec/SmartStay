import { useMutation } from '@tanstack/react-query';
import { authApi } from '../api/auth';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export function useLogin() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const navigate = useNavigate();
  
  return useMutation({
    mutationFn: (data: { email: string; password: string }) => authApi.login(data),
    onSuccess: (res) => {
      setAuth(res.data.data);
      toast.success('Welcome back!');
      const role = res.data.data.user.role;
      navigate(role === 'ADMIN' ? '/admin' : '/dashboard');
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || 'Login failed');
    },
  });
}

export function useSignup() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const navigate = useNavigate();
  
  return useMutation({
    mutationFn: (data: { name: string; email: string; password: string }) => authApi.signup(data),
    onSuccess: (res) => {
      setAuth(res.data.data);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || 'Signup failed');
    },
  });
}

export function useLogout() {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  
  return () => {
    logout();
    toast.success('Logged out');
    navigate('/');
  };
}