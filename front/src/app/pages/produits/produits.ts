import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Catalogue } from './catalogue/catalogue';
import { ProduitCard } from './catalogue/components/produit-card/produit-card';
import { VendeurProduits } from '../../core/services/vendeur-produits';
import { PanierService } from '../../core/services/panier';
import { Produit } from '../../core/models/produit';

@Component({
  selector: 'app-produits',
  standalone: true,
  imports: [CommonModule, Catalogue, ProduitCard],
  templateUrl: './produits.html',
  styleUrl: './produits.css'
})
export class Produits implements OnInit {

  produitsVendeurs: Produit[] = [];
  chargementVendeurs = false;
  messagePanier = '';

  constructor(
    private vendeurProduitsService: VendeurProduits,
    private panierService: PanierService,
    private router: Router,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.chargerProduitsVendeurs();
  }

  chargerProduitsVendeurs(): void {
    this.chargementVendeurs = true;

    this.vendeurProduitsService.getProduits().subscribe({
      next: (response: any) => {
        this.produitsVendeurs = Array.isArray(response?.results)
          ? response.results
          : Array.isArray(response)
            ? response
            : [];
        this.chargementVendeurs = false;
        this.changeDetectorRef.markForCheck();
      },
      error: () => {
        this.produitsVendeurs = [];
        this.chargementVendeurs = false;
        this.changeDetectorRef.markForCheck();
      }
    });
  }

  voirProduit(id: number): void {
    this.router.navigate(['/produit', id]);
  }

  ajouterAuPanier(id: number): void {
    this.messagePanier = '';

    this.panierService.ajouterProduit(id).subscribe({
      next: (response: any) => {
        this.messagePanier = response?.message || 'Produit ajouté au panier avec succès.';
        this.panierService.chargerNombreArticles();
        this.changeDetectorRef.markForCheck();
      },
      error: (err: any) => {
        this.messagePanier = err?.error?.detail || err?.error?.erreur || 'Impossible d’ajouter le produit au panier.';
        this.changeDetectorRef.markForCheck();
      }
    });
  }

  toggleFavori(id: number): void {
    console.log('Favori togglé', id);
  }
}
