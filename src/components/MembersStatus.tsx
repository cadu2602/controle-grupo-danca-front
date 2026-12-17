import { CloudOff, LoaderCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { GradientCard } from '@/components/brand/GradientCard';
import { Button } from '@/components/ui/button';
import { usePayments } from '@/hooks/PaymentsProvider';

/**
 * Mostra "carregando" ou o erro da API de integrantes. Não mostra nada
 * quando a lista já chegou.
 */
export function MembersStatus() {
	const { t } = useTranslation();
	const { members, membersLoading, membersError, reloadMembers } =
		usePayments();

	if (membersError) {
		return (
			<GradientCard className="flex-row items-center gap-3" role="alert">
				<CloudOff className="size-6 shrink-0 text-warning" aria-hidden="true" />
				<p className="flex-1 text-sm">{membersError}</p>
				<Button
					variant="outline"
					onClick={reloadMembers}
					disabled={membersLoading}
					className="rounded-xl">
					{t('api.tentarDeNovo')}
				</Button>
			</GradientCard>
		);
	}

	if (membersLoading && members.length === 0) {
		return (
			<output className="flex items-center gap-2 py-2 text-sm text-muted-foreground">
				<LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
				{t('api.carregando')}
			</output>
		);
	}

	return null;
}
