import { useQuery } from '@apollo/client/react';
import {
	createContext,
	useCallback,
	useContext,
	useMemo,
	useState,
} from 'react';

import { LOAD_MEMBERS, type Member } from '@/api/members';
import { MONTHS, type MonthKey } from '@/lib/months';

interface MonthSummary {
	month: MonthKey;
	paid: number;
	total: number;
	pending: Member[];
}

interface PaymentsState {
	members: Member[];
	membersLoading: boolean;
	membersError: string | null;
	reloadMembers: () => Promise<void>;
	currentMonth: MonthKey;
	isPaid: (month: MonthKey, memberId: string) => boolean;
	setPaid: (month: MonthKey, memberId: string, paid: boolean) => void;
	summary: (month: MonthKey) => MonthSummary;
}

const PaymentsContext = createContext<PaymentsState | undefined>(undefined);

export function PaymentsProvider({ children }: { children: React.ReactNode }) {
	const { data, loading, error, refetch } = useQuery(LOAD_MEMBERS, {
		notifyOnNetworkStatusChange: true,
	});
	const members = useMemo(() => data?.loadMembers ?? [], [data]);
	const membersLoading = loading;
	const membersError = error?.message ?? null;
	// TODO: trocar pela API quando o back tiver mensalidades. Por enquanto os
	// pagamentos ficam só na memória e começam vazios.
	const [payments, setPayments] = useState<Partial<Record<MonthKey, string[]>>>(
		{},
	);

	const reloadMembers = useCallback(async () => {
		// O erro já chega em `error` do useQuery; aqui só evitamos rejeição solta.
		await refetch().catch(() => undefined);
	}, [refetch]);

	const value = useMemo<PaymentsState>(() => {
		const isPaid = (month: MonthKey, memberId: string) =>
			payments[month]?.includes(memberId) ?? false;

		return {
			members,
			membersLoading,
			membersError,
			reloadMembers,
			currentMonth: MONTHS[new Date().getMonth()],
			isPaid,
			setPaid: (month, memberId, paid) =>
				setPayments(prev => {
					const others = (prev[month] ?? []).filter(id => id !== memberId);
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
	}, [payments, members, membersLoading, membersError, reloadMembers]);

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
