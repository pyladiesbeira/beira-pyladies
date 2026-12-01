# PyLadies Beira

Site da PyLadies Beira, comunidade para mulheres que programam em Python na cidade da Beira, Moçambique.

Feito com Astro e Tailwind.

## Rodar o projeto

Precisas de Node 26 e pnpm.

```sh
pnpm install
pnpm dev
```

Depois é só abrir http://localhost:4321.

## Publicar eventos e posts

Todo o conteúdo do site (eventos, blog, páginas Sobre e Participar) é gerido em `/admin`. Entra com a tua conta do GitHub e publica por lá. Para isso precisas de ter acesso de escrita ao repositório.

Cada publicação vira um commit no repositório e o site atualiza sozinho passado um minuto ou dois.

Se marcares algo como rascunho, não aparece no site.

### Eventos

Ao criar um evento, preenche o título, a data e a descrição. Hora, local, link de inscrição e imagem de capa são opcionais, mas ajudam a divulgar.

Enquanto a data não passar, o evento aparece em destaque na página inicial e em "Próximos", com o botão de inscrição. No dia seguinte passa para "Eventos anteriores".

Depois de postar um evento, podes voltar a ele e adicionar como correu e as fotos + link do album. Fica tudo no grupo "Depois do evento", no fim do formulário.

### Editar localmente

Com o `pnpm dev` a correr, abre http://localhost:4321/admin, escolhe "Work with Local Repository" e seleciona a pasta do projeto. As alterações ficam nos teus ficheiros, e depois fazes commit normalmente.

## Onde está cada coisa

- `src/content/`: eventos, posts e textos das páginas Sobre e Participar
- `src/assets/events/`: fotos dos eventos
- `src/constants/`: menu, redes sociais e equipa da secção Liderança
- `public/admin/config.yml`: campos do painel `/admin`

## Contribuir

Abre uma issue ou um pull request. Antes de enviar, confirma que `pnpm build` passa.

Seguimos o [Código de Conduta da PyLadies](https://www.pyladies.com/CodeOfConduct/).

## Contacto

[Instagram](https://www.instagram.com/pyladiesbeira/) · [X](https://x.com/PyLadiesBeira)

## Licença

[MIT](LICENSE)
