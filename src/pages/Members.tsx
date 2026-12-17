import { FileDown, LoaderCircle, Pencil, Plus, Search } from 'lucide-react';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { Member } from '@/api/members';
import { GradientCard } from '@/components/brand/GradientCard';
import { MemberAvatar } from '@/components/brand/MemberAvatar';
import { MemberFormDrawer } from '@/components/brand/MemberFormDrawer';
import { MembersStatus } from '@/components/MembersStatus';
import { PageHeading } from '@/components/PageHeading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { usePayments } from '@/hooks/PaymentsProvider';
import { useMemberSearch } from '@/hooks/useMemberSearch';
import { formatCpf, formatDate, maskCpf } from '@/lib/utils';

// Registrar as fontes necessárias para o PDF
pdfMake.vfs = pdfFonts.vfs;

const PAGE_SIZE = 6;

const generatePDF = (members: Member[]) => {
	const tableBody = [
		['Nome', 'Data de nascimento', 'RG', 'CPF'],
		...members.map(member => [
			{ text: member.name },
			{ text: formatDate(member.birthDate) },
			{ text: member.rg ?? '' },
			{ text: formatCpf(member.cpf) },
		]),
	];

	const docDefinition = {
		content: [
			{ text: 'Lista de integrantes', style: 'header' },
			{
				table: {
					widths: [150, 110, 70, 70],
					body: tableBody,
				},
			},
		],
	};

	pdfMake.createPdf(docDefinition).open();
};

const Members = () => {
	const { t } = useTranslation();
	const { members, membersLoading, membersError } = usePayments();
	const [query, setQuery] = useState('');
	const [showAll, setShowAll] = useState(false);
	const [editing, setEditing] = useState<Member | null>(null);
	const [formOpen, setFormOpen] = useState(false);
	const search = useMemberSearch(query);

	const searching = query.trim() !== '';
	const filtered = search.results ?? (searching ? [] : members);
	const visible =
		searching || showAll ? filtered : filtered.slice(0, PAGE_SIZE);
	const hidden = filtered.length - visible.length;

	const openForm = (member: Member | null) => {
		setEditing(member);
		setFormOpen(true);
	};
	// A lista e a busca são recarregadas pelo `refetchQueries` das mutations.
	const afterChange = () => setFormOpen(false);

	return (
		<>
			<PageHeading
				eyebrow={t('integrantesPagina.grupo')}
				title={t('integrantesPagina.titulo')}
				aside={
					<Badge
						variant="secondary"
						className="px-3 py-1.5 text-[13px] text-brand-blue dark:bg-brand-sky/15 dark:text-brand-sky">
						{t('integrantesPagina.ativos', { count: members.length })}
					</Badge>
				}
			/>

			<div className="flex gap-2.5">
				<label className="relative flex min-h-12.5 flex-1 items-center gap-2.5 rounded-2xl border bg-card px-3.5 focus-within:ring-[3px] focus-within:ring-ring/50 dark:bg-white/6">
					<Search
						className="size-4.5 text-muted-foreground"
						aria-hidden="true"
					/>
					<span className="sr-only">{t('integrantesPagina.buscar')}</span>
					<input
						type="search"
						value={query}
						onChange={event => setQuery(event.target.value)}
						placeholder={t('integrantesPagina.buscar')}
						className="min-w-0 flex-1 bg-transparent text-sm font-medium outline-none placeholder:text-muted-foreground"
					/>
					{search.loading && (
						<LoaderCircle
							className="size-4 animate-spin text-muted-foreground"
							aria-hidden="true"
						/>
					)}
				</label>
				<Button
					onClick={() => openForm(null)}
					aria-label={t('integrantesPagina.adicionar')}
					className="bg-brand-action size-12.5 rounded-2xl text-white">
					<Plus className="size-5.5" />
				</Button>
			</div>

			<MembersStatus />
			{search.error && (
				<p role="alert" className="text-sm text-destructive">
					{search.error}
				</p>
			)}

			<ul className="flex flex-col gap-2.5">
				{visible.map(member => (
					<li key={member.id}>
						<GradientCard className="flex-row items-center gap-3 p-3.5">
							<MemberAvatar name={member.name} className="size-11" />
							<div className="flex min-w-0 flex-1 flex-col gap-1.5">
								<span className="truncate text-base font-bold">
									{member.name}
								</span>
								<dl className="flex gap-4.5">
									<div className="flex flex-col">
										<dt className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
											{t('integrantesPagina.nascimento')}
										</dt>
										<dd className="text-[13px]">
											{formatDate(member.birthDate)}
										</dd>
									</div>
									<div className="flex flex-col">
										<dt className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
											{t('integrantesPagina.cpf')}
										</dt>
										<dd className="text-[13px]">{maskCpf(member.cpf)}</dd>
									</div>
								</dl>
							</div>
							<Button
								variant="ghost"
								size="icon"
								onClick={() => openForm(member)}
								aria-label={t('integrantesPagina.editar', {
									nome: member.name,
								})}
								className="size-10 rounded-xl bg-muted dark:bg-white/8">
								<Pencil />
							</Button>
						</GradientCard>
					</li>
				))}
				{filtered.length === 0 &&
					(searching
						? !search.loading && search.results
						: !membersLoading && !membersError) && (
						<li className="py-6 text-center text-sm text-muted-foreground">
							{searching
								? t('integrantesPagina.nenhum')
								: t('api.semIntegrantes')}
						</li>
					)}
			</ul>

			{hidden > 0 && (
				<Button
					variant="outline"
					onClick={() => setShowAll(true)}
					className="h-12 rounded-2xl bg-transparent text-[15px] font-semibold text-brand-blue dark:bg-transparent dark:text-brand-sky">
					{t('integrantesPagina.mostrarMais', { count: hidden })}
				</Button>
			)}

			<Button
				onClick={() => generatePDF(members)}
				disabled={members.length === 0}
				className="bg-brand-hero fixed right-4.5 bottom-[calc(6.25rem+env(safe-area-inset-bottom))] z-30 h-13 rounded-full border border-white/30 px-5 font-bold text-white shadow-[0_14px_30px_rgb(0_87_255/45%)] md:bottom-8">
				<FileDown className="size-5" />
				{t('integrantesPagina.exportar')}
			</Button>

			<MemberFormDrawer
				open={formOpen}
				member={editing}
				onOpenChange={setFormOpen}
				onSaved={afterChange}
				onDeleted={afterChange}
			/>
		</>
	);
};

export default Members;
