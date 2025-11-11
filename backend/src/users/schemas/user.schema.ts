import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string; // will be hashed

  @Prop({ enum: ['Admin', 'HR', 'Employee'], default: 'Employee' })
  role: string;

  @Prop({ type: String, default: null })
  managerId: string; // id of manager

  @Prop({ type: String, default: '#cccccc' })
  color: string; // level colour
}

export const UserSchema = SchemaFactory.createForClass(User);
