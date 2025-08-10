import {Component, OnDestroy, OnInit} from '@angular/core';
import {GokuService} from '../../services/service/goku.service';
import {Observable, Subscription} from 'rxjs';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader, MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';
import {CharacterModel} from '../../model/character.model';
import {AsyncPipe} from '@angular/common';
import {CharacterItemModel} from '../../model/characterItem.model';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';

@Component({
  selector: 'app-card',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardActions,
    MatButton,
    MatCardImage
  ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent implements OnInit, OnDestroy {
    myData$!: Observable<CharacterModel>;
    // myData: any = []
    subscription: Subscription[] = [];
    myCharacters: CharacterItemModel[]= [];
  //(myData$ | async)?.items | ghi ben file html
    constructor(private gokuService: GokuService,
                private router: Router
    ) {
      this.myData$ = this.gokuService.getData()
      // console.log(this.myData$)
      // this.subscription.push(
      //   this.myData$.subscribe(data => {
      //     this.myData$ = data;
      //     console.log(this.myData$)
      //     this.myData = data.items;
      //   })
      // )

    }

    ngOnDestroy() {
      this.subscription.forEach(subscription => subscription.unsubscribe());
    }

    ngOnInit() {
      this.subscription.push(
        this.myData$.subscribe((data: CharacterModel) => {
          if(data.items.length > 0) {
            this.myCharacters = data.items
            console.log(this.myCharacters);
          }else {
            this.myCharacters = [];
          }
        })
      )
    }
    navigateToDetail(id: number) {
      this.router.navigate(['/detail', id]).then();
    }
}
