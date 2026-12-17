import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  input,
  model,
  viewChild,
} from '@angular/core';
import { Print } from '../data/projetos';
import { Icone } from './icone';

// Visualizador de prints em tela cheia, com <dialog> nativo (Esc fecha, foco fica preso no diálogo).
@Component({
  selector: 'app-lightbox',
  imports: [Icone],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'teclado($event)' },
  template: `
    <dialog #dialogo (close)="indice.set(null)" (click)="cliqueFundo($event)" aria-label="Visualizador de prints">
      @if (atual(); as p) {
        <div class="barra">
          <span class="contador">{{ (indice() ?? 0) + 1 }} / {{ prints().length }}</span>
          <span class="legenda">{{ p.legenda }}</span>
          <a class="original" [href]="base() + p.arquivo + '.webp'" target="_blank" rel="noopener">
            Tamanho real <app-icone nome="externo" [tamanho]="14" />
          </a>
          <button type="button" class="fechar" (click)="fechar()" aria-label="Fechar">
            <app-icone nome="fechar" [tamanho]="22" />
          </button>
        </div>

        <div class="palco">
          <button type="button" class="nav ant" (click)="mover(-1)" aria-label="Print anterior">
            <app-icone nome="esquerda" [tamanho]="28" />
          </button>
          <div class="rolagem">
            <img [src]="base() + p.arquivo + '.webp'" [alt]="p.legenda" />
          </div>
          <button type="button" class="nav prox" (click)="mover(1)" aria-label="Próxima print">
            <app-icone nome="direita" [tamanho]="28" />
          </button>
        </div>
      }
    </dialog>
  `,
  styles: `
    dialog {
      width: min(1400px, 96vw);
      height: 94vh;
      max-width: none;
      max-height: none;
      padding: 0;
      background: var(--bg);
      color: var(--text);
      border: 4px solid var(--orange);
      box-shadow: 10px 10px 0 var(--ink);
    }
    dialog[open] {
      display: flex;
      flex-direction: column;
    }
    dialog::backdrop {
      background: rgba(5, 2, 15, 0.88);
    }
    .barra {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 10px 14px;
      background: var(--ink);
      font-family: var(--font-term);
      font-size: 22px;
      line-height: 1.1;
    }
    .contador {
      color: var(--yellow);
      flex-shrink: 0;
    }
    .legenda {
      flex: 1;
    }
    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: var(--panel-solid);
      color: var(--orange);
      border: 3px solid var(--ink);
      cursor: pointer;
    }
    button:hover {
      background: var(--orange);
      color: var(--ink);
    }
    .fechar {
      padding: 6px;
    }
    .original {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
      font-size: 19px;
    }
    .palco {
      position: relative;
      flex: 1;
      min-height: 0;
      display: flex;
      align-items: stretch;
    }
    .rolagem {
      flex: 1;
      overflow: auto;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      padding: 12px;
    }
    .rolagem img {
      max-width: 100%;
      height: auto;
      border: 3px solid var(--ink);
    }
    .nav {
      flex-shrink: 0;
      width: 52px;
      border-width: 0 3px;
    }
    @media (max-width: 700px) {
      .nav {
        position: absolute;
        bottom: 12px;
        width: 48px;
        height: 48px;
        z-index: 2;
        border-width: 3px;
      }
      .ant {
        left: 12px;
      }
      .prox {
        right: 12px;
      }
      .legenda {
        font-size: 18px;
      }
      .barra {
        flex-wrap: wrap;
      }
      .original {
        order: 3;
        width: 100%;
      }
    }
  `,
})
export class Lightbox {
  readonly prints = input.required<Print[]>();
  readonly base = input.required<string>();
  /** Índice da print aberta; null = fechado. */
  readonly indice = model<number | null>(null);

  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');

  protected readonly atual = computed(() => {
    const i = this.indice();
    return i === null ? null : this.prints()[i];
  });

  constructor() {
    effect(() => {
      const d = this.dialogo().nativeElement;
      const aberto = this.indice() !== null;
      if (aberto && !d.open) d.showModal();
      if (!aberto && d.open) d.close();
    });
  }

  protected fechar() {
    this.indice.set(null);
  }

  protected mover(passo: number) {
    const i = this.indice();
    if (i === null) return;
    const n = this.prints().length;
    this.indice.set((i + passo + n) % n);
  }

  protected teclado(e: KeyboardEvent) {
    if (this.indice() === null) return;
    if (e.key === 'ArrowRight') this.mover(1);
    if (e.key === 'ArrowLeft') this.mover(-1);
  }

  protected cliqueFundo(e: MouseEvent) {
    // clique no backdrop (fora do conteúdo) fecha
    if (e.target === this.dialogo().nativeElement) this.fechar();
  }
}
