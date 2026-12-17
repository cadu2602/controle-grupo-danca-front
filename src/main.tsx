import { ApolloProvider } from '@apollo/client/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import { PaymentsProvider } from '@/hooks/PaymentsProvider';
import { ThemeProvider } from '@/hooks/ThemeProvider';
import { apolloClient } from '@/lib/apollo';
import CashBook from '@/pages/CashBook';
import Home from '@/pages/Home';
import Members from '@/pages/Members';
import MonthlyFees from '@/pages/MonthlyFees';

import App from './App';
import './i18n';
import './index.css';

const router = createBrowserRouter([
	{
		path: '/',
		element: <App />,
		children: [
			{
				path: '/',
				element: <Home />,
			},
			{
				path: 'mensalidades',
				element: <MonthlyFees />,
			},
			{
				path: 'integrantes',
				element: <Members />,
			},
			{
				path: 'livro-caixa',
				element: <CashBook />,
			},
		],
	},
]);

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Elemento #root não encontrado.');

createRoot(rootElement).render(
	<StrictMode>
		<ApolloProvider client={apolloClient}>
			<ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
				<PaymentsProvider>
					<RouterProvider router={router} />
				</PaymentsProvider>
			</ThemeProvider>
		</ApolloProvider>
	</StrictMode>,
);
