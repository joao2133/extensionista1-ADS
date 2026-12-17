/* ==========================================================
   PÁGINA "DÊ SUA OPINIÃO" – mostra o Google Forms de feedback
   já com o nome da pessoa preenchido.
   ========================================================== */
(function () {
    'use strict';

    var config = window.DIGITALPRO_CONFIG || {};
    var area = document.getElementById('area-formulario');
    var linkTelaCheia = document.getElementById('link-tela-cheia');

    function montarLink(embutido) {
        var form = window.DigitalPro.lerLinkFormulario(config.linkOpiniao);
        if (!form) return null;

        var url = new URL(form.visualizar);
        var nome = window.DigitalPro.lerNome();
        if (nome && form.campos.NOME) {
            url.searchParams.set('usp', 'pp_url');
            url.searchParams.set(form.campos.NOME, nome);
        }
        if (embutido) url.searchParams.set('embedded', 'true');
        return url.toString();
    }

    function mostrarFormulario() {
        var linkEmbutido = montarLink(true);

        if (!linkEmbutido) {
            area.innerHTML =
                '<div class="aviso-config">⚠️ O formulário de opinião ainda não foi configurado. ' +
                'Cole o link em <code>js/config.js</code>.</div>';
            linkTelaCheia.parentNode.hidden = true;
            return;
        }

        area.innerHTML = '';
        var quadro = document.createElement('iframe');
        quadro.src = linkEmbutido;
        quadro.title = 'Formulário de opinião sobre o DigitalPró';
        quadro.loading = 'lazy';
        quadro.className = 'quadro-formulario';
        area.appendChild(quadro);

        linkTelaCheia.href = montarLink(false);
        linkTelaCheia.parentNode.hidden = false;
        linkTelaCheia.onclick = function () {
            window.DigitalPro.registrar('Abriu o formulário de opinião em tela cheia');
        };
    }

    mostrarFormulario();
    // Se a pessoa digitar ou trocar o nome nesta página, atualiza o formulário
    document.addEventListener('digitalpro:nome', mostrarFormulario);
})();
