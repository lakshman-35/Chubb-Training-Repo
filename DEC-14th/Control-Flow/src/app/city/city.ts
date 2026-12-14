import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-city',
  styleUrl: './city.css',
  templateUrl: './city.html',
})
export class City {
  cities = ['Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Chennai'];

  selectCity(city : string){
    this.cities=this.cities.filter(c => c !== city);
  }

  clearAll(){
    this.cities = [];
  }

  isShow = true;

  Show(){
    this.isShow = true;
  }

  Hide(){
    this.isShow = false;
  } 

}
