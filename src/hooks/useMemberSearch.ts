import { useQuery } from '@apollo/client/react';
import { useEffect, useState } from 'react';

import { LOAD_MEMBERS, type Member } from '@/api/members';

const DEBOUNCE_MS = 300;

/**
 * Busca integrantes na API (por nome ou CPF) com um pequeno atraso enquanto
 * a pessoa digita. Com o termo vazio devolve `results: null`.
 */
export function useMemberSearch(term: string) {
	const query = term.trim();
	const [search, setSearch] = useState(query);

	useEffect(() => {
		const timer = setTimeout(() => setSearch(query), DEBOUNCE_MS);
		return () => clearTimeout(timer);
	}, [query]);

	const { data, previousData, loading, error } = useQuery(LOAD_MEMBERS, {
		variables: { search },
		skip: !query || !search,
	});

	if (!query) return { results: null, loading: false, error: null };

	const results: Member[] | null = (data ?? previousData)?.loadMembers ?? null;

	return {
		results,
		loading: loading || search !== query,
		error: error?.message ?? null,
	};
}
