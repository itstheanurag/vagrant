import {
    PipeTransform,
    Injectable,
    ArgumentMetadata,
    BadRequestException,
  } from '@nestjs/common';
  import { validate } from 'class-validator';
  import { plainToInstance } from 'class-transformer';
  
  @Injectable()
  export class ValidationPipe implements PipeTransform<any> {
    async transform(value: any, metadata: ArgumentMetadata) {
      const { metatype } = metadata;
  
      if (!metatype || !this.toValidate(metatype)) {
        return value;
      }
      const object = plainToInstance(metatype, value);
      const errors = await validate(object);
      if (errors.length) {
        const formatError = this.formatError(errors);
        throw new BadRequestException({
          message: 'Validation Erorr',
          errors: formatError,
        });
      }
      return value;
    }
  
    private toValidate(metatype: Function): boolean {
      const types: Function[] = [String, Boolean, Number, Array, Object];
      return !types.includes(metatype);
    }
  
    private formatError(errors: any[]) {
      const errorsToSend = {};
      for (let error of errors) {
        const { property, constraints } = error;
        const messages = Object.values(constraints);
        errorsToSend[property] = messages;
      }
      return errorsToSend;
    }
  }