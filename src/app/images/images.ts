import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-images',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './images.html',
})
export class Images {
  images: any[] = [];

  constructor(private http: HttpClient) {}

  onSearch(data: any) {
    console.log('CLICK OK', data);

    const motCle = data.motCle;

    const url = `https://pixabay.com/api/?key=55534472-b2c724203e066e5d8bddba6a7&q=${motCle}&per_page=10`;

    this.http.get(url).subscribe({
      next: (res: any) => {
        console.log('API RESPONSE', res);
        this.images = res.hits;
      },
      error: (err) => {
        console.error('API ERROR', err);
      },
    });
  }
}
