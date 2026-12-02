# Vitta Dermatologia

Landing page premium para uma clínica de dermatologia clínica e estética.

> **Projeto conceitual.** A Vitta Dermatologia é uma clínica fictícia criada como case de portfólio da Arventhis. Profissionais, contatos, endereço e tratamentos são demonstrativos.

**Ver online:** [vitta-dermatologia-indol.vercel.app](https://vitta-dermatologia-indol.vercel.app)

![Página inicial da Vitta Dermatologia no computador](imagens/desktop.png)

## Contexto

Clínicas de dermatologia disputam a atenção de pacientes que comparam várias opções antes de agendar. Muitas usam sites montados a partir de templates genéricos, que não transmitem confiança nem deixam claro como marcar uma consulta.

O desafio foi criar a presença digital de uma clínica que precisava:

- transmitir sofisticação, credibilidade e acolhimento;
- apresentar especialidades, tratamentos e equipe de forma clara;
- transformar visitas em pedidos de agendamento.

## Solução

Uma landing page com identidade visual própria, que chamamos de **Minimalismo Orgânico Premium**: espaços generosos, composição editorial e fotografia em tons naturais.

- **Paleta:** verde oliva, bege, off-white, grafite e um dourado discreto.
- **Tipografia:** Cormorant Garamond nos títulos e Inter nos textos.

A página tem estas seções:

1. **Hero:** headline editorial e chamadas para agendar ou conhecer a clínica.
2. **Sobre:** proposta da clínica e os três pilares de atendimento.
3. **Especialidades:** dermatologia clínica, estética, prevenção e cuidados personalizados.
4. **Tratamentos:** cards que levam direto ao formulário, já com o tratamento de interesse preenchido.
5. **Equipe:** perfis claramente identificados como demonstrativos, sem registros profissionais inventados.
6. **Estrutura:** galeria editorial com visualização ampliada e navegação pelo teclado.
7. **Dúvidas frequentes:** perguntas em formato accordion, acessíveis.
8. **Contato e agendamento:** formulário com validação, máscara de telefone e consentimento LGPD.
9. **Rodapé:** navegação, contatos, redes sociais e política de privacidade.

### Funcionalidades

- **Menu:** responsivo, com navegação por âncoras e destaque da seção visível.
- **Formulário:**
  - Envio real configurável por variável de ambiente.
  - Sem integração, o formulário valida os dados e avisa que **nada foi enviado**. Nenhum sucesso é simulado.
- **WhatsApp:** configurável. Os botões só aparecem quando há um número definido.
- **Contatos:** centralizados em `src/data/config.js`.
- **Acessibilidade:** navegação completa por teclado, foco visível, link para pular ao conteúdo e respeito à preferência de movimento reduzido.
- **SEO básico:** título, descrição, Open Graph e HTML semântico.

## Tecnologias

| Ferramenta | Uso |
| --- | --- |
| React 19 | Interface em componentes |
| Vite 8 | Build e servidor de desenvolvimento |
| Tailwind CSS 4 | Estilos e identidade visual |
| Lucide React | Ícones |
| Fontes auto-hospedadas | Cormorant Garamond e Inter, sem depender do Google Fonts |

## Resultado

<p align="center">
  <img src="imagens/mobile.png" alt="Versão para celular da Vitta Dermatologia" width="300">
</p>

- **Responsividade:** página testada em 1440, 1280, 768, 390 e 320 px, sem rolagem horizontal.
- **Testes manuais:** formulário (validação, máscara, caminho com e sem integração), accordion, galeria, menu mobile e política de privacidade, sem erros no console.
- **Build de produção:** cerca de 90 KB de JavaScript (gzip).

### Estrutura

A pasta [`demo/`](demo/) traz a versão compilada, com as fotos locais, pronta para abrir em qualquer servidor estático. A pasta [`imagens/`](imagens/) guarda os prints deste README.

```
src/
  assets/      fontes (woff2) e ícones de redes sociais
  components/  Header, Footer, Button, Container, SectionTitle, Modal, Lightbox...
  sections/    Hero, About, Specialties, Treatments, Professionals, Gallery, FAQ, Contact
  data/        config.js, navigation.js, content.js, images.js
  hooks/       rolagem, revelação ao rolar, foco em diálogos, formulário
  styles/      globals.css (cores, fontes e animações)
```

## Executar localmente

Requer Node.js 20 ou superior.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # gera dist/
npm run preview   # serve o build de produção
```

### Configuração

Copie `.env.example` para `.env` e preencha:

| Variável | Efeito |
| --- | --- |
| `VITE_WHATSAPP_NUMBER` | Número no formato internacional, só dígitos. Ativa os botões de WhatsApp. |
| `VITE_FORM_ENDPOINT` | URL que recebe um `POST` em JSON (Formspree, Getform, API própria). Ativa o envio do formulário. |
| `VITE_LOCAL_IMAGES` | Com `true`, o build usa fotos em `./images/<id>.webp` em vez do CDN do Unsplash. Serve para hospedagens que bloqueiam hosts externos. |

## Créditos

Fotografias do [Unsplash](https://unsplash.com/license) (licença Unsplash), ilustrativas. Fontes sob licença SIL Open Font License.
