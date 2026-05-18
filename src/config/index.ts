import dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

dotenv.config();

export interface EnvConfig {
  displayName: string;
  baseUrl: string;
  apiUrl: string;
  loginPath: string;
  username: string;
  password: string;
}

const environment = (process.env.ENVIRONMENT ?? 'sint').toLowerCase();
const opco = process.env.OPCO ?? 'AUTH_POC';

const configPath = path.join(__dirname, 'env', environment, opco, 'config.json');

if (!fs.existsSync(configPath)) {
  throw new Error(
    `No config found for ENVIRONMENT="${environment}" OPCO="${opco}".\n` +
      `Expected: ${configPath}`,
  );
}

const envConfig = JSON.parse(fs.readFileSync(configPath, 'utf-8')) as EnvConfig;

export const config = {
  environment,
  opco,
  ...envConfig,
  logging: { level: process.env.LOG_LEVEL ?? 'INFO' },
};
