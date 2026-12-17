import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Projeto } from '../data/projetos';
import { Icone } from './icone';

@Component({
  selector: 'app-projeto-card',
  imports: [RouterLink, Icone],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="card" [routerLink]="['/projetos', projeto().slug]">
      <div class="capa">
        @if (capa(); as c) {
          <img [src]="c" [alt]="'Print do projeto ' + projeto().nome" loading="lazy" width="640" height="400" />
          <span class="badge"><app-icone nome="imagem" [tamanho]="14" /> {{ projeto().prints.length }} prints</span>
        } @else {
          <div class="sem-capa" aria-hidden="true">
            <span class="bau"></span>
            <span class="sem-capa-texto">{{ projeto().tipo }}</span>
          </div>
        }
      </div>
      <div class="corpo">
        <p class="tipo">{{ projeto().tipo }}@if (projeto().ano) { · {{ projeto().ano }} }</p>
        <h3>{{ projeto().nome }}</h3>
        <p class="resumo">{{ projeto().resumo }}</p>
        <ul class="chips">
          @for (s of stackCurta(); track s) {
            <li class="chip">{{ s }}</li>
          }
        </ul>
        <span class="abrir">Abrir projeto <app-icone nome="seta" [tamanho]="16" /></span>
      </div>
    </a>
  `,
  styles: `
    :host {
      display: block;
    }
    .card {
      display: flex;
      flex-direction: column;
      height: 100%;
      color: var(--text);
      text-decoration: none;
      background: var(--panel);
      border: 3px solid var(--ink);
      box-shadow: 6px 6px 0 var(--ink);
      transition:
        transform 0.12s steps(2),
        box-shadow 0.12s steps(2);
    }
    .card:hover {
      color: var(--text);
      transform: translate(-3px, -3px);
      box-shadow:
        0 0 0 3px var(--orange),
        9px 9px 0 var(--ink);
    }
    .capa {
      position: relative;
      aspect-ratio: 16 / 10;
      border-bottom: 3px solid var(--ink);
      overflow: hidden;
      background: var(--bg-3);
    }
    .capa img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top;
    }
    .badge {
      position: absolute;
      right: 8px;
      bottom: 8px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-family: var(--font-term);
      font-size: 18px;
      line-height: 1;
      padding: 4px 8px;
      background: var(--ink);
      color: var(--yellow);
    }
    .sem-capa {
      height: 100%;
      display: grid;
      place-items: center;
      align-content: center;
      gap: 14px;
      background:
        repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.03) 0 8px, transparent 8px 16px),
        radial-gradient(circle at 50% 45%, rgba(255, 154, 31, 0.3), transparent 60%);
    }
    /* baú de tesouro desenhado com box-shadow, sem imagem */
    .bau {
      width: 8px;
      height: 8px;
      margin-bottom: 40px;
      margin-right: 48px;
      background: transparent;
      box-shadow:
        8px 0 #6b3b12, 16px 0 #6b3b12, 24px 0 #6b3b12, 32px 0 #6b3b12, 40px 0 #6b3b12, 48px 0 #6b3b12,
        0 8px #6b3b12, 8px 8px #a0561c, 16px 8px #a0561c, 24px 8px #ffc723, 32px 8px #a0561c, 40px 8px #a0561c, 48px 8px #a0561c, 56px 8px #6b3b12,
        0 16px #ffc723, 8px 16px #ffc723, 16px 16px #ffc723, 24px 16px #fff3a0, 32px 16px #ffc723, 40px 16px #ffc723, 48px 16px #ffc723, 56px 16px #ffc723,
        0 24px #6b3b12, 8px 24px #a0561c, 16px 24px #a0561c, 24px 24px #ffc723, 32px 24px #a0561c, 40px 24px #a0561c, 48px 24px #a0561c, 56px 24px #6b3b12,
        0 32px #6b3b12, 8px 32px #a0561c, 16px 32px #a0561c, 24px 32px #a0561c, 32px 32px #a0561c, 40px 32px #a0561c, 48px 32px #a0561c, 56px 32px #6b3b12,
        8px 40px #6b3b12, 16px 40px #6b3b12, 24px 40px #6b3b12, 32px 40px #6b3b12, 40px 40px #6b3b12, 48px 40px #6b3b12;
    }
    .sem-capa-texto {
      font-family: var(--font-term);
      font-size: 20px;
      color: var(--muted);
    }
    .corpo {
      display: flex;
      flex-direction: column;
      flex: 1;
      padding: 18px 20px 20px;
    }
    .tipo {
      font-family: var(--font-term);
      font-size: 19px;
      color: var(--cyan);
      margin-bottom: 6px;
    }
    h3 {
      font-size: 20px;
      color: var(--yellow);
      margin-bottom: 12px;
    }
    .resumo {
      flex: 1;
      color: var(--muted);
      font-size: 14px;
    }
    .abrir {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      margin-top: 16px;
      font-family: var(--font-pixel);
      font-size: 15px;
      font-weight: 600;
      color: var(--orange);
    }
  `,
})
export class ProjetoCard {
  readonly projeto = input.required<Projeto>();

  protected readonly capa = computed(() => {
    const p = this.projeto();
    const arquivo = p.capa ?? p.prints[0]?.arquivo;
    return arquivo ? `prints/${p.slug}/${arquivo}-thumb.webp` : null;
  });

  protected readonly stackCurta = computed(() => this.projeto().stack.slice(0, 5));
}
