import { MatInputModule } from '@angular/material/input';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { StockService } from 'src/app/_services/stock.service';

import { AppComponent } from './app.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { ChartModule, HIGHCHARTS_MODULES } from 'angular-highcharts';
import stock from 'highcharts/modules/stock.src';
import more from 'highcharts/highcharts-more.src';
4



export function highchartsModules() {
  return [stock, more];
}

@NgModule({ declarations: [
        AppComponent,
        DashboardComponent
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
        BrowserAnimationsModule,
      MatSelectModule,
      MatInputModule,
        FormsModule,
        MatSelectModule,
        MatFormFieldModule,
        ChartModule], providers: [
        StockService,
        { provide: HIGHCHARTS_MODULES, useFactory: highchartsModules } // add as factory to your providers
        ,
        provideHttpClient(withInterceptorsFromDi())
    ] })
export class AppModule { }
