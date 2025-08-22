import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../stores';
import { loginThunk } from '../stores/slices/authSlice';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import Card, { CardBody, CardHeader } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function Login() {
	const dispatch = useAppDispatch();
	const auth = useAppSelector(s => s.auth);
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const navigate = useNavigate();
	const location = useLocation();
	const from = (location.state as any)?.from?.pathname || '/';

	if (auth.accessToken) {
		return <Navigate to={from} replace />;
	}

	const onSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		const res = await dispatch(loginThunk({ email, password }));
		if ((res as any).type?.endsWith('fulfilled')) {
			navigate(from, { replace: true });
		}
	};

	return (
		<div className="min-h-[70vh] flex items-center justify-center">
			<Card>
				<CardHeader>Login</CardHeader>
				<CardBody>
					<form onSubmit={onSubmit} className="w-80 space-y-3">
						<Input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
						<Input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
						<Button className="w-full" disabled={auth.loading}>{auth.loading ? 'Logging in...' : 'Login'}</Button>
						{auth.error && <p className="text-red-600 text-sm">{auth.error}</p>}
					</form>
				</CardBody>
			</Card>
		</div>
	);
}


