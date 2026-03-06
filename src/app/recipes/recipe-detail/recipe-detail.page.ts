import { Component, OnInit } from '@angular/core';
import { RecipesService } from '../recipes.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Recipe } from '../recipe.model';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-recipe-detail',
  templateUrl: './recipe-detail.page.html',
  styleUrls: ['./recipe-detail.page.scss'],
})
export class RecipeDetailPage implements OnInit {

  loadRecipe: Recipe;

  constructor(
    private activatedRoute: ActivatedRoute,
    private recipesService: RecipesService,
    private router: Router,
    private alertCtrl: AlertController
  ) { }

  ngOnInit() {
    this.activatedRoute.paramMap.subscribe(paramMap => {
      if(!paramMap.has('recipeId')){
        // redirect
        this.router.navigate(['/recipes']);
        return;
      }

      const recipeId = paramMap.get('recipeId');
      const recipe = this.recipesService.getRecipe(recipeId);

      if (!recipe) {
        this.router.navigate(['/recipes']);
        return;
      }

      this.loadRecipe = recipe;

    });
  }

  onDeleteRecipe(){
    this.alertCtrl.create({
      header: 'Tem certeza?',
      message: "Você realmente quer deletar a receita?",
      buttons: [{
        text: 'Cancelar',
        role: 'cancel'
      },
      {
        text: 'Deletar',
        handler: () => {
          this.recipesService.deleteRecipe(this.loadRecipe.id);
          this.router.navigate(['/recipes']);
        }
      }
    ]
  }).then(alertEl => {
    alertEl.present();
  })

  }
}
