export interface ProvidersType {
  id?: string;
  providerName?: string;
  supportedModels?: string[];
  latencyMs?: number;
  successRate?: number;
  isConnected?: boolean;
  lastHealthCheck?: Date;
}
