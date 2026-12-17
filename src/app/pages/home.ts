import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icone } from '../components/icone';
import { ProjetoCard } from '../components/projeto-card';
import { cursos, experiencias, graduacao, habilidades, perfil } from '../data/perfil';
import { projetos } from '../data/projetos';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icone, ProjetoCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly perfil = perfil;
  protected readonly experiencias = experiencias;
  protected readonly habilidades = habilidades;
  protected readonly graduacao = graduacao;
  protected readonly cursos = cursos;
  protected readonly projetos = projetos;

  // Medidor de profundidade: mostra em que "nível" da mina o visitante está.
  protected readonly nivelAtual = signal({ nome: 'Superfície', prof: '0m' });

  constructor() {
    const host = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const cenas = host.querySelectorAll<HTMLElement>('section[data-prof]');
      const obs = new IntersectionObserver(
        (entradas) => {
          for (const e of entradas) {
            if (e.isIntersecting) {
              const el = e.target as HTMLElement;
              this.nivelAtual.set({ nome: el.dataset['nome'] ?? '', prof: el.dataset['prof'] ?? '' });
            }
          }
        },
        { rootMargin: '-45% 0px -45% 0px' },
      );
      cenas.forEach((c) => obs.observe(c));
      destroyRef.onDestroy(() => obs.disconnect());
    });
  }
}
