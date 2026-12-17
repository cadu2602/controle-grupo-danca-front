import { CalendarDays, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { GradientCard } from '@/components/brand/GradientCard';
import { ProgressBar } from '@/components/brand/Progress';
import { Badge } from '@/components/ui/badge';
import { usePayments } from '@/hooks/PaymentsProvider';
import type { MonthKey } from '@/lib/months';

export function MonthCard({ month }: { month: MonthKey }) {
	const { t } = useTranslation();
	const { summary } = usePayments();
	const { paid, total, pending } = summary(month);

	return (
		<GradientCard className="gap-3.5">
			<div className="flex items-center gap-3.5">
				<span className="bg-brand-action grid size-11 shrink-0 place-items-center rounded-2xl text-white">
					<CalendarDays className="size-5.5" aria-hidden="true" />
				</span>
				<div className="flex flex-1 flex-col">
					<span className="text-lg font-bold">{t(`meses.${month}`)}</span>
					<span className="text-[13px] text-muted-foreground">
						{t('mensalidades.xDeY', { pagas: paid, total })}
					</span>
				</div>
				{pending.length === 0 ? (
					<Badge variant="success">{t('mensalidades.completo')}</Badge>
				) : (
					<Badge variant="warning">
						{pending.length === 1
							? t('mensalidades.umPendente')
							: t('mensalidades.nPendentes', { count: pending.length })}
					</Badge>
				)}
			</div>
			<ProgressBar value={paid} total={total} />
			<Link
				to={`/mensalidades?mes=${month}`}
				className="flex min-h-11 items-center justify-between rounded-xl bg-muted px-3.5 text-sm font-semibold text-brand-blue dark:bg-brand-sky/10 dark:text-brand-sky">
				{t('mensalidades.verIntegrantes')}
				<ChevronRight className="size-4.5" aria-hidden="true" />
			</Link>
		</GradientCard>
	);
}
