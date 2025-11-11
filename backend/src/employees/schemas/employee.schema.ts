import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Employee {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string; // stored as hashed string ($2b$...)

  // @Prop({ required: true, enum: ['Admin', 'HR', 'Employee'] })
  // role: string;

  @Prop({ required: true, type: String })
role: string;




  @Prop({ type: String, default: null })
  managerId: string | null;

//   @Prop({ required: false })
// position: string;

}

export type EmployeeDocument = Employee & Document;
export const EmployeeSchema = SchemaFactory.createForClass(Employee);
