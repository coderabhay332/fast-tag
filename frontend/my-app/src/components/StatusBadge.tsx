interface Props { status?: string }

const colorMap: Record<string, string> = {
	'NOT SUBMITTED': 'bg-gray-100 text-gray-700',
	'PENDING': 'bg-yellow-100 text-yellow-800',
	'AGENT ASSIGNED': 'bg-blue-100 text-blue-800',
	'REJECTED': 'bg-red-100 text-red-800',
	'DONE': 'bg-green-100 text-green-800',
};

export default function StatusBadge({ status = 'PENDING' }: Props) {
	const cls = colorMap[status] || 'bg-gray-100 text-gray-700';
	return <span className={`inline-flex items-center rounded px-2 py-1 text-xs font-medium ${cls}`}>{status}</span>;
}


