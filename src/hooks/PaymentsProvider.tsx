import {
	MONTHS,
	type Member,
	type MonthKey,
	initialPayments,
	members,
} from '@/data/mock';
import { createContext, useContext, useMemo, useState } from 'react';

interface MonthSummary {
	month: MonthKey;
	paid: number;
	total: number;
	pending: Member[];
}

interface PaymentsState {
	members: Member[];
	currentMonth: MonthKey;
	isPaid: (month: MonthKey, memberId: string) => boolean;
	setPaid: (month: MonthKey, memberId: string, paid: boolean) => void;
	summary: (month: MonthKey) => MonthSummary;
}

const PaymentsContext = createContext<PaymentsState | undefined>(undefined);

export function PaymentsProvider({ children }: { children: React.ReactNode }) {
	const [payments, setPayments] = useState(initialPayments);

	const value = useMemo<PaymentsState>(() => {
		const isPaid = (month: MonthKey, memberId: string) =>
			payments[month].includes(memberId);

		return {
			members,
			currentMonth: MONTHS[new Date().getMonth()],
			isPaid,
			setPaid: (month, memberId, paid) =>
				setPayments(prev => {
					const others = prev[month].filter(id => id !== memberId);
					return { ...prev, [month]: paid ? [...others, memberId] : others };
				}),
			summary: month => {
				const pending = members.filter(m => !isPaid(month, m.id));
				return {
					month,
					total: members.length,
					paid: members.length - pending.length,
					pending,
				};
			},
		};
	}, [payments]);

	return (
		<PaymentsContext.Provider value={value}>
			{children}
		</PaymentsContext.Provider>
	);
}

export function usePayments() {
	const context = useContext(PaymentsContext);
	if (!context)
		throw new Error('usePayments must be used within a PaymentsProvider');
	return context;
}
