import { graphql } from '@/gql';
import type { MemberFieldsFragment } from '@/gql/graphql';

export type { MemberInput } from '@/gql/graphql';

export type Member = MemberFieldsFragment;

export const MEMBER_FIELDS = graphql(`
	fragment MemberFields on Member {
		id
		name
		birthDate
		rg
		cpf
	}
`);

export const LOAD_MEMBERS = graphql(`
	query LoadMembers($search: String) {
		loadMembers(search: $search) {
			...MemberFields
		}
	}
`);

export const CREATE_MEMBER = graphql(`
	mutation CreateMember($input: MemberInput!) {
		createMember(input: $input) {
			...MemberFields
		}
	}
`);

export const UPDATE_MEMBER = graphql(`
	mutation UpdateMember($id: ID!, $input: MemberInput!) {
		updateMember(id: $id, input: $input) {
			...MemberFields
		}
	}
`);

export const DELETE_MEMBER = graphql(`
	mutation DeleteMember($id: ID!) {
		deleteMember(id: $id)
	}
`);
