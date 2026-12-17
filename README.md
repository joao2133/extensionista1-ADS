# 🎓 DigitalPró - Alfabetização Digital Acessível

> **Projeto das Atividades Extensionistas I e II**  
> **Curso:** CST em Análise e Desenvolvimento de Sistemas  
> **Instituição:** Centro Universitário Internacional UNINTER  
> **Estudante:** João Pedro de Melo Chaves Silva (RU: 4335743)

![Status](https://img.shields.io/badge/Status-Concluído-brightgreen)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## 🌐 Demonstração Online
Acesse o projeto funcionando clicando no link abaixo:
### <a href="https://joao2133.github.io/extensionista1-ADS/" target="_blank">🌐 CLIQUE AQUI PARA ACESSAR O SITE</a>

---

## 📖 Sobre o Projeto
O **DigitalPró** é uma plataforma educacional desenvolvida como parte da disciplina de **Tecnologia Aplicada à Inclusão Digital**. 

### 🎯 Objetivo
O objetivo central é democratizar o acesso ao conhecimento tecnológico para pessoas com pouco ou nenhum contato prévio com dispositivos digitais (como idosos e comunidades carentes). O projeto foca em reduzir o "abismo digital", promovendo autonomia e segurança na navegação básica da internet através de conteúdos focados nos ODS 4 (Educação de Qualidade) e ODS 10 (Redução de Desigualdades).

### 📚 Conteúdo Agregado
A plataforma organiza cursos gratuitos da plataforma:
*   **Curso em Vídeo** 

---

## 🧭 Metodologia e Estrutura

Para garantir a organização do projeto, a estrutura de navegação foi projetada para ser intuitiva e direta:

### 1. Mapa do Site
Abaixo, a representação visual de como as páginas estão interconectadas:

<img src="imagens/diagrama.png" alt="Diagrama de Estrutura do Projeto" width="600">

### 2. Organização de Arquivos
*   `index.html`: Portal de entrada e apresentação.
*   `subpags/cursos.html`: Catálogo com filtros inteligentes e busca.
*   `subpags/ajuda.html`: Central de suporte ao usuário.
*   `subpags/opiniao.html`: Página de feedback (Google Forms) — *Atividade II*.
*   `js/registro.js`: Janela de nome e registro de acessos — *Atividade II*.
*   `js/opiniao.js`: Exibe o formulário de opinião com o nome já preenchido — *Atividade II*.
*   `js/config.js`: Links dos formulários do Google Forms.
*   `style.css`: Estilização global moderna e responsiva.

---

## 🆕 Novidades da Atividade Extensionista II

Na Atividade II a plataforma foi **aplicada junto à comunidade**. Para isso, ganhou:

*   **Janela de boas-vindas ("Qual é o seu nome?")**: na primeira visita, a pessoa digita só o primeiro nome. O site guarda o nome no próprio aparelho e mostra "Olá, Fulano!" no topo. Há também o botão **"Não é você? Trocar nome"**, para quando várias pessoas usam o mesmo computador numa oficina.
*   **Registro de acessos**: cada página aberta e cada curso clicado são enviados (nome + página + ação) para um Google Forms. A planilha grava sozinha a **data e o horário**, o que forma o fluxo de dados de uso da plataforma.
*   **Página "Dê sua Opinião"**: um formulário de feedback com perguntas simples, que já vem com o nome da pessoa preenchido.
*   **Melhorias de acessibilidade (Desenho Universal)**:
    *   o menu agora aparece no celular (antes ficava escondido);
    *   o foco do teclado fica bem visível;
    *   botões e campos são grandes, e o texto da janela é simples;
    *   as animações respeitam a opção "reduzir movimento" do aparelho;
    *   as mensagens de erro são lidas por leitores de tela.
*   **Privacidade (LGPD)**: o site coleta **apenas o primeiro nome** e informa isso na tela. Não pede e-mail, telefone, documento nem senha.

### Como configurar os formulários
Edite `js/config.js` e cole os **links pré-preenchidos** dos dois Google Forms, como explicado no próprio arquivo. Sem os links, o site funciona normalmente, mas não registra os acessos.

---

## 🛠️ Tecnologias Utilizadas

O projeto foi construído focando em leveza e acessibilidade universal:

*   **HTML5 Semântico:** Melhor estrutura para leitores de tela e SEO.
*   **CSS3 Moderno:**
    *   **Layout Responsivo:** Mobile-first para funcionar em aparelhos antigos e modernos.
    *   **Design System:** Cores contrastantes e tipografia (Poppins) focada em legibilidade.
*   **JavaScript (Vanilla):** Sistema de busca e filtragem dinâmica de cursos em tempo real.
*   **Git & GitHub Pages:** Versionamento e hospedagem.

---

## 🚀 Como executar localmente

Caso queira rodar o projeto na sua máquina:

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/joao2133/extensionista1-ADS.git
   ```
2. **Abra o arquivo:**
   Basta abrir o `index.html` em seu navegador de preferência.

---
*Este projeto foi desenvolvido com fins exclusivamente educacionais para a disciplina de Atividades Extensionistas.*
