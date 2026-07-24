import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useLogin } from '../hooks/useAuth';
import toast from 'react-hot-toast';

const schema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type FormData = z.infer<typeof schema>;

export default function Login() {
  const navigate = useNavigate();
  const loginMutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormData) => {
    loginMutation.mutate(data, {
      onSuccess: (res) => {
        const authData = res.data.data;
        toast.success(`Welcome back, ${authData.user.name}!`);
        if (authData.user.role === 'ADMIN') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      },
      onError: (err: any) => {
        const msg = err.response?.data?.message || err.message || 'Invalid email or password';
        toast.error(msg);
      },
    });
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4 py-16">
      <Card className="w-full max-w-md p-8 glass border border-white/10 shadow-glow">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-display font-bold text-white">Welcome Back</h2>
          <p className="text-dark-300 text-sm mt-2">Log in to manage your SmartStay reservations</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            label="Email Address"
            type="email"
            placeholder="admin@smartstay.com"
            {...register('email')}
            error={errors.email?.message}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            {...register('password')}
            error={errors.password?.message}
          />

          <Button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-brand-500 to-brand-400 text-dark-950 font-bold hover:from-brand-600 hover:to-brand-500 transition shadow-glow"
            isLoading={loginMutation.isPending}
          >
            Log In
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-sm text-dark-300">
          Don't have an account?{' '}
          <Link to="/signup" className="text-brand-400 font-semibold hover:underline">
            Sign up now
          </Link>
        </div>
      </Card>
    </div>
  );
}