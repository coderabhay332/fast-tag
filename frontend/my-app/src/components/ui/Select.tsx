import type { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {}

export default function Select({ className = '', children, ...props }: SelectProps) {
	return (
		<select
			className={`block w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
			{...props}
		>
			{children}
		</select>
	);
}


