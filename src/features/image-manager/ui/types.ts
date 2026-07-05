export type UploadApiFunction = (formData: FormData) => Promise<string>;

export interface ImageManagerProps {
  images: string[];
  onChange: (images: string[]) => void;
  uploadApi: UploadApiFunction;
  maxImages?: number;
  isEditing: boolean;
  onPreview: (url: string) => void;
  accept?: string[];
  scope?: string;
  className?: string;
  disabled?: boolean;
}
