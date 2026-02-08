import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SummaryPipe } from './shared/pipes/summary.pipe';
import { FilterPipe } from './shared/pipes/filter.pipe';
import { FormsModule } from '@angular/forms';
import { CssHilighterDirective } from './shared/directives/cssHilighter.directive';
import { AdvanceCssHilighterDirective } from './shared/directives/advanceCssHilighter.directive';
import { LowerCaseDirective } from './shared/directives/lowerCase.directive';

@NgModule({
  declarations: [
    AppComponent,
    SummaryPipe,
    FilterPipe,
    CssHilighterDirective,
    AdvanceCssHilighterDirective,
    LowerCaseDirective
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
