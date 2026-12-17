/* ==========================================================
   REGISTRO DE ACESSOS - DigitalPró (Atividade Extensionista II)
   ----------------------------------------------------------
   - Pergunta o nome da pessoa na primeira visita.
   - Guarda o nome no próprio aparelho (localStorage).
   - A cada página aberta e a cada curso clicado, envia
     nome + página + ação para um Google Forms. A planilha do
     formulário grava sozinha a data e o horário de cada envio.
   - Nenhum outro dado é coletado.
   ========================================================== */
(function () {
    'use strict';

    var CHAVE_NOME = 'digitalpro_nome';
    var config = window.DIGITALPRO_CONFIG || {};

    /* ---------- Leitura do link pré-preenchido do Google Forms ---------- */
    // Transforma ".../viewform?usp=pp_url&entry.111=NOME&entry.222=PAGINA"
    // em { envio: ".../formResponse", visualizar: ".../viewform",
    //      campos: { NOME: "entry.111", PAGINA: "entry.222" } }
    function lerLinkFormulario(link) {
        if (!link || link.indexOf('docs.google.com/forms') === -1) return null;
        try {
            var url = new URL(link);
            var campos = {};
            url.searchParams.forEach(function (valor, chave) {
                if (chave.indexOf('entry.') === 0) {
                    campos[valor.trim().toUpperCase()] = chave;
                }
            });
            var base = url.origin + url.pathname.replace(/\/(viewform|formResponse)\/?$/, '');
            return {
                envio: base + '/formResponse',
                visualizar: base + '/viewform',
                campos: campos
            };
        } catch (e) {
            return null;
        }
    }

    var formRegistro = lerLinkFormulario(config.linkRegistro);

    /* ---------- Nome guardado no aparelho ---------- */
    function lerNome() {
        try { return localStorage.getItem(CHAVE_NOME) || ''; } catch (e) { return ''; }
    }

    function salvarNome(nome) {
        try { localStorage.setItem(CHAVE_NOME, nome); } catch (e) { /* modo privado */ }
    }

    function apagarNome() {
        try { localStorage.removeItem(CHAVE_NOME); } catch (e) { /* modo privado */ }
    }

    function nomeDaPagina() {
        return document.body.getAttribute('data-pagina') || document.title;
    }

    /* ---------- Envio para o Google Forms ---------- */
    function registrar(acao) {
        var nome = lerNome();
        if (!nome) return;

        if (!formRegistro || !formRegistro.campos.NOME) {
            console.info('[DigitalPró] Registro não configurado (js/config.js). Ação:', nome, '|', nomeDaPagina(), '|', acao);
            return;
        }

        var dados = new URLSearchParams();
        dados.append(formRegistro.campos.NOME, nome);
        if (formRegistro.campos.PAGINA) dados.append(formRegistro.campos.PAGINA, nomeDaPagina());
        if (formRegistro.campos.ACAO) dados.append(formRegistro.campos.ACAO, acao);

        // "no-cors": o Google não devolve resposta legível, mas grava o envio.
        fetch(formRegistro.envio, {
            method: 'POST',
            mode: 'no-cors',
            body: dados,
            keepalive: true
        }).catch(function () { /* sem internet: o site continua funcionando */ });
    }

    /* ---------- Barra "Olá, Fulano" ---------- */
    function mostrarSaudacao() {
        var antiga = document.getElementById('saudacao');
        if (antiga) antiga.remove();

        var nome = lerNome();
        if (!nome) return;

        var barra = document.createElement('div');
        barra.id = 'saudacao';
        barra.className = 'saudacao';
        barra.innerHTML =
            '<div class="container">' +
            '<p>👋 Olá, <strong></strong>! Que bom ter você aqui.</p>' +
            '<button type="button" class="btn-trocar">Não é você? Trocar nome</button>' +
            '</div>';
        barra.querySelector('strong').textContent = nome;
        barra.querySelector('.btn-trocar').addEventListener('click', function () {
            registrar('Saiu (trocou de pessoa)');
            apagarNome();
            mostrarSaudacao();
            abrirJanelaNome();
        });

        var navbar = document.querySelector('.navbar');
        if (navbar && navbar.parentNode) {
            navbar.parentNode.insertBefore(barra, navbar.nextSibling);
        } else {
            document.body.insertBefore(barra, document.body.firstChild);
        }
    }

    /* ---------- Janela "Qual é o seu nome?" ---------- */
    function abrirJanelaNome() {
        if (document.getElementById('janela-nome')) return;

        var fundo = document.createElement('div');
        fundo.id = 'janela-nome';
        fundo.className = 'janela-fundo';
        fundo.innerHTML =
            '<div class="janela" role="dialog" aria-modal="true" aria-labelledby="janela-titulo" aria-describedby="janela-texto">' +
            '  <div class="janela-icone" aria-hidden="true">👋</div>' +
            '  <h2 id="janela-titulo">Seja <span class="sem-quebra">bem-vindo(a)!</span></h2>' +
            '  <p id="janela-texto">Para começar, escreva o seu <strong>primeiro nome</strong> e toque em <strong>Entrar</strong>.</p>' +
            '  <form class="janela-form" novalidate>' +
            '    <label for="campo-nome">Qual é o seu nome?</label>' +
            '    <input id="campo-nome" name="nome" type="text" autocomplete="given-name" maxlength="60" placeholder="Ex.: Maria" required>' +
            '    <p class="janela-erro" role="alert" aria-live="assertive"></p>' +
            '    <button type="submit" class="cta-principal btn-entrar">Entrar</button>' +
            '  </form>' +
            '  <p class="janela-aviso">🔒 Guardamos apenas o seu nome e a data e hora da visita, ' +
            '  somente para o trabalho de extensão da faculdade (UNINTER). ' +
            '  Não pedimos senha, documento, telefone nem dados bancários.</p>' +
            '</div>';

        document.body.appendChild(fundo);
        document.body.classList.add('sem-rolagem');

        var form = fundo.querySelector('form');
        var campo = fundo.querySelector('#campo-nome');
        var erro = fundo.querySelector('.janela-erro');

        setTimeout(function () { campo.focus(); }, 50);

        // Mantém o foco do teclado dentro da janela (acessibilidade)
        fundo.addEventListener('keydown', function (e) {
            if (e.key !== 'Tab') return;
            var focaveis = fundo.querySelectorAll('input, button');
            var primeiro = focaveis[0];
            var ultimo = focaveis[focaveis.length - 1];
            if (e.shiftKey && document.activeElement === primeiro) {
                e.preventDefault(); ultimo.focus();
            } else if (!e.shiftKey && document.activeElement === ultimo) {
                e.preventDefault(); primeiro.focus();
            }
        });

        campo.addEventListener('input', function () {
            erro.textContent = '';
            campo.removeAttribute('aria-invalid');
        });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var nome = campo.value.replace(/\s+/g, ' ').trim();

            if (nome.length < 2) {
                erro.textContent = 'Escreva o seu nome para continuar (pelo menos 2 letras).';
                campo.setAttribute('aria-invalid', 'true');
                campo.focus();
                return;
            }

            salvarNome(nome);
            fundo.remove();
            document.body.classList.remove('sem-rolagem');
            mostrarSaudacao();
            registrar('Entrou no site');
            document.dispatchEvent(new CustomEvent('digitalpro:nome', { detail: nome }));
        });
    }

    /* ---------- Cliques nos cursos ---------- */
    function observarCursos() {
        document.addEventListener('click', function (e) {
            var link = e.target.closest ? e.target.closest('a.btn-play') : null;
            if (!link) return;
            var card = link.closest('.card');
            var titulo = card && card.querySelector('h3') ? card.querySelector('h3').textContent.trim() : link.href;
            registrar('Abriu o curso: ' + titulo);
        });
    }

    /* ---------- Início ---------- */
    function iniciar() {
        observarCursos();
        if (lerNome()) {
            mostrarSaudacao();
            registrar('Abriu a página');
        } else {
            abrirJanelaNome();
        }
    }

    // Disponível para outras páginas (ex.: opiniao.html)
    window.DigitalPro = {
        lerNome: lerNome,
        lerLinkFormulario: lerLinkFormulario,
        registrar: registrar
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciar);
    } else {
        iniciar();
    }
})();
