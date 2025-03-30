import { Button } from '@/components/ui/button';

import type { ColumnDef } from '@tanstack/react-table';
import { CircleCheck, CircleX, Pencil } from 'lucide-react';

export interface MonthlyFeesData {
	name: string;
	paid: boolean;
}

export const columns: ColumnDef<MonthlyFeesData>[] = [
	{
		accessorKey: 'name',
		header: 'Nome',
		cell: ({ row }) => {
			return <div>{row.getValue('name')}</div>;
		},
	},
	{
		accessorKey: 'paid',
		cell: ({ row }) =>
			row.getValue('paid') ? (
				<CircleCheck className="text-green-500" />
			) : (
				<CircleX className="text-red-500" />
			),
		header: 'Pago',
	},
	{
		id: 'actions',
		cell: () => {
			return (
				<Button variant="ghost" className="bg-[#00205E]!">
					<Pencil />
					Marcar como pago
				</Button>
			);
		},
	},
];
