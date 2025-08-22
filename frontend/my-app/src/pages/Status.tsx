import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../stores';
import { getApplicationByIdThunk } from '../stores/slices/applicationSlice';
import Card, { CardBody, CardHeader } from '../components/ui/Card';
import StatusBadge from '../components/StatusBadge';

const POLL_MS = 5000;

export default function StatusPage() {
	const { id } = useParams();
	const dispatch = useAppDispatch();
	const app = useAppSelector(s => s.application);

	useEffect(() => {
		let timer: number | undefined;
		const fetcher = async () => {
			if (id) await dispatch(getApplicationByIdThunk(id));
			timer = window.setTimeout(fetcher, POLL_MS);
		};
		fetcher();
		return () => { if (timer) window.clearTimeout(timer); };
	}, [id, dispatch]);

	return (
		<div className="max-w-xl mx-auto">
			<Card>
				<CardHeader>Application Status</CardHeader>
				<CardBody>
					<div className="space-y-2">
						<div>
							<p className="text-sm text-gray-600">Application ID</p>
							<p className="font-mono">{id}</p>
						</div>
						<div>
							<p className="text-sm text-gray-600">Status</p>
							<StatusBadge status={app.data?.status} />
						</div>
						<p className="text-sm text-gray-600">After submission, the assigned agent will contact you.</p>
					</div>
				</CardBody>
			</Card>
		</div>
	);
}


