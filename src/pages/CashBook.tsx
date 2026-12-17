import { NotebookPen } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { GradientCard } from '@/components/brand/GradientCard';
import { PageHeading } from '@/components/PageHeading';

const CashBook = () => {
	const { t } = useTranslation();

	return (
		<>
			<PageHeading eyebrow={t('app.nome')} title={t('caixa.titulo')} />
			<GradientCard className="flex-row items-center gap-4">
				<span className="bg-brand-action grid size-11 shrink-0 place-items-center rounded-2xl text-white">
					<NotebookPen className="size-5" aria-hidden="true" />
				</span>
				<p className="text-sm text-muted-foreground">{t('caixa.emBreve')}</p>
			</GradientCard>
		</>
	);
};

export default CashBook;
