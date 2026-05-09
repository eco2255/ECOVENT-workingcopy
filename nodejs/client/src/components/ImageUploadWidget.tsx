import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Upload, Trash2, Loader2 } from 'lucide-react';
import { trpc } from '@/lib/trpc';

interface ImageUploadProps {
  onImageUpload: (imageUrl: string) => void;
  type?: 'product' | 'project' | 'service';
  currentImage?: string | null;
}

export function ImageUploadWidget({
  onImageUpload,
  type = 'product',
  currentImage,
}: ImageUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const uploadMutation = trpc.admin.images.upload.useMutation();
  const deleteMutation = trpc.admin.images.delete.useMutation();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64 = e.target?.result?.toString().split(',')[1];
      if (!base64) return;

      try {
        const result = await uploadMutation.mutateAsync({
          file: base64,
          fileName: file.name,
          type,
        });

        onImageUpload(result.imageUrl);
        setFile(null);
        alert('تم تحميل الصورة بنجاح');
      } catch (error) {
        alert('فشل تحميل الصورة: ' + error);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDelete = async () => {
    if (!preview) return;

    try {
      await deleteMutation.mutateAsync({
        imageUrl: preview,
      });
      setPreview(null);
      onImageUpload('');
      alert('تم حذف الصورة بنجاح');
    } catch (error) {
      alert('فشل حذف الصورة: ' + error);
    }
  };

  return (
    <Card className="p-6 w-full max-w-md">
      <div className="space-y-4">
        {/* Preview */}
        {preview && (
          <div className="relative w-full h-48 bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={preview}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* File Input */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id="image-input"
          />
          <label
            htmlFor="image-input"
            className="cursor-pointer flex flex-col items-center gap-2"
          >
            <Upload className="w-6 h-6 text-gray-400" />
            <span className="text-sm text-gray-600">
              اضغط لاختيار صورة أو اسحب وأفلت
            </span>
          </label>
        </div>

        {/* Selected File Name */}
        {file && <p className="text-sm text-gray-600">الملف: {file.name}</p>}

        {/* Buttons */}
        <div className="flex gap-2">
          <Button
            onClick={handleUpload}
            disabled={!file || uploadMutation.isPending}
            className="flex-1"
          >
            {uploadMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                جاري التحميل...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                حمل الصورة
              </>
            )}
          </Button>

          {preview && (
            <Button
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              variant="destructive"
              className="flex-1"
            >
              {deleteMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  جاري الحذف...
                </>
              ) : (
                <>
                  <Trash2 className="w-4 h-4 mr-2" />
                  حذف
                </>
              )}
            </Button>
          )}
        </div>

        {/* Current Image URL */}
        {preview && (
          <div className="bg-gray-50 p-3 rounded">
            <p className="text-xs text-gray-600 mb-1">عنوان الصورة:</p>
            <code className="text-xs break-all">{preview}</code>
          </div>
        )}
      </div>
    </Card>
  );
}
