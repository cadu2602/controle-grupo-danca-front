import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

/** Card do shadcn com a borda em degradê da marca. */
export function GradientCard({
	className,
	...props
}: React.ComponentProps<typeof Card>) {
	return (
		<Card
			className={cn(
				'border-gradient gap-0 rounded-[20px] p-4 shadow-none',
				className,
			)}
			{...props}
		/>
	);
}
