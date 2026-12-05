import type { ChangeEvent } from 'react';

interface Props {
	label: string;
	onChange: (file: File | null) => void;
}

export default function FileUploader({ label, onChange }: Props) {
	const handle = (e: ChangeEvent<HTMLInputElement>) => onChange(e.target.files?.[0] || null);
	return (
		<div>
			<label className="block text-sm text-gray-700 mb-1">{label}</label>
			<input type="file" accept="image/*,application/pdf" onChange={handle} className="block w-full text-sm file:mr-4 file:rounded file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-blue-700 hover:file:bg-blue-100" />
		</div>
	);
}


