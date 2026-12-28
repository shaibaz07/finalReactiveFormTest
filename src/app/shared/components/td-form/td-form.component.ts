import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-td-form',
  templateUrl: './td-form.component.html',
  styleUrls: ['./td-form.component.scss']
})
export class TDFormComponent implements OnInit {

  @ViewChild('signUpForm') signUpForm !: NgForm

  constructor() { }

  ngOnInit(): void {
  }

}
