import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateUserDto } from './dtos/createUser.dto';

@Controller('users')
export class UsersController {

    @Post()
    async createUsers(
        @Body() createUser: CreateUserDto){
       return createUser
    }
}
