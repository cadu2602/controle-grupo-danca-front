import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';

import type { Member } from '@/api/members';
import { ConfirmPaymentDrawer } from '@/components/brand/ConfirmPaymentDrawer';
import { FilterChips } from '@/components/brand/FilterChips';
import { GradientCard } from '@/components/brand/GradientCard';
import { MemberAvatar } from '@/components/brand/MemberAvatar';
import { ProgressBar } from '@/components/brand/Progress';
import { MembersStatus } from '@/components/MembersStatus';
import { PageHeading } from '@/components/PageHeading';
import { Button } from '@/components/ui/button';
import { usePayments } from '@/hooks/PaymentsProvider';
import { MONTHS, type MonthKey } from '@/lib/months';
import { cn } from '@/lib/utils';

type Filter = 'todos' | 'pagos' | 'pendentes';
const FILTERS: Filter[] = ['todos', 'pagos', 'pendentes'];

const MonthlyFees = () => {
	const { t } = useTranslation();
	const { members, currentMonth, isPaid, setPaid, summary } = usePayments();
	const [params, setParams] = useSearchParams();
	const [paying, setPaying] = useState<Member | null>(null);

	const monthParam = params.get('mes') as MonthKey | null;
	const month =
		monthParam && MONTHS.includes(monthParam) ? monthParam : currentMonth;
	const filterParam = params.get('filtro') as Filter | null;
	const filter =
		filterParam && FILTERS.includes(filterParam) ? filterParam : 'todos';

	const update = (key: string, value: string) =>
		setParams(
			prev => {
				const next = new URLSearchParams(prev);
				next.set(key, value);
				return next;
			},
			{ replace: true },
		);

	const monthLabel = t(`meses.${month}`);
	const { paid, total, pending } = summary(month);
	const rows = members.filter(member => {
		if (filter === 'todos') return true;
		return isPaid(month, member.id) === (filter === 'pagos');
	});

	return (
		<>
			<PageHeading eyebrow={t('app.nome')} title={t('mensalidades.titulo')} />

			<MembersStatus />

			<div className="bg-brand-header -mx-4.5 px-4.5 py-3 md:mx-0 md:rounded-2xl md:px-3">
				<FilterChips
					label={t('mensalidades.escolherMes')}
					tone="onHero"
					value={month}
					onChange={value => update('mes', value)}
					options={MONTHS.map(key => ({
						value: key,
						label: t(`meses.${key}`).slice(0, 3),
					}))}
				/>
			</div>

			<GradientCard className="gap-2.5 rounded-3xl p-4.5">
				<div className="flex items-baseline justify-between">
					<span className="text-[15px] font-semibold">{monthLabel}</span>
					<span className="text-2xl font-extrabold">
						{paid}
						<span className="text-base text-muted-foreground"> / {total}</span>
					</span>
				</div>
				<ProgressBar value={paid} total={total} className="h-2.5" />
				<span className="text-[13px] text-muted-foreground">
					{pending.length === 0
						? t('mensalidades.todosPagaram')
						: pending.length === 1
							? t('mensalidades.faltaUm')
							: t('mensalidades.faltamN', { count: pending.length })}
				</span>
			</GradientCard>

			<FilterChips
				label={t('mensalidades.filtrar')}
				value={filter}
				onChange={value => update('filtro', value)}
				options={FILTERS.map(key => ({
					value: key,
					label: t(`mensalidades.${key}`),
				}))}
			/>

			<ul className="flex flex-col gap-2.5">
				{rows.map(member => {
					const ok = isPaid(month, member.id);
					return (
						<li
							key={member.id}
							className="flex items-center gap-3 rounded-[18px] border bg-card p-3 dark:bg-brand-blue/12">
							<MemberAvatar name={member.name} />
							<div className="flex min-w-0 flex-1 flex-col">
								<span className="truncate text-[15px] font-semibold">
									{member.name}
								</span>
								<span
									className={cn(
										'text-xs font-semibold',
										ok ? 'text-success' : 'text-warning',
									)}>
									{ok ? t('pago') : t('mensalidades.pendente')}
								</span>
							</div>
							{ok ? (
								<Button
									variant="outline"
									onClick={() => setPaid(month, member.id, false)}
									className="h-10 rounded-xl bg-transparent px-3.5 font-semibold text-muted-foreground dark:bg-transparent">
									{t('mensalidades.desfazer')}
								</Button>
							) : (
								<Button
									onClick={() => setPaying(member)}
									className="bg-brand-action h-10 rounded-xl px-3.5 font-semibold text-white">
									{t('mensalidades.marcarPago')}
								</Button>
							)}
						</li>
					);
				})}
				{rows.length === 0 && (
					<li className="py-6 text-center text-sm text-muted-foreground">
						{t('mensalidades.nenhum')}
					</li>
				)}
			</ul>

			<ConfirmPaymentDrawer
				member={paying}
				monthLabel={monthLabel}
				onOpenChange={open => !open && setPaying(null)}
				onConfirm={member => {
					setPaid(month, member.id, true);
					setPaying(null);
				}}
			/>
		</>
	);
};

export default MonthlyFees;
