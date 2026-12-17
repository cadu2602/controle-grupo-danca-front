// Dados de exemplo enquanto o app não tem back-end.

export const MONTHS = [
	'janeiro',
	'fevereiro',
	'marco',
	'abril',
	'maio',
	'junho',
	'julho',
	'agosto',
	'setembro',
	'outubro',
	'novembro',
	'dezembro',
] as const;

export type MonthKey = (typeof MONTHS)[number];

export interface Member {
	id: string;
	name: string;
	birthDate: string;
	rg: string;
	cpf: string;
}

export const members: Member[] = [
	{
		id: '1',
		name: 'Carlos Eduardo',
		birthDate: '26/02/2002',
		rg: '123456789',
		cpf: '98765432100',
	},
	{
		id: '2',
		name: 'Luiz',
		birthDate: '14/05/2001',
		rg: '223456789',
		cpf: '12345678912',
	},
	{
		id: '3',
		name: 'Ronan',
		birthDate: '03/09/2003',
		rg: '323456789',
		cpf: '45678987070',
	},
	{
		id: '4',
		name: 'Fernando',
		birthDate: '21/11/2000',
		rg: '423456789',
		cpf: '32165404545',
	},
	{
		id: '5',
		name: 'João',
		birthDate: '08/07/2002',
		rg: '523456789',
		cpf: '74185259393',
	},
	{
		id: '6',
		name: 'Henrique',
		birthDate: '30/01/2004',
		rg: '623456789',
		cpf: '96385221818',
	},
	{
		id: '7',
		name: 'Ana',
		birthDate: '12/03/2003',
		rg: '723456789',
		cpf: '15975376464',
	},
	{
		id: '8',
		name: 'Beatriz',
		birthDate: '19/10/2001',
		rg: '823456789',
		cpf: '35795138181',
	},
	{
		id: '9',
		name: 'Marina',
		birthDate: '05/06/2002',
		rg: '923456789',
		cpf: '25845690707',
	},
	{
		id: '10',
		name: 'Paula',
		birthDate: '27/08/2000',
		rg: '103456789',
		cpf: '85274145656',
	},
];

const allIds = members.map(m => m.id);
const except = (...ids: string[]) => allIds.filter(id => !ids.includes(id));

/** Ids dos integrantes que pagaram em cada mês. */
export const initialPayments: Record<MonthKey, string[]> = {
	janeiro: allIds,
	fevereiro: allIds,
	marco: except('4'),
	abril: except('4', '6'),
	maio: except('5'),
	junho: allIds,
	julho: except('10'),
	agosto: allIds,
	setembro: except('3'),
	outubro: except('6'),
	novembro: allIds,
	dezembro: except('4', '6'),
};
