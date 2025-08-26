import { Routes } from '@angular/router';

export const routes: Routes = [
  // Rota padrão, redireciona para a documentação de botões, por exemplo.
  { path: '', redirectTo: 'components/button', pathMatch: 'full' },

  // Rota "pai" para todos os componentes
  {
    path: 'components',
    // Opcional: você pode criar um componente de layout aqui se quiser
    // component: ComponentsLayoutComponent,
    children: [
      {
        path: 'button', // URL será /components/button
        // Carregamento preguiçoso (lazy loading) para melhor performance
        loadComponent: () =>
          import('./pages/button-page/button-page.component').then(
            (c) => c.ButtonPageComponent
          ),
      },
      {
        path: 'card', // URL será /components/card
        loadComponent: () =>
          import('./pages/card-page/card-page.component').then(
            (c) => c.CardPageComponent
          ),
      },
      {
        path: 'input', // URL será /components/input
        loadComponent: () =>
          import('./pages/input-page/input-page.component').then(
            (c) => c.InputPageComponent
          ),
      },
      // Adicione aqui as rotas para seus futuros componentes...
    ],
  },

  // Rota curinga para páginas não encontradas
  { path: '**', redirectTo: 'components/button' },
];
