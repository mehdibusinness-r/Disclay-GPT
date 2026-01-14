
export type MessageRole = 'user' | 'model' | 'system';

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface Message {
  id: string;
  role: MessageRole;
  text: string;
  image?: string;
  isImageGeneration?: boolean;
  isProcessing?: boolean;
  sources?: { title: string; url: string }[];
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  isCameraOpen: boolean;
}
