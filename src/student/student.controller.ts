/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable prettier/prettier */
import { Body, Controller, Get, Post } from '@nestjs/common';
import { StudentService } from './student.service';
import { Student } from './student.schema';

@Controller('student')
export class StudentController {
    constructor(private readonly studentService: StudentService) { }

    @Post()
    async addStudent(@Body() data: Partial<Student>) {
        console.log(data);
        return this.studentService.createStudent(data)
    }

    @Get()
    async getAllStudents() {
        return this.studentService.getAllStudents()
    }
}
