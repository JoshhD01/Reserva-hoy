import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus } from '@nestjs/common';
import { ResenaService } from './resena.service';
import { CreateResenaDto } from './dto/create-resena.dto';
import { UpdateResenaDto } from './dto/update-resena.dto';
import { LibraryApplicationBaseResponse } from '../common/dto/base-common-response.dto';

@Controller('resenas')
export class ResenaController {
  constructor(private readonly resenaService: ResenaService) {}

}