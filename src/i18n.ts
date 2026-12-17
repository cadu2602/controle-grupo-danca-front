import i18n from 'i18next';

import { initReactI18next } from 'react-i18next';

import LanguageDetector from 'i18next-browser-languagedetector';

i18n
	.use(LanguageDetector)
	.use(initReactI18next)
	.init({
		debug: import.meta.env.DEV,
		fallbackLng: 'br',
		interpolation: {
			escapeValue: false,
		},
		resources: {
			br: {
				translation: {
					nome: 'Nome',
					pago: 'Pago',
					meses: {
						janeiro: 'Janeiro',
						fevereiro: 'Fevereiro',
						marco: 'Março',
						abril: 'Abril',
						maio: 'Maio',
						junho: 'Junho',
						julho: 'Julho',
						agosto: 'Agosto',
						setembro: 'Setembro',
						outubro: 'Outubro',
						novembro: 'Novembro',
						dezembro: 'Dezembro',
					},
					mensalidadeMes: 'Mensalidades por mês',
					sair: 'Sair',
					alterarTema: 'Alterar tema',
					mostrarMeses: 'Mostrar todos os meses',
					integrantes: {
						mostrar: 'Mostrar integrantes',
						ocultar: 'Ocultar integrantes',
					},
					app: {
						nome: 'Grupo de Dança',
						logo: 'Página inicial',
					},
					nav: {
						principal: 'Navegação principal',
						inicio: 'Início',
						mensalidades: 'Mensalidades',
						integrantes: 'Integrantes',
						caixa: 'Caixa',
					},
					perfil: {
						abrir: 'Abrir perfil',
						administrador: 'Administrador',
						temaEscuro: 'Tema escuro',
					},
					inicio: {
						ola: 'Olá!',
						temporada: '{{mes}} · Temporada {{ano}}',
						mesAtual: 'Mês atual · {{mes}}',
						mensalidadesPagas: 'mensalidades pagas',
						pagas: 'Pagas',
						pendentes: 'Pendentes',
						verTodos: 'Ver todos',
						porMes: 'Por mês',
						todosMeses: 'Todos os meses',
						ninguemPendente: 'Ninguém pendente este mês.',
					},
					mensalidades: {
						titulo: 'Mensalidades',
						xDeY: '{{pagas}} de {{total}} pagas',
						completo: 'Completo',
						umPendente: '1 pendente',
						nPendentes: '{{count}} pendentes',
						verIntegrantes: 'Ver integrantes',
						faltaUm: '1 integrante ainda não pagou',
						faltamN: '{{count}} integrantes ainda não pagaram',
						todosPagaram: 'Todos pagaram este mês',
						escolherMes: 'Escolher mês',
						filtrar: 'Filtrar integrantes',
						todos: 'Todos',
						pagos: 'Pagos',
						pendentes: 'Pendentes',
						pendente: 'Pendente',
						marcarPago: 'Marcar pago',
						desfazer: 'Desfazer',
						nenhum: 'Nenhum integrante neste filtro.',
					},
					pagamento: {
						titulo: 'Confirmar pagamento',
						referente: 'Mensalidade de {{mes}}',
						data: 'Data do pagamento',
						confirmar: 'Confirmar pagamento',
						cancelar: 'Cancelar',
					},
					integrantesPagina: {
						grupo: 'Grupo',
						titulo: 'Integrantes',
						ativos: '{{count}} ativos',
						buscar: 'Buscar por nome',
						adicionar: 'Adicionar integrante',
						nascimento: 'Nascimento',
						cpf: 'CPF',
						mostrarMais: 'Mostrar mais {{count}}',
						nenhum: 'Nenhum integrante com esse nome.',
						exportar: 'Exportar PDF',
						maisOpcoes: 'Mais opções',
					},
					caixa: {
						titulo: 'Livro caixa',
						emBreve: 'Em breve: entradas e saídas do grupo.',
					},
				},
			},
		},
	});

export default i18n;
