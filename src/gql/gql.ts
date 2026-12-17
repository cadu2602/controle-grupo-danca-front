/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n\tfragment MemberFields on Member {\n\t\tid\n\t\tname\n\t\tbirthDate\n\t\trg\n\t\tcpf\n\t}\n": typeof types.MemberFieldsFragmentDoc,
    "\n\tquery LoadMembers($search: String) {\n\t\tloadMembers(search: $search) {\n\t\t\t...MemberFields\n\t\t}\n\t}\n": typeof types.LoadMembersDocument,
    "\n\tmutation CreateMember($input: MemberInput!) {\n\t\tcreateMember(input: $input) {\n\t\t\t...MemberFields\n\t\t}\n\t}\n": typeof types.CreateMemberDocument,
    "\n\tmutation UpdateMember($id: ID!, $input: MemberInput!) {\n\t\tupdateMember(id: $id, input: $input) {\n\t\t\t...MemberFields\n\t\t}\n\t}\n": typeof types.UpdateMemberDocument,
    "\n\tmutation DeleteMember($id: ID!) {\n\t\tdeleteMember(id: $id)\n\t}\n": typeof types.DeleteMemberDocument,
};
const documents: Documents = {
    "\n\tfragment MemberFields on Member {\n\t\tid\n\t\tname\n\t\tbirthDate\n\t\trg\n\t\tcpf\n\t}\n": types.MemberFieldsFragmentDoc,
    "\n\tquery LoadMembers($search: String) {\n\t\tloadMembers(search: $search) {\n\t\t\t...MemberFields\n\t\t}\n\t}\n": types.LoadMembersDocument,
    "\n\tmutation CreateMember($input: MemberInput!) {\n\t\tcreateMember(input: $input) {\n\t\t\t...MemberFields\n\t\t}\n\t}\n": types.CreateMemberDocument,
    "\n\tmutation UpdateMember($id: ID!, $input: MemberInput!) {\n\t\tupdateMember(id: $id, input: $input) {\n\t\t\t...MemberFields\n\t\t}\n\t}\n": types.UpdateMemberDocument,
    "\n\tmutation DeleteMember($id: ID!) {\n\t\tdeleteMember(id: $id)\n\t}\n": types.DeleteMemberDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tfragment MemberFields on Member {\n\t\tid\n\t\tname\n\t\tbirthDate\n\t\trg\n\t\tcpf\n\t}\n"): (typeof documents)["\n\tfragment MemberFields on Member {\n\t\tid\n\t\tname\n\t\tbirthDate\n\t\trg\n\t\tcpf\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tquery LoadMembers($search: String) {\n\t\tloadMembers(search: $search) {\n\t\t\t...MemberFields\n\t\t}\n\t}\n"): (typeof documents)["\n\tquery LoadMembers($search: String) {\n\t\tloadMembers(search: $search) {\n\t\t\t...MemberFields\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation CreateMember($input: MemberInput!) {\n\t\tcreateMember(input: $input) {\n\t\t\t...MemberFields\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation CreateMember($input: MemberInput!) {\n\t\tcreateMember(input: $input) {\n\t\t\t...MemberFields\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation UpdateMember($id: ID!, $input: MemberInput!) {\n\t\tupdateMember(id: $id, input: $input) {\n\t\t\t...MemberFields\n\t\t}\n\t}\n"): (typeof documents)["\n\tmutation UpdateMember($id: ID!, $input: MemberInput!) {\n\t\tupdateMember(id: $id, input: $input) {\n\t\t\t...MemberFields\n\t\t}\n\t}\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n\tmutation DeleteMember($id: ID!) {\n\t\tdeleteMember(id: $id)\n\t}\n"): (typeof documents)["\n\tmutation DeleteMember($id: ID!) {\n\t\tdeleteMember(id: $id)\n\t}\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;