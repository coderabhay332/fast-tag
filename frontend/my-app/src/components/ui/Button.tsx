import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: Variant;
	size?: Size;
}

const base = 'inline-flex items-center justify-center rounded font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition';
const variants: Record<Variant, string> = {
	primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
	secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-400',
	danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
	ghost: 'bg-transparent hover:bg-gray-100 text-gray-900',
};
const sizes: Record<Size, string> = {
	sm: 'px-3 py-1.5 text-sm',
	md: 'px-4 py-2',
	lg: 'px-5 py-3 text-lg',
};

export default function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: PropsWithChildren<ButtonProps>) {
	return (
		<button className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
			{children}
		</button>
	);
}


