import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import Card, { CardBody, CardHeader } from '../components/ui/Card';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';

export default function AdminDashboard() {
	const [data, setData] = useState<any[]>([]);
	const [loading, setLoading] = useState(false);
	const [status, setStatus] = useState<string>('');

	useEffect(() => {
		const load = async () => {
			setLoading(true);
			try {
				const res = await api.get('/applications');
				setData(res.data?.data || []);
			} finally { setLoading(false); }
		};
		load();
	}, []);

	const filtered = useMemo(() => {
		if (!status) return data;
		return data.filter(d => d.status === status);
	}, [data, status]);

	const updateStatus = async (id: string, newStatus: string) => {
		await api.put('/applications/update-status', { id, status: newStatus });
		setData(prev => prev.map(p => (p._id === id ? { ...p, status: newStatus } : p)));
	};

	return (
		<Card>
			<CardHeader>Admin Dashboard</CardHeader>
			<CardBody>
				<div className="space-y-4">
					<div className="flex gap-2">
						<Select value={status} onChange={e=>setStatus(e.target.value)} className="w-56">
							<option value="">All Status</option>
							{['NOT SUBMITTED','PENDING','AGENT ASSIGNED','REJECTED','DONE'].map(s => <option key={s} value={s}>{s}</option>)}
						</Select>
					</div>
					<div className="overflow-auto border rounded">
						<table className="min-w-full text-left">
							<thead>
								<tr className="border-b bg-gray-50">
									<th className="p-2">Vehicle</th>
									<th className="p-2">Engine</th>
									<th className="p-2">Chassis</th>
									<th className="p-2">Status</th>
									<th className="p-2">Actions</th>
								</tr>
							</thead>
							<tbody>
								{loading ? (
									<tr><td className="p-2" colSpan={5}>Loading...</td></tr>
								) : filtered.length === 0 ? (
									<tr><td className="p-2" colSpan={5}>No records</td></tr>
								) : (
									filtered.map((row) => (
										<tr key={row._id} className="border-b">
											<td className="p-2">{row.vehicle}</td>
											<td className="p-2">{row.engineNumber}</td>
											<td className="p-2">{row.chasisNumber}</td>
											<td className="p-2">{row.status}</td>
											<td className="p-2 flex gap-2">
												<Button variant="primary" size="sm" onClick={() => updateStatus(row._id, 'DONE')}>Mark Done</Button>
												<Button variant="danger" size="sm" onClick={() => updateStatus(row._id, 'REJECTED')}>Reject</Button>
											</td>
										</tr>
									))
								)}
							</tbody>
						</table>
					</div>
					<div className="text-sm text-gray-600">Agent contact: savsuresh20@gmail.com, +91 82867 06594</div>
				</div>
			</CardBody>
		</Card>
	);
}


