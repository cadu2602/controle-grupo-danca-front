import { useTranslation } from 'react-i18next';

import type { Member } from '@/api/members';
import { MemberAvatar } from '@/components/brand/MemberAvatar';
import { Button } from '@/components/ui/button';
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerFooter,
	DrawerHeader,
	DrawerTitle,
} from '@/components/ui/drawer';

interface ConfirmPaymentDrawerProps {
	member: Member | null;
	monthLabel: string;
	onConfirm: (member: Member) => void;
	onOpenChange: (open: boolean) => void;
}

export function ConfirmPaymentDrawer({
	member,
	monthLabel,
	onConfirm,
	onOpenChange,
}: ConfirmPaymentDrawerProps) {
	const { t } = useTranslation();
	const today = new Date().toLocaleDateString('pt-BR');

	return (
		<Drawer open={member !== null} onOpenChange={onOpenChange}>
			<DrawerContent className="bg-brand-hero mx-auto max-w-md border-0 text-white data-[vaul-drawer-direction=bottom]:rounded-t-[28px]">
				{member && (
					<>
						<DrawerHeader className="flex-row items-center gap-3 px-5 pt-5 text-left">
							<MemberAvatar
								name={member.name}
								className="size-13"
								fallbackClassName="bg-none bg-white text-base font-extrabold text-brand-blue"
							/>
							<div className="flex flex-col gap-0.5">
								<DrawerTitle className="text-lg font-extrabold text-white">
									{member.name}
								</DrawerTitle>
								<DrawerDescription className="text-brand-mist">
									{t('pagamento.referente', { mes: monthLabel })}
								</DrawerDescription>
							</div>
						</DrawerHeader>
						<div className="mx-5 flex justify-between rounded-2xl bg-brand-navy/45 p-4 text-sm">
							<span className="text-brand-sky">{t('pagamento.data')}</span>
							<span className="font-bold">{today}</span>
						</div>
						<DrawerFooter className="px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))]">
							<Button
								size="lg"
								onClick={() => onConfirm(member)}
								className="h-13 rounded-2xl bg-white text-[15px] font-extrabold text-brand-navy hover:bg-brand-mist">
								{t('pagamento.confirmar')}
							</Button>
							<DrawerClose asChild>
								<Button
									variant="outline"
									className="h-11 rounded-xl border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white dark:border-white/40 dark:bg-transparent">
									{t('pagamento.cancelar')}
								</Button>
							</DrawerClose>
						</DrawerFooter>
					</>
				)}
			</DrawerContent>
		</Drawer>
	);
}
