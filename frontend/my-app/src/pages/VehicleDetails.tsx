import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../stores';
import { uploadFileThunk } from '../stores/slices/applicationSlice';
import Card, { CardBody, CardHeader } from '../components/ui/Card';
import Button from '../components/ui/Button';
import FileUploader from '../components/FileUploader';

export default function VehicleDetails() {
	const { id } = useParams();
	const dispatch = useAppDispatch();
	const app = useAppSelector(s => s.application);
	const navigate = useNavigate();
	const [rc, setRc] = useState<File | null>(null);
	const [pan, setPan] = useState<File | null>(null);
	const [front, setFront] = useState<File | null>(null);
	const [side, setSide] = useState<File | null>(null);

	const onSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!id) return;
		const uploads: Array<Promise<any>> = [];
		if (pan) uploads.push(dispatch(uploadFileThunk({ id, type: 'pan', file: pan })) as any);
		if (rc) uploads.push(dispatch(uploadFileThunk({ id, type: 'rc', file: rc })) as any);
		if (front) uploads.push(dispatch(uploadFileThunk({ id, type: 'vehicle-front', file: front })) as any);
		if (side) uploads.push(dispatch(uploadFileThunk({ id, type: 'vehicle-side', file: side })) as any);
		await Promise.all(uploads);
		navigate(`/status/${id}`);
	};

	return (
		<div className="max-w-xl mx-auto">
			<Card>
				<CardHeader>Vehicle Details</CardHeader>
				<CardBody>
					<form onSubmit={onSubmit} className="space-y-4">
						<FileUploader label="PAN" onChange={setPan} />
						<FileUploader label="RC" onChange={setRc} />
						<FileUploader label="Vehicle Front" onChange={setFront} />
						<FileUploader label="Vehicle Side" onChange={setSide} />
						<Button>Submit</Button>
						{app.error && <p className="text-red-600 text-sm">{app.error}</p>}
					</form>
				</CardBody>
			</Card>
		</div>
	);
}


