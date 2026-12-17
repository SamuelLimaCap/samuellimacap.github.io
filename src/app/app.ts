import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { Icone } from './components/icone';
import { perfil } from './data/perfil';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Icone],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="pular" [routerLink]="[]" fragment="conteudo">Pular para o conteúdo</a>

    <header class="topo">
      <a class="logo" routerLink="/" fragment="inicio" aria-label="Início">
        <img src="imgs/logo.jpeg" alt="" width="44" height="44" />
        <span>SAMUEL<b>.dev</b></span>
      </a>

      <button
        class="menu-btn"
        type="button"
        [attr.aria-expanded]="menuAberto()"
        aria-controls="menu-principal"
        (click)="menuAberto.set(!menuAberto())"
      >
        <app-icone [nome]="menuAberto() ? 'fechar' : 'menu'" [tamanho]="26" />
        <span class="sr-only">Menu</span>
      </button>

      <nav id="menu-principal" [class.aberto]="menuAberto()" aria-label="Principal">
        @for (item of menu; track item.id) {
          <a routerLink="/" [fragment]="item.id" (click)="menuAberto.set(false)">{{ item.rotulo }}</a>
        }
      </nav>
    </header>

    <main id="conteudo" tabindex="-1">
      <router-outlet />
    </main>

    <footer class="rodape">
      <div class="container">
        <p>© {{ ano }} · {{ perfil.nome }}</p>
        <p class="credito">
          Feito em Angular · Fundos em pixel art gerados no perchance.ai
        </p>
      </div>
    </footer>
  `,
  styles: `
    .pular {
      position: absolute;
      left: -999px;
      top: 8px;
      z-index: 200;
      background: var(--yellow);
      color: var(--ink);
      padding: 8px 12px;
      font-family: var(--font-pixel);
      font-size: 15px;
    }
    .pular:focus {
      left: 8px;
    }
    .topo {
      position: fixed;
      inset: 0 0 auto 0;
      z-index: 100;
      height: var(--header-h);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-inline: 16px;
      /* sem backdrop-filter: ele prenderia o menu mobile (position: fixed) dentro do header */
      background: rgba(11, 6, 32, 0.96);
      border-bottom: 3px solid var(--ink);
      box-shadow: 0 3px 0 rgba(255, 154, 31, 0.35);
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      font-family: var(--font-pixel);
      font-size: 18px;
      font-weight: 700;
      color: var(--text);
    }
    .logo img {
      image-rendering: pixelated;
      border: 2px solid var(--ink);
    }
    .logo b {
      color: var(--orange);
      font-weight: 400;
    }
    nav {
      display: flex;
      gap: 4px;
    }
    nav a {
      font-family: var(--font-term);
      font-size: 22px;
      color: var(--orange);
      text-decoration: none;
      padding: 6px 12px;
      border-bottom: 4px solid transparent;
    }
    nav a:hover {
      color: var(--yellow);
      background: rgba(255, 135, 0, 0.18);
      border-bottom-color: var(--orange);
    }
    .menu-btn {
      display: none;
      background: none;
      border: 0;
      color: var(--orange);
      cursor: pointer;
      padding: 6px;
    }
    .rodape {
      background: var(--ink);
      border-top: 3px solid var(--purple-2);
      padding-block: 26px;
      text-align: center;
      font-family: var(--font-term);
      font-size: 20px;
      color: var(--muted);
    }
    .rodape p {
      margin: 0;
    }
    .credito {
      font-size: 17px;
      opacity: 0.7;
    }
    @media (max-width: 860px) {
      .menu-btn {
        display: inline-flex;
      }
      nav {
        position: fixed;
        top: var(--header-h);
        right: 0;
        bottom: 0;
        width: min(300px, 80vw);
        flex-direction: column;
        padding: 24px 0;
        background: #100331;
        box-shadow: -8px 0 0 rgba(0, 0, 0, 0.5);
        border-left: 3px solid var(--ink);
        transform: translateX(100%);
        visibility: hidden;
        transition:
          transform 0.25s steps(5),
          visibility 0.25s;
      }
      nav.aberto {
        transform: none;
        visibility: visible;
      }
      nav a {
        padding: 12px 28px;
        border-bottom: 0;
        border-left: 4px solid transparent;
      }
      nav a:hover {
        border-left-color: var(--orange);
      }
    }
  `,
})
export class App {
  protected readonly perfil = perfil;
  protected readonly ano = new Date().getFullYear();
  protected readonly menuAberto = signal(false);
  protected readonly menu = [
    { id: 'inicio', rotulo: 'Início' },
    { id: 'sobre', rotulo: 'Sobre' },
    { id: 'experiencia', rotulo: 'Experiência' },
    { id: 'projetos', rotulo: 'Projetos' },
    { id: 'formacao', rotulo: 'Formação' },
    { id: 'contato', rotulo: 'Contato' },
  ];

  constructor(router: Router) {
    router.events.subscribe((e) => {
      if (e instanceof NavigationEnd) this.menuAberto.set(false);
    });
  }
}
