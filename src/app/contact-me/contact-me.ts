import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslateDirective, TranslatePipe, TranslateService } from '@ngx-translate/core';


export function noLeadingSpaceValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (typeof control.value === 'string' && control.value.startsWith(' ')) {
      return { noLeadingSpace: true };
    }
    return null;
  };
}

@Component({
  imports: [ReactiveFormsModule, TranslatePipe, TranslateDirective, RouterLink],
  selector: 'app-contact-me',
  styleUrl: './contact-me.scss',
  templateUrl: './contact-me.html',
})

export class ContactMe {

  router = inject(Router);
  fb = inject(FormBuilder);
  sentForm: boolean = false;

  userForm = this.fb.group({
      name:['',[Validators.required,  noLeadingSpaceValidator()]],
      email:['',[Validators.required, Validators.email, Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$'), noLeadingSpaceValidator()]] ,
      message:['',[Validators.required, Validators.maxLength(200), noLeadingSpaceValidator()]],
      policycheck:[false,Validators.requiredTrue]
  })

  formSubmit()
  {
    if(this.userForm.invalid)
    {
      console.log(this.userForm.value);
      this.router.navigate(['']);
    }
  }

  formReset()
  {
    this.userForm.reset();
  }

  get email(){
    return this.userForm.get("email")
  }
get showPolicyError(): boolean {
  const control = this.userForm.controls['policycheck'];
  return control.touched && !!control.errors?.['required'];
}

}
