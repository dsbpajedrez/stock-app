import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserDTO } from 'src/user/DTOs/UserDTO';
import { User } from 'src/user/entities/User.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>
    ) {}

    async delete(id: number): Promise<void> {
        const user = await this.getOne(id);
        if (!user) {
            throw new Error('User not found');
        }
        await this.userRepository.remove(user);
    }

    async getAll(): Promise<User[]> {
        return this.userRepository.find();
    }

    async getOne(id: number): Promise<User> {
        const user = await this.userRepository.findOne({
            where: { id}
    })
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }
    

    async register(user: UserDTO) {
        const existingUser = await this.userRepository.findOne({ where: { email: user.email}})
        if(existingUser) {
            throw new Error('User already exists');
        }
        const userCreate = this.userRepository.create({
            name: user.name,
            email: user.email,
            password: user.password,
            role: user.role,
            phone: user.phone
        });
        await this.userRepository.save(userCreate);
        return user;        
    }

    async update(id: number, user: UserDTO): Promise<User> {
        const userUpdate = await this.getOne(id);
        if (!userUpdate) {
            throw new NotFoundException('User not found');
        }   
        const userToUpdate = {
            ...userUpdate,
            ...user
        }
        await this.userRepository.save(userToUpdate);
        return userToUpdate;

        }

}
