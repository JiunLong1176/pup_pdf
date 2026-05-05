export type Stage = 'idle' | 'combining' | 'done';
export type HeadMood = 'happy' | 'smile' | 'tongue' | 'sleepy' | 'o';

export interface PdfFile {
  id: string;
  name: string;
  size: number;
  pages: number;
  file: File;
}
