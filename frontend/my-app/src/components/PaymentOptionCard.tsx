interface Props {
	bank: string;
	price: number;
	selected?: boolean;
	onSelect?: () => void;
}

export default function PaymentOptionCard({ bank, price, selected, onSelect }: Props) {
	return (
		<button type="button" onClick={onSelect} className={`w-full text-left rounded border p-4 hover:border-blue-500 ${selected ? 'border-blue-600 ring-2 ring-blue-300' : 'border-gray-200'}`}>
			<div className="flex items-center justify-between">
				<div className="font-medium">{bank}</div>
				<div className="text-gray-700">₹{price}</div>
			</div>
		</button>
	);
}


