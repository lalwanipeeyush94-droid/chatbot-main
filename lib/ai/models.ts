export const DEFAULT_CHAT_MODEL = "meta-llama/llama-3.3-70b-instruct";

export type ModelCapabilities = {
  tools: boolean;
  vision: boolean;
  reasoning: boolean;
};

export type ChatModel = {
  id: string;
  name: string;
  provider: string;
  description: string;
  gatewayOrder?: string[];
  reasoningEffort?: "none" | "minimal" | "low" | "medium" | "high";
};

export const titleModel: ChatModel = {
  id: "meta-llama/llama-3.1-8b-instruct",
  name: "Llama 3.1 8B",
  provider: "openrouter",
  description: "Fast model for title generation",
};

export const chatModels: ChatModel[] = [
  {
    id: "meta-llama/llama-3.3-70b-instruct",
    name: "Llama 3.3 70B",
    provider: "openrouter",
    description: "Versatile and capable open-source model",
  },
  {
    id: "meta-llama/llama-3.1-8b-instruct",
    name: "Llama 3.1 8B",
    provider: "openrouter",
    description: "Fast model",
  },
  {
    id: "mistralai/mixtral-8x7b-instruct",
    name: "Mixtral 8x7B",
    provider: "openrouter",
    description: "Mixture of experts model",
  }
];

export async function getCapabilities(): Promise<
  Record<string, ModelCapabilities>
> {
  const results = chatModels.map((model) => {
    return [
      model.id,
      {
        tools: true, 
        vision: false, 
        reasoning: false,
      },
    ];
  });

  return Object.fromEntries(results);
}

export const isDemo = process.env.IS_DEMO === "1";

export type GatewayModelWithCapabilities = ChatModel & {
  capabilities: ModelCapabilities;
};

export async function getAllGatewayModels(): Promise<
  GatewayModelWithCapabilities[]
> {
  return chatModels.map((m) => ({
    ...m,
    capabilities: {
      tools: true,
      vision: false,
      reasoning: false,
    },
  }));
}

export function getActiveModels(): ChatModel[] {
  return chatModels;
}

export const allowedModelIds = new Set(chatModels.map((m) => m.id));

export const modelsByProvider = chatModels.reduce(
  (acc, model) => {
    if (!acc[model.provider]) {
      acc[model.provider] = [];
    }
    acc[model.provider].push(model);
    return acc;
  },
  {} as Record<string, ChatModel[]>
);
