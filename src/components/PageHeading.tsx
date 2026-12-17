export function PageHeading({
	eyebrow,
	title,
	aside,
}: {
	eyebrow: string;
	title: string;
	aside?: React.ReactNode;
}) {
	return (
		<div className="flex items-end justify-between gap-3">
			<div className="flex flex-col gap-1">
				<span className="text-[13px] font-semibold tracking-[0.08em] text-brand-blue uppercase dark:text-brand-sky">
					{eyebrow}
				</span>
				<h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
			</div>
			{aside}
		</div>
	);
}
