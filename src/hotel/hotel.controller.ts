import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus } from '@nestjs/common';
import { HotelService } from './hotel.service';
import { CreateHotelDto } from './dto/create-hotel.dto';
import { UpdateHotelDto } from './dto/update-hotel.dto';
import { LibraryApplicationBaseResponse } from '../common/dto/base-common-response.dto';

@Controller('hoteles')
export class HotelController {
  constructor(private readonly hotelService: HotelService) {}
}
