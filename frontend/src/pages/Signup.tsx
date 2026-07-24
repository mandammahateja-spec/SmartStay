import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { useSignup } from '../hooks/useAuth';

const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type SignupFormData = z.infer<typeof signupSchema>;

export default function Signup() {
  const { register, handleSubmit, formState: { errors } } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  });

  const signupMutation = useSignup();

  const onSubmit = (data: SignupFormData) => {
    signupMutation.mutate({
      name: data.name,
      email: data.email,
      password: data.password,
    });
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="glass max-w-md w-full p-8 rounded-2xl space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-display font-bold text-white">Create Account</h2>
          <p className="text-dark-300 text-sm mt-2">Join SmartStay for luxury stay reservations</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-1">Full Name</label>
            <input
              {...register('name')}
              type="text"
              placeholder="John Doe"
              className="w-full bg-dark-900 border border-white/10 rounded-xl p-3 text-white focus:border-brand-400 focus:outline-none"
            />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-300 mb-1">Email Address</label>
            <input
              {...register('email')}
              type="email"
              placeholder="john@example.com"
              className="w-full bg-dark-900 border border-white/10 rounded-xl p-3 text-white focus:border-brand-400 focus:outline-none"
            />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-300 mb-1">Password</label>
            <input
              {...register('password')}
              type="password"
              placeholder="••••••••"
              className="w-full bg-dark-900 border border-white/10 rounded-xl p-3 text-white focus:border-brand-400 focus:outline-none"
            />
            {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-300 mb-1">Confirm Password</label>
            <input
              {...register('confirmPassword')}
              type="password"
              placeholder="••••••••"
              className="w-full bg-dark-900 border border-white/10 rounded-xl p-3 text-white focus:border-brand-400 focus:outline-none"
            />
            {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword.message}</p>}
          </div>

          <button
            type="submit"
            disabled={signupMutation.isPending}
            className="w-full bg-gradient-to-r from-brand-500 to-brand-400 hover:from-brand-600 hover:to-brand-500 text-dark-950 font-semibold py-3 rounded-xl transition shadow-glow mt-6 disabled:opacity-50"
          >
            {signupMutation.isPending ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="text-center text-sm text-dark-400 pt-4">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-400 hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}