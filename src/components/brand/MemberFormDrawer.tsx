import { useMutation } from '@apollo/client/react';
import { Trash2 } from 'lucide-react';
import { type FormEvent, useEffect, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
	CREATE_MEMBER,
	DELETE_MEMBER,
	LOAD_MEMBERS,
	type Member,
	type MemberInput,
	UPDATE_MEMBER,
} from '@/api/members';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatCpf } from '@/lib/utils';

/** Recarrega a lista e as buscas de integrantes depois de qualquer mudança. */
const refetchMembers = { refetchQueries: [LOAD_MEMBERS] };

interface MemberFormDrawerProps {
	open: boolean;
	/** null cadastra um novo integrante. */
	member: Member | null;
	onOpenChange: (open: boolean) => void;
	onSaved: (member: Member) => void;
	onDeleted: (id: string) => void;
}

const empty = { name: '', birthDate: '', rg: '', cpf: '' };

export function MemberFormDrawer({
	open,
	member,
	onOpenChange,
	onSaved,
	onDeleted,
}: MemberFormDrawerProps) {
	const { t } = useTranslation();
	const id = useId();
	const [form, setForm] = useState(empty);
	const [error, setError] = useState<string | null>(null);
	const [confirmDelete, setConfirmDelete] = useState(false);
	const [createMember, created] = useMutation(CREATE_MEMBER, refetchMembers);
	const [updateMember, updated] = useMutation(UPDATE_MEMBER, refetchMembers);
	const [deleteMember, deleted] = useMutation(DELETE_MEMBER, refetchMembers);
	const busy =
		created.loading || updated.loading
			? 'save'
			: deleted.loading
				? 'delete'
				: null;

	useEffect(() => {
		if (!open) return;
		setForm(
			member
				? {
						name: member.name,
						birthDate: member.birthDate ?? '',
						rg: member.rg ?? '',
						cpf: formatCpf(member.cpf),
					}
				: empty,
		);
		setError(null);
		setConfirmDelete(false);
	}, [open, member]);

	const set = (field: keyof typeof empty) => (value: string) =>
		setForm(prev => ({ ...prev, [field]: value }));

	async function handleSubmit(event: FormEvent) {
		event.preventDefault();
		const input: MemberInput = {
			name: form.name.trim(),
			birthDate: form.birthDate || null,
			rg: form.rg.trim() || null,
			cpf: form.cpf.trim() || null,
		};
		setError(null);
		try {
			const saved = member
				? (await updateMember({ variables: { id: member.id, input } })).data
						?.updateMember
				: (await createMember({ variables: { input } })).data?.createMember;
			if (saved) onSaved(saved);
		} catch (err) {
			setError((err as Error).message);
		}
	}

	async function handleDelete() {
		if (!member) return;
		if (!confirmDelete) {
			setConfirmDelete(true);
			return;
		}
		setError(null);
		try {
			await deleteMember({ variables: { id: member.id } });
			onDeleted(member.id);
		} catch (err) {
			setError((err as Error).message);
		}
	}

	const fields = [
		{
			key: 'name',
			label: t('cadastro.nome'),
			type: 'text',
			required: true,
			autoComplete: 'name',
		},
		{ key: 'birthDate', label: t('cadastro.nascimento'), type: 'date' },
		{ key: 'rg', label: t('cadastro.rg'), type: 'text', inputMode: 'numeric' },
		{
			key: 'cpf',
			label: t('cadastro.cpf'),
			type: 'text',
			inputMode: 'numeric',
			placeholder: t('cadastro.cpfPlaceholder'),
		},
	] as const;

	return (
		<Drawer open={open} onOpenChange={onOpenChange} repositionInputs={false}>
			<DrawerContent className="mx-auto max-w-md data-[vaul-drawer-direction=bottom]:max-h-[92dvh] data-[vaul-drawer-direction=bottom]:rounded-t-[28px]">
				<form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
					<DrawerHeader className="px-5 text-left">
						<DrawerTitle className="text-xl font-extrabold">
							{member ? t('cadastro.editar') : t('cadastro.novo')}
						</DrawerTitle>
						<DrawerDescription>{t('cadastro.descricao')}</DrawerDescription>
					</DrawerHeader>

					<div className="flex flex-col gap-4 overflow-y-auto px-5 pb-2">
						{fields.map(field => (
							<div key={field.key} className="flex flex-col gap-2">
								<Label htmlFor={`${id}-${field.key}`}>{field.label}</Label>
								<Input
									id={`${id}-${field.key}`}
									type={field.type}
									required={'required' in field}
									inputMode={'inputMode' in field ? field.inputMode : undefined}
									autoComplete={
										'autoComplete' in field ? field.autoComplete : 'off'
									}
									placeholder={
										'placeholder' in field ? field.placeholder : undefined
									}
									value={form[field.key]}
									onChange={event => set(field.key)(event.target.value)}
								/>
							</div>
						))}
						{error && (
							<p
								role="alert"
								className="rounded-xl bg-destructive/10 px-3.5 py-3 text-sm font-medium text-destructive">
								{error}
							</p>
						)}
					</div>

					<DrawerFooter className="px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
						<Button
							type="submit"
							disabled={busy !== null}
							className="bg-brand-action h-12 rounded-2xl text-[15px] font-bold text-white">
							{busy === 'save' ? t('cadastro.salvando') : t('cadastro.salvar')}
						</Button>
						{member && (
							<Button
								type="button"
								variant="ghost"
								disabled={busy !== null}
								onClick={handleDelete}
								className="h-11 rounded-xl font-semibold text-destructive hover:bg-destructive/10 hover:text-destructive">
								<Trash2 />
								{busy === 'delete'
									? t('cadastro.removendo')
									: confirmDelete
										? t('cadastro.confirmarRemocao')
										: t('cadastro.remover')}
							</Button>
						)}
						<DrawerClose asChild>
							<Button
								type="button"
								variant="outline"
								className="h-11 rounded-xl">
								{t('cadastro.cancelar')}
							</Button>
						</DrawerClose>
					</DrawerFooter>
				</form>
			</DrawerContent>
		</Drawer>
	);
}
