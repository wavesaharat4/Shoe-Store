import {
  Controller, Post, UploadedFile, UseInterceptors, BadRequestException
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

function fileNameSanitizer(original: string) {
  return original.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-.]/g, '');
}

@Controller('upload')
export class UploadController {
  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: 'uploads',
        filename: (_, file, cb) => {
          const name = fileNameSanitizer(file.originalname.replace(extname(file.originalname), ''));
          const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${name}-${unique}${extname(file.originalname)}`);
        },
      }),
      limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
      fileFilter: (_, file, cb) => {
        const ok = /image\/(png|jpe?g|webp|gif)/.test(file.mimetype);
        cb(ok ? null : new BadRequestException('Invalid file type'), ok);
      },
    }),
  )
  upload(@UploadedFile() file?: Express.Multer.File) {
    if (!file) throw new BadRequestException('No file uploaded');
    const base = process.env.BASE_URL ?? 'http://localhost:3000';
    return {
      filename: file.filename,
      url: `${base}/uploads/${file.filename}`, // << เก็บค่านี้ลง DB
    };
  }
}
