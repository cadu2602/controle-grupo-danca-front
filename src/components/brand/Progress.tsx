import { cn } from '@/lib/utils';

function percent(value: number, total: number) {
	return total === 0 ? 0 : Math.round((value / total) * 100);
}

export function ProgressBar({
	value,
	total,
	className,
}: {
	value: number;
	total: number;
	className?: string;
}) {
	const pct = percent(value, total);
	return (
		<div
			aria-hidden="true"
			className={cn('h-2 overflow-hidden rounded-full bg-muted', className)}>
			<div
				className="bg-brand-progress h-full rounded-full transition-[width] duration-500"
				style={{ width: `${pct}%` }}
			/>
		</div>
	);
}

/** Anel de progresso para usar sobre o degradê do hero. */
export function ProgressRing({
	value,
	total,
}: {
	value: number;
	total: number;
}) {
	const pct = percent(value, total);
	return (
		<div
			role="img"
			aria-label={`${pct}%`}
			className="grid size-17 shrink-0 place-items-center rounded-full"
			style={{
				background: `conic-gradient(var(--brand-sky) 0 ${pct}%, rgb(255 255 255 / 20%) ${pct}% 100%)`,
			}}>
			<div className="grid size-13.5 place-items-center rounded-full bg-brand-blue text-base font-extrabold text-white">
				{pct}%
			</div>
		</div>
	);
}
