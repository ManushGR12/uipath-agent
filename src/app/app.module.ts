import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // <-- 1. IMPORT THIS LINE

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LookupComponent } from './component/lookup/lookup.component';

@NgModule({
  declarations: [
    AppComponent,
    LookupComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule // <-- 2. ADD THIS TO THE IMPORTS ARRAY
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }