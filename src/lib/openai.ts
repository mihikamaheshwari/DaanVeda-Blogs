// lib/openai.ts
import { AzureOpenAI } from 'openai';

const openai = new AzureOpenAI({
  apiKey: process.env.AZURE_API_KEY || 'dummy-key-for-build',
  apiVersion: '2024-02-15-preview',
  endpoint: process.env.AZURE_ENDPOINT || 'https://dummy.openai.azure.com/',
});

export default openai;