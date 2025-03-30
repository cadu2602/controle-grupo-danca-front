import CardContent from '@/components/card/CardContent';
import { DataTable } from '@/components/mensalidades/DataTable';
import { Button } from '@/components/ui/button';
import type { ColumnDef } from '@tanstack/react-table';

import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { FaRegFilePdf } from 'react-icons/fa6';

// Registrar as fontes necessárias para o PDF
pdfMake.vfs = pdfFonts.vfs;

interface Member {
	name: string;
	dateBirth: string;
	rg: string;
	cpf: string;
}

const Members = () => {
	const members: Member[] = [
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
		{
			name: 'Carlos',
			dateBirth: '26/02/2002',
			rg: '123456789',
			cpf: '987654321',
		},
	];

	const columns: ColumnDef<Member>[] = [
		{
			accessorKey: 'name',
			header: 'Nome',
		},
		{
			accessorKey: 'rg',
			header: 'RG',
		},
		{
			accessorKey: 'cpf',
			header: 'CPF',
		},
	];

	const generatePDF = () => {
		const tableBody = [
			['Nome', 'Data de nascimento', 'RG', 'CPF'],
			...members.map(member => [
				{ text: member.name },
				{ text: member.dateBirth },
				{ text: member.rg },
				{ text: member.cpf },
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
	return (
		<div className="pb-10!">
			<Button
				onClick={generatePDF}
				className="mb-6 ml-3 bg-[#00205E]! dark:bg-[#007AFF]! text-white">
				<FaRegFilePdf />
				Gerar PDF
			</Button>
			<CardContent className="px-3 pb-1" title="Integrantes">
				<DataTable data={members} columns={columns} />
			</CardContent>
		</div>
	);
};

export default Members;
