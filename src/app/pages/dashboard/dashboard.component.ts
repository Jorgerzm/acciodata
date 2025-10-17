import { Component, OnInit } from '@angular/core';
import { StockService } from 'src/app/_services/stock.service';
import { StockChart } from 'angular-highcharts';
import moment from 'moment';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.css'],
    standalone: false
})
export class DashboardComponent implements OnInit {
  dataset = new Array();
  selectedValue = '';
  stock = <StockChart>{};

  constructor(private stockService: StockService) {}

  ngOnInit(): void {
    this.stockService
      .getEndofDayUSStockPrices(this.selectedValue)
      .subscribe({
        next: (res) => {
          console.log('API response:', res);
          const timeSeries = res['Time Series (Daily)'];
          if (timeSeries) {
            const result = Object.entries(timeSeries).map(([date, values]: [string, any]) => [date, parseFloat(values['4. close'])]);
            this.populateDataSetAlphaVantage(result);
            this.stock = this.loadDefaultChart();
          } else {
            console.error('No data in API response', res);
          }
        },
        error: (err) => {
          console.error('Error loading stock data:', err);
        }
      });
  }

  public stockTickers = [
    'AAPL', //Apple Inc.
    'MSFT', //Microsoft Corporation
    'GOOGL', //Alphabet Inc. (Class A)
    'META', // Meta (Facebook)
    'NVDA', // Nvidia
    'JPM',  // JPMorgan Chase
    'V',    // Visa
    'JNJ',  // Johnson & Johnson
    'WMT',  // Walmart
    'DIS',  // Disney
    'NFLX', // Netflix
    'BAC',  // Bank of America
    'PFE',  // Pfizer
    'KO',   // Coca-Cola
    'INTC', // Intel
    'ORCL', // Oracle
    'T',    // AT&T
    'XOM'   // Exxon Mobil
  ];

  public filteredList = this.stockTickers.slice();
  public filterValue = '';

  applyFilter() {
    const filter = this.filterValue?.toLowerCase() || '';
    this.filteredList = this.stockTickers.filter(ticker => ticker.toLowerCase().includes(filter));
  }

  onTickerChange(selected: any) {
    this.selectedValue = selected.value;
    const ticker = selected.value;
    this.stockService.getEndofDayUSStockPrices(ticker).subscribe({
      next: (res) => {
        console.log('API response:', res);
        this.dataset.length = 0;
        const timeSeries = res['Time Series (Daily)'];
        if (timeSeries) {
          const result = Object.entries(timeSeries).map(([date, values]: [string, any]) => [date, parseFloat(values['4. close'])]);
          this.populateDataSetAlphaVantage(result);
        } else {
          console.error('No data in API response', res);
        }
      },
      error: (err) => {
        console.error('Error loading stock data:', err);
      }
    });
  }

  populateDataSetAlphaVantage(rawData: any[]) {
    this.dataset.length = 0;
    const points = rawData
      .map((element) => {
        const unixTimeStamp = this.convertToUnixTimeStamp(element[0]);
        const value = element[1];
        if (!isNaN(unixTimeStamp) && !isNaN(value)) {
          return [unixTimeStamp, value];
        }
        return null;
      })
      .filter((point) => point !== null);
    points.sort((a, b) => a[0] - b[0]);
    this.dataset = points;
    this.stock = new StockChart({
      rangeSelector: {
        selected: 1,
      },
      title: {
        text: `${this.selectedValue}` + ' Precio de la acción',
      },
      accessibility: { enabled: false },
      series: [
        {
          tooltip: {
            valueDecimals: 2,
          },
          name: `${this.selectedValue}`,
          data: this.dataset,
          type: 'line',
        },
      ],
    });
  }

  convertToUnixTimeStamp(date: string) {
    const convertedDate = moment(date).unix();
    return convertedDate * 1000;
  }

  loadDefaultChart() {
    const chart = new StockChart({
      rangeSelector: {
        selected: 1,
      },
      title: {
        text: `${this.selectedValue}` + ' Precio de la acción',
      },
      accessibility: { enabled: false },
      series: [
        {
          tooltip: {
            valueDecimals: 2,
          },
          name: `${this.selectedValue}`,
          data: this.dataset,
          type: 'line',
        },
      ],
    });

    return chart;
  }
}
