import { Outlet } from 'react-router-dom';

import AppBar from './components/AppBar';
import { BottomNav } from './components/BottomNav';

function App() {
	return (
		<div className="bg-brand-page min-h-dvh text-foreground">
			<AppBar />
			<div className="mx-auto flex max-w-5xl">
				<BottomNav />
				<main className="min-w-0 flex-1 px-4.5 pt-6 pb-32 md:px-8 md:pb-12">
					<div className="mx-auto flex max-w-xl flex-col gap-5">
						<Outlet />
					</div>
				</main>
			</div>
		</div>
	);
}

export default App;
