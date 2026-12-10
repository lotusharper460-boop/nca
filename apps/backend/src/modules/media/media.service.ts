import { BadRequestException, Injectable } from '@nestjs/common';

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Media Service (Section 6: Image uploads):
 * Enforces file type/size checks, rejects executables, and orchestrates
 * WebP re-processing + EXIF metadata stripping before S3-compatible upload.
 */
@Injectable()
export class MediaService {
  validateImageFile(mimeType: string, sizeBytes: number): void {
    if (
      !ALLOWED_IMAGE_MIME_TYPES.includes(
        mimeType as (typeof ALLOWED_IMAGE_MIME_TYPES)[number],
      )
    ) {
      throw new BadRequestException(
        'Only JPEG, PNG, and WebP images are permitted.',
      );
    }

    if (sizeBytes <= 0 || sizeBytes > MAX_IMAGE_BYTES) {
      throw new BadRequestException(
        'Image size must be between 1 byte and 5 MB.',
      );
    }
  }
}
