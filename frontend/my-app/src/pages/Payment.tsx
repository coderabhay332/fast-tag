import { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../stores';
import { createPaymentThunk } from '../stores/slices/paymentSlice';
import Card, { CardBody, CardHeader } from '../components/ui/Card';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import PaymentOptionCard from '../components/PaymentOptionCard';

const BANK_PRICING: Record<string, Record<string, number>> = {
	'4w': { SBI: 400, IDFC: 500, LivQuick: 400, Bajaj: 500 },
	'2w': { SBI: 200, IDFC: 250 },
};

export default function Payment() {
	const { id } = useParams();
	const dispatch = useAppDispatch();
	const payment = useAppSelector(s => s.payment);
	const navigate = useNavigate();

	const [vehicleType, setVehicleType] = useState<'4w' | '2w'>('4w');
	const [bank, setBank] = useState<string>('SBI');
	const price = useMemo(() => BANK_PRICING[vehicleType][bank], [vehicleType, bank]);

	const onPay = async () => {
		const res = await dispatch(
			createPaymentThunk({ amount: price, customerName: 'Customer', customerEmail: 'email@example.com', customerPhone: '9999999999' })
		);
		if ((res as any).type?.endsWith('fulfilled')) {
			// Assume backend returns paymentUrl; redirect if present else go next
			const paymentUrl = (res as any).payload?.data?.paymentUrl;
			if (paymentUrl) {
				window.location.href = paymentUrl;
				return;
			}
			navigate(`/details/${id}`);
		}
	};

	return (
		<div className="max-w-2xl mx-auto">
			<Card>
				<CardHeader>Payment</CardHeader>
				<CardBody>
					<div className="space-y-4">
						<div className="space-y-1">
							<label className="block text-sm text-gray-600">Vehicle Type</label>
							<Select value={vehicleType} onChange={e=>setVehicleType(e.target.value as any)}>
								<option value="4w">4 Wheeler</option>
								<option value="2w">2 Wheeler</option>
							</Select>
						</div>
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
							{Object.keys(BANK_PRICING[vehicleType]).map(b => (
								<PaymentOptionCard key={b} bank={b} price={BANK_PRICING[vehicleType][b]} selected={bank===b} onSelect={() => setBank(b)} />
							))}
						</div>
						<div className="flex items-center justify-between">
							<span className="font-medium">Total: ₹{price}</span>
							<Button variant="primary" onClick={onPay} disabled={payment.loading}>{payment.loading ? 'Processing...' : 'Pay'}</Button>
						</div>
						{payment.error && <p className="text-red-600 text-sm">{payment.error}</p>}
					</div>
				</CardBody>
			</Card>
		</div>
	);
}


