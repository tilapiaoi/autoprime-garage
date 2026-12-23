# AutoPrime Garage

Site de página única para uma oficina mecânica **fictícia**, criado como projeto de portfólio.
Endereço, telefone e números marcados no site são demonstrativos.

## Recursos
Menu mobile, rolagem suave, animações com IntersectionObserver, galeria com lightbox,
formulário validado com mensagem para WhatsApp e layout responsivo.

## Tecnologias
HTML5, CSS3 e JavaScript puro, sem frameworks nem etapa de build.
Fonte Manrope (Google Fonts) e fotos do Unsplash, que exigem internet.

## Estrutura
```
autoprime-garage/
├── index.html
├── css/style.css
├── js/script.js
├── assets/
│   ├── images/CREDITOS.md
│   └── icons/favicon.svg
└── README.md
```
Os ícones da interface ficam em um bloco SVG no início do `index.html`,
para funcionarem também ao abrir o arquivo direto do computador.

## Como executar
Extraia o .zip e abra `index.html` no navegador. Ou rode um servidor local na pasta:

```bash
python -m http.server 8000
```
Depois acesse http://localhost:8000.

## Trocar o WhatsApp e o Instagram
Edite o objeto `CONFIG` no início de `js/script.js`:

```js
whatsapp: '55DDDNUMERO', // somente dígitos
instagram: 'https://www.instagram.com/seu_perfil/',
```
O número atual (`5500000000000`) não existe, então o WhatsApp avisará que é inválido.

O telefone exibido como texto fica no `index.html`: busque por `(00) 00000-0000`.

## Trocar textos e imagens
- Textos, endereço e horário: edite o `index.html`.
- Imagens: coloque o arquivo em `assets/images/` e altere `src`. Na hero, altere também `srcset`.
  Na galeria, altere `src`, `data-full`, `data-caption` e `alt`.
- Cores: variáveis em `:root`, no `css/style.css`.
- Novo serviço: copie um `<li class="card">` e adicione uma `<option>` com o mesmo nome do `data-service`.

## Publicar de graça
- **Netlify:** em https://app.netlify.com/drop, arraste a pasta `autoprime-garage`.
- **GitHub Pages:** envie os arquivos para um repositório e, em *Settings > Pages*,
  escolha *Deploy from a branch*, `main`, `/root`.
- **Vercel:** importe o repositório como projeto estático, sem comando de build.

Depois de publicar:
1. Descomente `og:url` e `canonical` no `index.html` e informe o endereço.
2. Para que a demonstração não apareça no Google como empresa real, troque
   `index, follow` por `noindex`. Para um cliente real, mantenha como está.
