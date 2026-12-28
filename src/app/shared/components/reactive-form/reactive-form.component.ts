import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { get } from 'http';
import { CustomRegex } from '../../const/validators.pattern';

@Component({
  selector: 'app-reactive-form',
  templateUrl: './reactive-form.component.html',
  styleUrls: ['./reactive-form.component.scss']
})
export class ReactiveFormComponent implements OnInit {

  signUpForm !: FormGroup

  gender: string[] = ['male', 'female', 'others']
  country: string[] = ['india', 'newzland', 'england', 'soutAfrica', 'spain', 'dubai', 'iran', 'srilanka']
  constructor() { }

  ngOnInit(): void {
    this.createSignUpForm()
    this.isAddressToggle()
    this.addCurrAddress()
    

  }

  createSignUpForm() {
    this.signUpForm = new FormGroup({
      username: new FormControl(null, [Validators.required, Validators.pattern(CustomRegex.username)]),
      email: new FormControl(null, [Validators.required, Validators.pattern(CustomRegex.email)]),
      gender: new FormControl("male"),

      Address: new FormGroup({
        currentAdd: new FormGroup
          ({
            country: new FormControl('india', [Validators.required]),
            state: new FormControl(null, [Validators.required]),
            city: new FormControl(null, [Validators.required]),
            pincode: new FormControl(null, [Validators.required])
          }),
        permanentAdd: new FormGroup({
          country: new FormControl('india', [Validators.required]),
          state: new FormControl(null, [Validators.required]),
          city: new FormControl(null, [Validators.required]),
          pincode: new FormControl(null, [Validators.required])
        }),
        isAddressSame: new FormControl({ value: false, disabled: true })
      }),
      skills: new FormArray([new FormControl(null, [Validators.required])])
    })
  }

  get skills(){
    return this.signUpForm.get('skills') as FormArray
  }

  isAddressToggle() {
    let currAddd = this.signUpForm.get('Address')?.get('currentAdd')
    let isAdd = this.signUpForm.get('Address')?.get('isAddressSame')

    currAddd?.valueChanges
      .subscribe(res => {
        console.log(res)

        if (currAddd?.valid) {
          isAdd?.enable()
        } else {
          isAdd?.disable()
          isAdd?.reset()
        }
      })


  }


  addCurrAddress() {
    let currAddd = this.signUpForm.get('Address')?.get('currentAdd')
    let perAdd = this.signUpForm.get('Address')?.get('permanentAdd')
    let isAdd = this.signUpForm.get('Address')?.get('isAddressSame')

    isAdd?.valueChanges
      .subscribe(res => {

        if (res) {
          perAdd?.patchValue(currAddd?.value)
          perAdd?.disable()
        }else{
          perAdd?.reset()
          perAdd?.enable()
        }

      })


  }

  get f() {
    return this.signUpForm.controls
  }


  onSubmit(){
    if(this.signUpForm.invalid){
      this.signUpForm.markAllAsTouched()
      return
    }
    console.log(this.signUpForm)

    
    
  }
}


