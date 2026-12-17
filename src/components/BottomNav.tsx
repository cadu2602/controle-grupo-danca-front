import { BookOpen, House, Users, Wallet } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';

import { cn } from '@/lib/utils';

const items = [
	{ to: '/', key: 'inicio', icon: House, end: true },
	{ to: '/mensalidades', key: 'mensalidades', icon: Wallet, end: false },
	{ to: '/integrantes', key: 'integrantes', icon: Users, end: false },
	{ to: '/livro-caixa', key: 'caixa', icon: BookOpen, end: false },
] as const;

/** Abas no rodapé no celular; coluna lateral a partir de md. */
export function BottomNav() {
	const { t } = useTranslation();

	return (
		<nav
			aria-label={t('nav.principal')}
			className={cn(
				'bg-nav fixed inset-x-0 bottom-0 z-40 flex border-t px-2 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))]',
				'md:sticky md:top-16 md:h-[calc(100dvh-4rem)] md:w-56 md:shrink-0 md:flex-col md:gap-1 md:border-t-0 md:border-r md:px-3 md:pt-6',
			)}>
			{items.map(({ to, key, icon: Icon, end }) => (
				<NavLink
					key={to}
					to={to}
					end={end}
					className={({ isActive }) =>
						cn(
							'group flex min-h-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-semibold transition-colors md:flex-none md:flex-row md:justify-start md:gap-3 md:px-3 md:text-sm',
							isActive
								? 'text-foreground dark:text-white'
								: 'text-muted-foreground hover:text-foreground',
						)
					}>
					{({ isActive }) => (
						<>
							<span
								className={cn(
									'grid h-7 w-12 place-items-center rounded-full transition-colors md:h-9 md:w-9',
									isActive && 'bg-brand-action text-white',
								)}>
								<Icon className="size-5" aria-hidden="true" />
							</span>
							{t(`nav.${key}`)}
						</>
					)}
				</NavLink>
			))}
		</nav>
	);
}
