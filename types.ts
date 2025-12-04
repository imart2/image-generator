export enum AspectRatio {
  Square = "1:1",
  Landscape = "16:9",
  Portrait = "9:16",
  StandardLandscape = "4:3",
  StandardPortrait = "3:4"
}

export interface GeneratedImage {
  id: string;
  prompt: string;
  base64: string;
  timestamp: number;
  aspectRatio: AspectRatio;
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  currentImage: GeneratedImage | null;
}