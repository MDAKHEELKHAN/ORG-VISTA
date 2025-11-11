import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}


  async findByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({ email }).exec();
  }

  async create(data: any): Promise<User> {
    const newUser = new this.userModel(data);
    return newUser.save();
  }


  async findAll(): Promise<User[]> {
    return this.userModel.find().exec();
  }

 
  async findById(id: string): Promise<User | null> {
    return this.userModel.findById(id).exec();
  }

  
  async update(id: string, data: any): Promise<User | null> {
    return this.userModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  
  async delete(id: string): Promise<any> {
    return this.userModel.findByIdAndDelete(id).exec();
  }
}
