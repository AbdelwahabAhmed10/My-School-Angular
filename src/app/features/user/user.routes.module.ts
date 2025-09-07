import { Route , RouterModule , Routes } from "@angular/router";
import { NgModule } from "@angular/core";
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { NewsComponent } from './components/news/news.component';
import { EventsComponent } from './components/events/events.component';
import { StudentslifeComponent } from './components/studentslife/studentslife.component';
import { Error404Component } from './shared/error404/error404.component';
import { AlumniComponent } from './components/alumni/alumni.component';
import { ContactComponent } from './components/contact/contact.component';
import { AdmissionsComponent } from './components/about/admissions/admissions.component';
import { AcademicsComponent } from './components/about/academics/academics.component';
import { CapusFacilitiesComponent } from './components/about/capus-facilities/capus-facilities.component';
import { FacultyStuffComponent } from './components/about/faculty-stuff/faculty-stuff.component';
import { UserLayoutsComponent } from "./layouts/user-layouts/user-layouts.component";

const route : Routes = [
  {path:"",component:UserLayoutsComponent , children:[
      {path:'hero', component:HeroComponent},
  {path:'about', component:AboutComponent},
  {path:'news', component:NewsComponent},
  {path:'studentlife', component:StudentslifeComponent},
  {path:'events', component:EventsComponent},
  {path:'alumni', component:AlumniComponent},
  {path:'contact', component:ContactComponent},
  {path:'admissions', component:AdmissionsComponent},
  {path:'academics', component:AcademicsComponent},
  {path:'campus-facilities', component:CapusFacilitiesComponent},
  {path:'faculty-staff', component:FacultyStuffComponent},
  {path:"" , redirectTo: 'hero', pathMatch:'full'},
  {path:"**" , component:Error404Component}
  ]}

]

@NgModule({
  imports : [RouterModule.forChild(route)],
  exports : [RouterModule]
})
export class UserModule {}
