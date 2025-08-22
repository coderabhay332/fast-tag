import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../stores';
import { createApplicationThunk } from '../stores/slices/applicationSlice';
import { useNavigate } from 'react-router-dom';
import Card, { CardBody, CardHeader } from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function CreateApplication() {
	const dispatch = useAppDispatch();
	const app = useAppSelector(s => s.application);
	const navigate = useNavigate();
	const [vehicle, setVehicle] = useState('');
	const [engineNumber, setEngineNumber] = useState('');
	const [chasisNumber, setChasisNumber] = useState('');

	const onSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		const res = await dispatch(createApplicationThunk({ vehicle, engineNumber, chasisNumber }));
		if ((res as any).type?.endsWith('fulfilled')) {
			const id = (res as any).payload?._id;
			navigate(`/payment/${id}`);
		}
	};

	return (
		<div className="max-w-xl mx-auto">
			<Card>
				<CardHeader>Create New Fastag Application</CardHeader>
				<CardBody>
					<form onSubmit={onSubmit} className="space-y-3">
						<Input placeholder="Vehicle Number" value={vehicle} onChange={e=>setVehicle(e.target.value)} />
						<Input placeholder="Engine Number" value={engineNumber} onChange={e=>setEngineNumber(e.target.value)} />
						<Input placeholder="Chassis Number" value={chasisNumber} onChange={e=>setChasisNumber(e.target.value)} />
						<Button disabled={app.loading}>{app.loading ? 'Submitting...' : 'Submit'}</Button>
						{app.error && <p className="text-red-600 text-sm">{app.error}</p>}
					</form>
				</CardBody>
			</Card>
		</div>
	);
}


