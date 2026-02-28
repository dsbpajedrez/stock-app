import { Body, Controller, Post } from '@nestjs/common';

@Controller('login')
export class LoginController {
    
    @Post()
    login(@Body() body: UserDto) {
        const users: UserDto[] = [
        {
            username: 'admin',
            password: 'admin123',
        }
    ]
        const { username, password } = body;
        const userRequested = users.find(user => user.username === username)
        if (!userRequested) {
            return {
                message: 'User not found',
            }
        }
        if (userRequested.password !== password) {
            return {
                message: 'Invalid credentials',
            }
        }
        return {
            message: 'Login successful',
        }

    }
}
