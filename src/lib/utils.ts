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
export function maskCpf(cpf: string | null) {
	if (!cpf) return '—';
	const digits = cpf.replace(/\D/g, '');
	return `•••.•••.${digits.slice(6, 9)}-••`;
}

/** AAAA-MM-DD → DD/MM/AAAA. */
export function formatDate(isoDate: string | null) {
	if (!isoDate) return '—';
	const [year, month, day] = isoDate.split('-');
	return `${day}/${month}/${year}`;
}

/** 11 dígitos → 000.000.000-00 */
export function formatCpf(cpf: string | null) {
	if (!cpf) return '';
	return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}
