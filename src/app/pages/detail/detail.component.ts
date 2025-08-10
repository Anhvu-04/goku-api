import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {GokuService} from '../../services/service/goku.service';
import {Observable, Subscription} from 'rxjs';
import {MatButton} from '@angular/material/button';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle, MatCardTitle
} from '@angular/material/card';

@Component({
  selector: 'app-detail',
  imports: [
    MatButton,
    MatCard,
    MatCardActions,
    MatCardContent,
    MatCardHeader,
    MatCardImage,
    MatCardSubtitle,
    MatCardTitle
  ],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss'
})
export class DetailComponent implements OnInit {
  characterDetail$: Observable<any>;
  subscription: Subscription[] = []
  characterDetail: any
  constructor(private activateRoute: ActivatedRoute,
              private gokuService: GokuService) {
    let {id} = this.activateRoute.snapshot.params;
    // console.log(typeof id);
    this.characterDetail$ = this.gokuService.getDetailCharacter(id)
  }

  ngOnInit() {
    this.subscription.push(
      this.characterDetail$.subscribe((character: any) => {
        // console.log(character);
        if (character.id) {
          this.characterDetail = character;
        }
      })
    )
  }
}
