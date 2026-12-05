import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../stores';
import { registerThunk } from '../stores/slices/authSlice';
import Card, { CardBody, CardHeader } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { isValidMobile, sanitizeMobile } from '../utils/validation';

export default function Register() {
	const dispatch = useAppDispatch();
	const auth = useAppSelector(s => s.auth);
	const navigate = useNavigate();
	const [phone, setPhone] = useState('');
	const [password, setPassword] = useState('');
	const [formError, setFormError] = useState<string | null>(null);

	if (auth.accessToken) {
		return <Navigate to="/" replace />;
	}

	const onSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!isValidMobile(phone)) {
			setFormError('Enter a valid 10-digit mobile number');
			return;
		}
		if (password.length < 6) {
			setFormError('Password must be at least 6 characters');
			return;
		}
		setFormError(null);
		const res = await dispatch(registerThunk({ phone, password }));
		// registerThunk also logs the user in, so go straight into the app.
		if ((res as any).type?.endsWith('fulfilled')) {
			navigate('/', { replace: true });
		}
	};

	return (
		<div className="min-h-[70vh] flex items-center justify-center">
			<Card>
				<CardHeader>Create account</CardHeader>
				<CardBody>
					<form onSubmit={onSubmit} className="w-80 space-y-3">
						<Input placeholder="Mobile Number" type="tel" inputMode="numeric" autoComplete="tel" value={phone} onChange={e => setPhone(sanitizeMobile(e.target.value))} />
						<Input placeholder="Password" type="password" autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} />
						<Button className="w-full" disabled={auth.loading}>{auth.loading ? 'Creating account...' : 'Register'}</Button>
						{(formError || auth.error) && <p className="text-red-600 text-sm">{formError || auth.error}</p>}
						<p className="text-sm text-gray-600 text-center">
							Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
						</p>
					</form>
				</CardBody>
			</Card>
		</div>
	);
}
