import type { PropsWithChildren } from 'react';

export default function Card({ children }: PropsWithChildren) {
	return (
		<div className="rounded border border-gray-200 bg-white shadow-sm">{children}</div>
	);
}

export function CardHeader({ children }: PropsWithChildren) {
	return <div className="border-b px-4 py-3 font-semibold">{children}</div>;
}

export function CardBody({ children }: PropsWithChildren) {
	return <div className="px-4 py-3">{children}</div>;
}


