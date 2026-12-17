import { LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { ModeToggle } from '@/components/ModeToggle';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const USER_INITIALS = 'GS';

const AppBar = () => {
	const { t } = useTranslation();

	return (
		<header className="bg-brand-header sticky top-0 z-40 flex h-16 items-center justify-between px-4 pt-[env(safe-area-inset-top)] text-white shadow-[0_8px_24px_rgb(0_10_40/45%)]">
			<Link
				to="/"
				aria-label={t('app.logo')}
				className="grid size-11 place-items-center rounded-xl bg-white/12">
				<img src="/logo.png" alt="" className="size-8 object-contain" />
			</Link>
			<span className="text-base font-bold">{t('app.nome')}</span>
			<DropdownMenu>
				<DropdownMenuTrigger asChild>
					<Button
						variant="ghost"
						aria-label={t('perfil.abrir')}
						className="size-11 rounded-full p-0 hover:bg-transparent dark:hover:bg-transparent">
						<Avatar className="size-11 border-2 border-white/60">
							<AvatarFallback className="bg-brand-navy text-[15px] font-bold text-white">
								{USER_INITIALS}
							</AvatarFallback>
						</Avatar>
					</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					align="end"
					sideOffset={10}
					className="border-gradient w-72 rounded-[22px] p-3">
					<DropdownMenuLabel className="flex items-center gap-3 px-1 pb-3">
						<Avatar className="size-11">
							<AvatarFallback className="bg-brand-action font-bold text-white">
								{USER_INITIALS}
							</AvatarFallback>
						</Avatar>
						<div className="flex flex-col">
							<span className="text-[15px] font-bold">{USER_INITIALS}</span>
							<span className="text-xs font-normal text-muted-foreground">
								{t('perfil.administrador')}
							</span>
						</div>
					</DropdownMenuLabel>
					<DropdownMenuSeparator />
					<label
						htmlFor="theme-toggle"
						className="mt-2 flex min-h-12 items-center justify-between rounded-xl bg-muted px-3 text-sm font-semibold">
						{t('perfil.temaEscuro')}
						<ModeToggle id="theme-toggle" />
					</label>
					<DropdownMenuItem className="mt-2 min-h-12 cursor-pointer rounded-xl bg-destructive/10 px-3 font-semibold text-destructive focus:bg-destructive/15 focus:text-destructive">
						<LogOut className="text-destructive" />
						{t('sair')}
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>
		</header>
	);
};

export default AppBar;
