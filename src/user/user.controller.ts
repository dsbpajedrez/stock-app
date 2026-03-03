import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from 'src/user/entities/User.entity';
import { UserDTO } from 'src/user/DTOs/UserDTO';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get("all")
    async getAll(): Promise<User[]> {
        return await this.userService.getAll();
    }

    @Get(":id")
    async getOne(@Param('id') id: number): Promise<User> {
        return await this.userService.getOne(id);
    }

    @Post("register")
    async register(@Body() body: UserDTO) {
        return await this.userService.register(body);
    }

    @Put("update/:id")
    async update(@Param('id') id: number, @Body() body: UserDTO) {
        return await this.userService.update(id, body);
    }

    @Delete("delete/:id")
    async delete(@Param('id') id: number) {
        await this.userService.delete(id);
        return { message: 'User deleted successfully' };
    }


}
