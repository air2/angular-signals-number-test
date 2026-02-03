import { Component, model } from '@angular/core';
import {
  form,
  FormField,
  validateStandardSchema,
} from '@angular/forms/signals';
import { bootstrapApplication } from '@angular/platform-browser';
import * as z from 'zod';

const schema = z.object({
  firstName: z.string(),
  age: z.number().min(10),
});

type SchemaType = z.infer<typeof schema>;

@Component({
  selector: 'app-root',
  template: ` Hello world! 
  <pre>
   min: {{ f.age().min?.()}} 
   </pre>
  <form> <input type="number" [formField]="f.age"></form>`,
  imports: [FormField],
})
export class Playground {
  readonly data = model<SchemaType>({
    firstName: 'test',
    age: 5,
  });

  readonly f = form(this.data, (schemaPath) => {
    validateStandardSchema(schemaPath, schema);
  });
}

bootstrapApplication(Playground);
