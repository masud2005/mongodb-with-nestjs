/* eslint-disable prettier/prettier */
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema({ timestamps: true, versionKey: false })
export class Student extends Document {
    @Prop({ required: true })
    name: string

    @Prop({ required: true })
    email: string

    @Prop()
    age: number
}

export const StudentSchema = SchemaFactory.createForClass(Student);