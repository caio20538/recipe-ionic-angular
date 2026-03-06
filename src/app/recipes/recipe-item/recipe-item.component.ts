import { Component, OnInit, Input } from '@angular/core';
import { Recipe } from '../recipe.model';

@Component({
  selector: 'app-recipe-item',
  templateUrl: './recipe-item.component.html',
  styleUrls: ['./recipe-item.component.scss'],
})
export class RecipeItemComponent implements OnInit {

  @Input() recipeItem: Recipe;
  constructor() { }

  ngOnInit() {}

  // https://www.youtube.com/watch?v=r2ga-iXS5i4 3:30 para por a parte do android studio
}
