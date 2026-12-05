import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../stores';
import { loginThunk } from '../stores/slices/authSlice';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Card, { CardBody, CardHeader } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { isValidMobile, sanitizeMobile } from '../utils/validation';

export default function Login() {
	const dispatch = useAppDispatch();
	const auth = useAppSelector(s => s.auth);
	const [phone, setPhone] = useState('');
	const [password, setPassword] = useState('');
	const [formError, setFormError] = useState<string | null>(null);
	const navigate = useNavigate();
	const location = useLocation();
	const from = (location.state as any)?.from?.pathname || '/';

	if (auth.accessToken) {
		return <Navigate to={from} replace />;
	}

	const onSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!isValidMobile(phone)) {
			setFormError('Enter a valid 10-digit mobile number');
			return;
		}
		setFormError(null);
		const res = await dispatch(loginThunk({ phone, password }));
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
						<Input placeholder="Mobile Number" type="tel" inputMode="numeric" autoComplete="tel" value={phone} onChange={e => setPhone(sanitizeMobile(e.target.value))} />
						<Input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
						<Button className="w-full" disabled={auth.loading}>{auth.loading ? 'Logging in...' : 'Login'}</Button>
						{(formError || auth.error) && <p className="text-red-600 text-sm">{formError || auth.error}</p>}
						<p className="text-sm text-gray-600 text-center">
							New here? <Link to="/register" className="text-blue-600 hover:underline">Create an account</Link>
						</p>
					</form>
				</CardBody>
			</Card>
		</div>
	);
}
