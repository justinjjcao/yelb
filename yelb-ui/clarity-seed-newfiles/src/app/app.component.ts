import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { ClarityModule } from '@clr/angular';
import { environment } from '../environments/environment';

interface Stats {
  hostname: string;
  pageviews: number;
}

interface Vote {
  name: string;
  value: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NgxChartsModule, ClarityModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  private http = inject(HttpClient);
  
  public appserver = environment.appserver_env;

  colorScheme = 'vivid';
  votes: Vote[] = [];
  stats: Stats | null = null;
  view: [number, number] = [700, 200];

  ngOnInit(): void {
    this.getvotes();
    this.getstats();
  }

  getvotes(): void {
    const url = `${this.appserver}/api/getvotes`;
    console.log('connecting to app server ' + url);
    this.http.get<Vote[]>(url).subscribe({
      next: (res) => {
        console.log(res);
        this.votes = res;
      },
      error: (err) => console.error('Error fetching votes:', err)
    });
  }

  getstats(): void {
    const url = `${this.appserver}/api/getstats`;
    console.log('connecting to app server ' + url);
    this.http.get<Stats>(url).subscribe({
      next: (res) => {
        console.log(res, res.hostname, res.pageviews);
        this.stats = res;
      },
      error: (err) => console.error('Error fetching stats:', err)
    });
  }

  vote(restaurant: string): void {
    const url = `${this.appserver}/api/${restaurant}`;
    console.log('connecting to app server ' + url);
    this.http.get(url).subscribe({
      next: (res) => console.log(res),
      error: (err) => console.error('Error voting:', err)
    });
    setTimeout(() => this.getvotes(), 500);
  }
}
