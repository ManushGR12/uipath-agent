import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// This is where you would define routes for different pages, but for now it can be empty.
const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }