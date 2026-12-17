import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import type { Member } from '@/api/members';
import { ConfirmPaymentDrawer } from '@/components/brand/ConfirmPaymentDrawer';
import { GradientCard } from '@/components/brand/GradientCard';
import { MemberAvatar } from '@/components/brand/MemberAvatar';
import { MonthCard } from '@/components/brand/MonthCard';
import { ProgressRing } from '@/components/brand/Progress';
import { MembersStatus } from '@/components/MembersStatus';
import { PageHeading } from '@/components/PageHeading';
import { Button } from '@/components/ui/button';
import { usePayments } from '@/hooks/PaymentsProvider';
import { MONTHS } from '@/lib/months';

const Home = () => {
	const { t } = useTranslation();
	const { currentMonth, summary, setPaid } = usePayments();
	const [paying, setPaying] = useState<Member | null>(null);

	const { paid, total, pending } = summary(currentMonth);
	const monthLabel = t(`meses.${currentMonth}`);
	const currentIndex = MONTHS.indexOf(currentMonth);
	const previousMonths = [1, 2, 3]
		.map(offset => currentIndex - offset)
		.filter(index => index >= 0)
		.map(index => MONTHS[index]);

	return (
		<>
			<PageHeading
				eyebrow={t('inicio.temporada', {
					mes: monthLabel,
					ano: new Date().getFullYear(),
				})}
				title={t('inicio.ola')}
			/>

			<MembersStatus />

			<section className="bg-brand-hero flex flex-col gap-4 rounded-[26px] p-5.5 text-white shadow-[0_18px_40px_rgb(0_87_255/35%)]">
				<div className="flex items-start justify-between">
					<div className="flex flex-col">
						<span className="text-[13px] font-medium text-brand-mist">
							{t('inicio.mesAtual', { mes: monthLabel })}
						</span>
						<span className="text-[40px] leading-tight font-extrabold">
							{paid}
							<span className="text-[22px] text-brand-sky"> / {total}</span>
						</span>
						<span className="text-sm text-brand-mist">
							{t('inicio.mensalidadesPagas')}
						</span>
					</div>
					<ProgressRing value={paid} total={total} />
				</div>
				<div className="grid grid-cols-2 gap-2.5">
					<div className="flex flex-col rounded-2xl bg-white/14 px-3.5 py-3">
						<span className="text-xs text-brand-mist">{t('inicio.pagas')}</span>
						<span className="text-xl font-bold">{paid}</span>
					</div>
					<div className="flex flex-col rounded-2xl bg-brand-navy/45 px-3.5 py-3">
						<span className="text-xs text-brand-mist">
							{t('inicio.pendentes')}
						</span>
						<span className="text-xl font-bold">{pending.length}</span>
					</div>
				</div>
			</section>

			<GradientCard className="gap-2.5">
				<div className="flex items-center justify-between">
					<h2 className="text-[17px] font-bold">{t('inicio.pendentes')}</h2>
					<Link
						to={`/mensalidades?mes=${currentMonth}&filtro=pendentes`}
						className="text-[13px] font-semibold text-brand-blue dark:text-brand-sky">
						{t('inicio.verTodos')}
					</Link>
				</div>
				{pending.length === 0 ? (
					<p className="py-2 text-sm text-muted-foreground">
						{t('inicio.ninguemPendente')}
					</p>
				) : (
					pending.slice(0, 3).map(member => (
						<div key={member.id} className="flex items-center gap-3">
							<MemberAvatar name={member.name} className="size-10" />
							<div className="flex flex-1 flex-col">
								<span className="text-[15px] font-semibold">{member.name}</span>
								<span className="text-xs font-semibold text-warning">
									{t('mensalidades.pendente')}
								</span>
							</div>
							<Button
								onClick={() => setPaying(member)}
								className="bg-brand-action h-10 rounded-xl px-3.5 font-semibold text-white">
								{t('mensalidades.marcarPago')}
							</Button>
						</div>
					))
				)}
			</GradientCard>

			{previousMonths.length > 0 && (
				<section className="flex flex-col gap-3.5">
					<div className="flex items-center justify-between">
						<h2 className="text-lg font-bold">{t('inicio.porMes')}</h2>
						<Link
							to="/mensalidades"
							className="text-[13px] font-semibold text-brand-blue dark:text-brand-sky">
							{t('inicio.todosMeses')}
						</Link>
					</div>
					{previousMonths.map(month => (
						<MonthCard key={month} month={month} />
					))}
				</section>
			)}

			<ConfirmPaymentDrawer
				member={paying}
				monthLabel={monthLabel}
				onOpenChange={open => !open && setPaying(null)}
				onConfirm={member => {
					setPaid(currentMonth, member.id, true);
					setPaying(null);
				}}
			/>
		</>
	);
};

export default Home;
