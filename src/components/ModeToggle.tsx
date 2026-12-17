import { Moon, Sun } from 'lucide-react';

import { Switch } from '@/components/ui/switch';
import { useTheme } from '@/hooks/ThemeProvider';

export function ModeToggle({ id }: { id?: string }) {
	const { theme, setTheme } = useTheme();
	const isDark =
		theme === 'dark' ||
		(theme === 'system' &&
			window.matchMedia('(prefers-color-scheme: dark)').matches);

	return (
		<Switch
			id={id}
			checked={isDark}
			onCheckedChange={checked => setTheme(checked ? 'dark' : 'light')}
			checkedIcon={<Moon size={12} className="text-brand-blue" />}
			uncheckedIcon={<Sun size={12} className="text-amber-600" />}
			className="h-7 w-12 data-[state=checked]:bg-brand-action data-[state=unchecked]:bg-input [&>span]:size-6 [&>span]:data-[state=checked]:translate-x-5"
		/>
	);
}
