import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn, initials } from '@/lib/utils';

export function MemberAvatar({
	name,
	className,
	fallbackClassName,
}: {
	name: string;
	className?: string;
	fallbackClassName?: string;
}) {
	return (
		<Avatar className={cn('size-10.5', className)}>
			<AvatarFallback
				className={cn(
					'bg-brand-action text-sm font-bold text-white',
					fallbackClassName,
				)}>
				{initials(name)}
			</AvatarFallback>
		</Avatar>
	);
}
