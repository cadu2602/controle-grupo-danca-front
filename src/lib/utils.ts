import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

/** Iniciais (até duas letras) para avatares. */
export function initials(name: string) {
	return name
		.split(' ')
		.filter(Boolean)
		.slice(0, 2)
		.map(word => word[0])
		.join('')
		.toUpperCase();
}

/** Mostra só os 3 dígitos do meio do CPF: •••.•••.321-•• */
export function maskCpf(cpf: string) {
	const digits = cpf.replace(/\D/g, '');
	return `•••.•••.${digits.slice(6, 9)}-••`;
}
