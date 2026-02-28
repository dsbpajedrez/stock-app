import { Body, Controller, Delete, Get, Post, Put } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from 'src/user/entities/User.entity';
import { UserDTO } from 'src/user/DTOs/UserDTO';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get("users")
    async getAll(): Promise<User[]> {
        return await this.userService.getAll();
    }

    @Get("user")
    async getOne(id: number): Promise<User> {
        return await this.userService.getOne(id);
    }

    @Post("register")
    async register(@Body() body: UserDTO) {
        return await this.userService.register(body);
    }

    @Put("update")
    async update(id: number, @Body() body: UserDTO) {
        return await this.userService.update(id, body);
    }

    @Delete("delete")
    async delete(id: number) {
        await this.userService.delete(id);
        return { message: 'User deleted successfully' };
    }

}
