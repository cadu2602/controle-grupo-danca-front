import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
	schema: process.env.VITE_API_URL ?? 'http://localhost:8080/query',
	documents: ['src/**/*.{ts,tsx}', '!src/gql/**'],
	ignoreNoDocuments: true,
	generates: {
		'./src/gql/': {
			preset: 'client',
			config: {
				useTypeImports: true,
				enumsAsTypes: true,
				avoidOptionals: { field: true },
				scalars: { Date: 'string' },
			},
			presetConfig: {
				fragmentMasking: false,
			},
		},
	},
};

export default config;
