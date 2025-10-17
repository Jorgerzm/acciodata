import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment';



@Injectable({
  providedIn: 'root'
})
export class StockService {

  private headers = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

 

  constructor(public http: HttpClient) { }


  getEndofDayUSStockPrices(ticker: string) {
    return this.http.get<any>(`http://localhost:3000/api/stock/${ticker}`);
  }

  

}



