import type { ConfigFile } from '@rtk-query/codegen-openapi';

const config: ConfigFile = {
  schemaFile: 'http://localhost:3000/api-json',
  apiFile: './src/store/api/emptyApi.ts',
  apiImport: 'emptySplitApi',
  outputFile: './src/store/api/generatedApi.ts',
  exportName: 'api',
  hooks: true,
  tag: true,
};

export default config;
