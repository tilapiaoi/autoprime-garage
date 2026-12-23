# AutoPrime Garage

Landing page responsiva para uma oficina mecânica fictícia, desenvolvida como projeto de portfólio. O site apresenta serviços automotivos, galeria de imagens e canais de contato em uma interface moderna, com foco em navegação simples e experiência em dispositivos móveis.

> **Projeto demonstrativo:** nome, endereço, telefone, avaliações e demais informações comerciais são fictícios. O WhatsApp configurado atualmente é apenas um número de exemplo.

## Funcionalidades
- Layout responsivo para computadores, tablets e celulares.
- Menu mobile e navegação com rolagem suave.
- Apresentação de serviços em cards.
- Galeria de fotos com visualização ampliada (lightbox).
- Formulário de contato com validação e encaminhamento para o WhatsApp.
- Animações de entrada usando IntersectionObserver.

## Como usar o site
1. Abra o site no navegador.
2. Use o menu para navegar pelas seções e conhecer a oficina.
3. Consulte os serviços disponíveis nos cards.
4. Abra as imagens da galeria para visualizá-las em tamanho maior.
5. Na seção de contato, preencha o formulário e envie a mensagem pelo WhatsApp.

**Atenção:** como este é um projeto de demonstração, o número de WhatsApp atual é fictício (5500000000000). Para testar o envio de mensagens de verdade, configure um número válido seguindo as instruções abaixo.

## Tecnologias
- HTML5
- CSS3
- JavaScript puro (sem frameworks e sem etapa de build)
- Google Fonts (Manrope)
- Imagens do Unsplash

As fontes e imagens externas precisam de conexão com a internet.

## Estrutura do projeto
```
autoprime-garage/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── CREDITOS.md
│   └── icons/
│       └── favicon.svg
└── README.md
```

Os ícones da interface ficam em um bloco SVG no início do index.html, para funcionarem também ao abrir o arquivo diretamente no computador.

## Como executar localmente
1. Baixe ou clone este repositório.
2. Abra a pasta do projeto.
3. Abra o arquivo index.html no navegador.

Ou, se preferir iniciar um servidor local na pasta do projeto:
```bash
python -m http.server 8000
```
Depois, acesse http://localhost:8000.

## Personalização
### WhatsApp e Instagram
Edite o objeto CONFIG no início de js/script.js:
```js
whatsapp: '55DDDNUMERO', // código do país + DDD + número, somente dígitos
instagram: 'https://www.instagram.com/seu_perfil/',
```
Substitua os valores de exemplo pelos dados reais. O número atual (5500000000000) não existe.

O telefone exibido como texto fica no index.html: procure por (00) 00000-0000.

### Textos, imagens e cores
- **Textos, endereço e horário:** edite o index.html.
- **Imagens:** coloque os arquivos em assets/images/ e atualize os atributos src. Na imagem principal (hero), atualize também o srcset. Na galeria, confira src, data-full, data-caption e alt.
- **Cores:** altere as variáveis em :root, no css/style.css.
- **Serviços:** copie um elemento <li class="card"> e adicione uma opção correspondente no formulário, usando o mesmo nome em data-service.

## Publicação gratuita
- **Netlify:** acesse https://app.netlify.com/drop e arraste a pasta do projeto.
- **GitHub Pages:** nas configurações do repositório, abra Settings > Pages, escolha Deploy from a branch, selecione a branch main e a pasta / (root).
- **Vercel:** importe o repositório como projeto estático, sem comando de build.

Depois de publicar:
1. Descomente as configurações og:url e canonical no index.html e informe a URL definitiva.
2. Como esta é uma demonstração, considere trocar index, follow por noindex para evitar que mecanismos de busca apresentem o site como uma empresa real. Para um negócio real, revise essa configuração e substitua todos os dados fictícios.

## Créditos
Consulte assets/images/CREDITOS.md para os créditos das imagens.

---

# AutoPrime Garage (English)

A responsive landing page for a fictional auto repair shop, developed as a portfolio project. The website showcases automotive services, an image gallery, and contact options in a modern interface focused on simple navigation and a smooth mobile experience.

> **Demo project:** the business name, address, phone number, reviews, and other business details are fictional. The WhatsApp number currently configured is only a placeholder.

## Features
- Responsive layout for desktop, tablet, and mobile.
- Mobile menu and smooth-scroll navigation.
- Service cards.
- Photo gallery with enlarged image viewing (lightbox).
- Contact form with validation and WhatsApp message handoff.
- Entrance animations powered by IntersectionObserver.

## How to use the website
1. Open the website in your browser.
2. Use the navigation menu to explore the sections and learn about the fictional shop.
3. Browse the available services in the cards.
4. Select gallery images to view them in a larger format.
5. In the contact section, fill out the form and send your message through WhatsApp.

**Important:** this is a demo project, so the current WhatsApp number is fictional (5500000000000). To test real message delivery, configure a valid number using the instructions below.

## Technologies
- HTML5
- CSS3
- Vanilla JavaScript (no frameworks or build step)
- Google Fonts (Manrope)
- Images from Unsplash

An internet connection is required to load the external fonts and images.

## Project structure
```
autoprime-garage/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── CREDITOS.md
│   └── icons/
│       └── favicon.svg
└── README.md
```

The interface icons are included in an SVG block near the beginning of index.html, so they also work when the file is opened directly on a computer.

## Run locally
1. Download or clone this repository.
2. Open the project folder.
3. Open index.html in your browser.

Alternatively, start a local server from the project folder:
```bash
python -m http.server 8000
```
Then visit http://localhost:8000.

## Customization
### WhatsApp and Instagram
Edit the CONFIG object near the beginning of js/script.js:
```js
whatsapp: '55AREACODENUMBER', // country code + area code + phone number, digits only
instagram: 'https://www.instagram.com/your_profile/',
```
Replace the sample values with real business details. The current number (5500000000000) is not a real number.

The phone number displayed as text is in index.html; search for (00) 00000-0000.

### Text, images, and colors
- **Text, address, and opening hours:** edit index.html.
- **Images:** add files to assets/images/ and update the src attributes. For the main (hero) image, also update srcset. In the gallery, check src, data-full, data-caption, and alt.
- **Colors:** edit the variables in :root in css/style.css.
- **Services:** copy an `<li class="card">` element and add the matching option to the form, using the same name in data-service.

## Free deployment
- **Netlify:** visit https://app.netlify.com/drop and drag the project folder onto the page.
- **GitHub Pages:** in the repository settings, open Settings > Pages, choose Deploy from a branch, select the main branch and the / (root) folder.
- **Vercel:** import the repository as a static project, without a build command.

After deployment:
1. Uncomment the og:url and canonical settings in index.html and enter the final website URL.
2. Since this is a demo, consider changing index, follow to noindex so search engines do not present the website as a real business. For a real business, review this setting and replace all fictional details.

## Credits
See assets/images/CREDITOS.md for image credits.
