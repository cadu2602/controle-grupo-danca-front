import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import './i18n';
import { PaymentsProvider } from '@/hooks/PaymentsProvider';
import { ThemeProvider } from '@/hooks/ThemeProvider';
import CashBook from '@/pages/CashBook.tsx';
import Home from '@/pages/Home.tsx';
import Members from '@/pages/Members.tsx';
import MonthlyFees from '@/pages/MonthlyFees.tsx';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';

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

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
			<PaymentsProvider>
				<RouterProvider router={router} />
			</PaymentsProvider>
		</ThemeProvider>
	</StrictMode>,
);
