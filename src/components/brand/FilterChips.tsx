import { useEffect, useRef } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface FilterChipsProps<T extends string> {
	label: string;
	value: T;
	options: { value: T; label: string }[];
	onChange: (value: T) => void;
	/** "onHero" é para usar sobre o header em degradê. */
	tone?: 'default' | 'onHero';
	className?: string;
}

export function FilterChips<T extends string>({
	label,
	value,
	options,
	onChange,
	tone = 'default',
	className,
}: FilterChipsProps<T>) {
	const ref = useRef<HTMLFieldSetElement>(null);

	// Mantém a opção ativa visível quando a lista rola na horizontal.
	// biome-ignore lint/correctness/useExhaustiveDependencies: roda quando a opção ativa muda
	useEffect(() => {
		ref.current
			?.querySelector('[aria-pressed="true"]')
			?.scrollIntoView({ block: 'nearest', inline: 'center' });
	}, [value]);

	return (
		<fieldset
			ref={ref}
			aria-label={label}
			className={cn(
				'm-0 flex min-w-0 gap-2 overflow-x-auto border-0 p-0 [scrollbar-width:none] snap-x',
				className,
			)}>
			{options.map(option => {
				const active = option.value === value;
				return (
					<Button
						key={option.value}
						type="button"
						variant="outline"
						aria-pressed={active}
						onClick={() => onChange(option.value)}
						className={cn(
							'h-10 shrink-0 snap-start rounded-full px-4 font-semibold',
							tone === 'onHero'
								? active
									? 'border-white bg-white text-brand-navy hover:bg-white hover:text-brand-navy dark:bg-white dark:hover:bg-white'
									: 'border-white/35 bg-white/12 text-white hover:bg-white/20 hover:text-white dark:border-white/35 dark:bg-white/12 dark:hover:bg-white/20'
								: active
									? 'bg-brand-action border-transparent text-white hover:text-white dark:border-transparent'
									: 'bg-transparent text-muted-foreground dark:bg-transparent',
						)}>
						{option.label}
					</Button>
				);
			})}
		</fieldset>
	);
}
