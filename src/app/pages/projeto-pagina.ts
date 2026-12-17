import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { Icone } from '../components/icone';
import { Lightbox } from '../components/lightbox';
import { projetos } from '../data/projetos';

@Component({
  selector: 'app-projeto-pagina',
  imports: [RouterLink, Icone, Lightbox],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './projeto-pagina.html',
  styleUrl: './projeto-pagina.css',
})
export class ProjetoPagina {
  /** Vem do parâmetro de rota :slug (withComponentInputBinding). */
  readonly slug = input.required<string>();

  private readonly title = inject(Title);
  private readonly router = inject(Router);

  protected readonly indiceAtual = computed(() => projetos.findIndex((p) => p.slug === this.slug()));
  protected readonly projeto = computed(() => projetos[this.indiceAtual()] ?? null);
  protected readonly anterior = computed(() => {
    const i = this.indiceAtual();
    return projetos[(i - 1 + projetos.length) % projetos.length];
  });
  protected readonly proximo = computed(() => projetos[(this.indiceAtual() + 1) % projetos.length]);
  protected readonly base = computed(() => `prints/${this.slug()}/`);

  protected readonly printAberta = signal<number | null>(null);

  constructor() {
    effect(() => {
      const p = this.projeto();
      if (!p) {
        this.router.navigate(['/'], { fragment: 'projetos' });
        return;
      }
      this.printAberta.set(null);
      this.title.setTitle(`${p.nome} · Samuel de Lima Capusesera`);
    });
  }
}
