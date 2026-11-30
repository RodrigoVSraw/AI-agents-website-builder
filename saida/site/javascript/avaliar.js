(function () {
  "use strict";

  function clamp(num, min, max) {
    return Math.max(min, Math.min(max, num));
  }

  function classifyScore(score) {
    if (score >= 85) return "Excelente";
    if (score >= 68) return "Muito Bom";
    if (score >= 50) return "Intermediário";
    if (score >= 32) return "Básico";
    return "Limitado";
  }

  function evaluateBuild(data) {
    var cpu = data.cpu;
    var gpu = data.gpu;
    var ram = data.ram;
    var ssd = data.ssd;
    var fonte = data.fonte;

    var ramScoreGames = ram >= 32 ? 100 : ram === 16 ? 88 : ram === 8 ? 50 : 20;
    var ramScoreWork = ram >= 64 ? 100 : ram >= 32 ? 92 : ram === 16 ? 70 : ram === 8 ? 38 : 15;
    var ssdScore = ssd === "nvme_1tb" ? 100 : ssd === "nvme_500" ? 88 : ssd === "sata_bom" ? 76 : ssd === "sata_pequeno" ? 55 : 22;

    var gpuMap = { 1: 18, 2: 44, 3: 72, 4: 88, 5: 98 };
    var cpuMap = { 1: 22, 2: 48, 3: 74, 4: 88, 5: 98 };

    var gamesScore = Math.round(gpuMap[gpu] * 0.52 + cpuMap[cpu] * 0.28 + ramScoreGames * 0.14 + ssdScore * 0.06);
    var workScore = Math.round(cpuMap[cpu] * 0.44 + ramScoreWork * 0.28 + gpuMap[gpu] * 0.18 + ssdScore * 0.10);

    if (ram <= 8) {
      gamesScore = Math.min(gamesScore, 55);
      workScore = Math.min(workScore, 48);
    }
    if (ssd === "hdd") {
      workScore -= 12;
      gamesScore -= 6;
    }

    gamesScore = clamp(gamesScore, 10, 99);
    workScore = clamp(workScore, 10, 99);

    var overallScore = data.foco === "games"
      ? Math.round(gamesScore * 0.7 + workScore * 0.3)
      : data.foco === "trabalho"
      ? Math.round(workScore * 0.7 + gamesScore * 0.3)
      : Math.round((gamesScore + workScore) / 2);

    var gamesTexto = "";
    if (gpu === 1) {
      gamesTexto = "Sem placa de vídeo dedicada (ou com GPU muito antiga), o sistema atende jogos leves, indies e títulos competitivos em 720p/1080p baixo.";
    } else if (gpu === 2) {
      gamesTexto = "Adequado para jogos competitivos em Full HD (1080p) no Baixo/Médio e títulos mais antigos.";
    } else if (gpu === 3) {
      gamesTexto = "Ótimo desempenho para Full HD (1080p) em qualidade Alta/Ultra com boas taxas de quadros e suporte a recursos modernos de upscaling.";
    } else if (gpu === 4) {
      gamesTexto = "Excelente para Quad HD (1440p) no Alto/Ultra e altas taxas de atualização, rodando jogos AAA recentes com folga.";
    } else {
      gamesTexto = "Nível entusiasta: preparado para 4K no Ultra, Ray Tracing avançado e monitores competitivos de altíssima taxa de atualização.";
    }

    var trabalhoTexto = "";
    if (cpu <= 2 || ram <= 8) {
      trabalhoTexto = "Indicado para tarefas de escritório, navegação, planilhas e estudos básicos. Edição de vídeo ou projetos pesados terão lentidão.";
    } else if (cpu === 3 && ram >= 16) {
      trabalhoTexto = "Muito competente para programação, pacote Office avançado, design 2D e edição de vídeo em Full HD.";
    } else if (cpu >= 4 && ram >= 32) {
      trabalhoTexto = "Excelente estação de trabalho para compilação pesada, máquinas virtuais, edição 4K, modelagem 3D e multitarefa intensa.";
    } else {
      trabalhoTexto = "Bom poder de processamento para produtividade geral; ampliar a RAM para 32 GB elevará o conforto em fluxos profissionais.";
    }

    var diff = gpu - cpu;
    var gargaloTexto = "";
    if (Math.abs(diff) <= 1) {
      gargaloTexto = "Conjunto bem equilibrado entre processador e placa de vídeo. Não há gargalo severo perceptível na maior parte dos cenários.";
    } else if (diff >= 2) {
      gargaloTexto = "Gargalo de CPU provável: a placa de vídeo é bem mais forte que o processador. Em jogos competitivos ou em 1080p, a GPU pode ficar subutilizada.";
    } else {
      gargaloTexto = "Desbalanceamento para jogos (GPU limitada): o processador sobra em relação à placa de vídeo. Para trabalho focado em CPU isso é aceitável, mas jogos dependerão de uma GPU melhor.";
    }

    var infraIssues = [];
    if (fonte === "generica") {
      infraIssues.push("Alerta crítico: fonte genérica ou sem certificação coloca todo o hardware em risco de instabilidade e queima.");
    } else if ((gpu >= 4 && Number(fonte) < 650) || (gpu === 5 && Number(fonte) < 750)) {
      infraIssues.push("Potência da fonte no limite ou abaixo do recomendado para o nível da placa de vídeo selecionada.");
    } else {
      infraIssues.push("Fonte com potência e qualidade adequadas para sustentar a configuração com estabilidade.");
    }

    if (ssd === "hdd") {
      infraIssues.push("Uso exclusivo de HD mecânico causa lentidão severa na inicialização do sistema e carregamento de programas.");
    } else if (ssd === "sata_pequeno") {
      infraIssues.push("SSD até 240 GB enche rapidamente com sistema e poucos jogos; considere adicionar um SSD de 1 TB.");
    } else {
      infraIssues.push("Armazenamento em SSD com boa velocidade e capacidade satisfatória para sistema e aplicações.");
    }

    var recomendacoes = [];
    if (fonte === "generica") {
      recomendacoes.push("Prioridade #1: substitua a fonte por um modelo de marca reconhecida (550W a 650W+ 80 Plus com PFC ativo).");
    }
    if (ssd === "hdd") {
      recomendacoes.push("Instale um SSD (preferencialmente NVMe) para o sistema operacional; é o upgrade com maior ganho de agilidade percebida.");
    }
    if (ram <= 8) {
      recomendacoes.push("Expanda a memória RAM para no mínimo 16 GB (preferencialmente em Dual-Channel: 2x8 GB).");
    } else if (ram === 16 && (data.foco === "trabalho" || gpu >= 4)) {
      recomendacoes.push("Para edição de vídeo, IA ou jogos recentes exigentes, planeje passar para 32 GB de RAM.");
    }
    if (diff >= 2) {
      recomendacoes.push("Considere um processador de nível superior para extrair todo o potencial da placa de vídeo.");
    } else if (diff <= -2 && data.foco !== "trabalho") {
      recomendacoes.push("Se o objetivo inclui games modernos, uma placa de vídeo mais forte trará o maior salto de FPS.");
    }
    if ((gpu >= 4 && Number(fonte) < 650) || (gpu === 5 && Number(fonte) < 750)) {
      recomendacoes.push("Dimensione a fonte para 650W–850W 80 Plus Gold para garantir folga energética em picos de consumo.");
    }
    if (recomendacoes.length === 0) {
      recomendacoes.push("Sua configuração está muito bem dimensionada! Mantenha drivers atualizados, perfil XMP/EXPO ativo e boa limpeza/fluxo de ar.");
    }

    var customIdent = [];
    if (data.cpuNome) customIdent.push("CPU: " + data.cpuNome);
    if (data.gpuNome) customIdent.push("GPU: " + data.gpuNome);
    var resumoPrefix = customIdent.length ? "Configuração analisada (" + customIdent.join(" | ") + "). " : "";

    return {
      situacaoTag: data.situacao === "desejado" ? "Avaliação de Compra Planejada" : "Avaliação de PC Possuído",
      titulo: "Relatório Geral — Nível " + classifyScore(overallScore),
      notaGeral: "Pontuação geral: " + overallScore + "/100",
      resumo: resumoPrefix + "Abaixo está o diagnóstico detalhado considerando desempenho gráfico, capacidade de processamento, memória, armazenamento e segurança elétrica.",
      gamesScore: gamesScore,
      gamesNivel: classifyScore(gamesScore) + " (" + gamesScore + "/100)",
      gamesTexto: gamesTexto,
      trabalhoScore: trabalhoScore,
      trabalhoNivel: classifyScore(trabalhoScore) + " (" + trabalhoScore + "/100)",
      trabalhoTexto: trabalhoTexto,
      gargaloTexto: gargaloTexto,
      infraTexto: infraIssues.join(" "),
      tituloRec: data.situacao === "desejado" ? "Ajustes recomendados antes de comprar" : "Upgrades e cuidados recomendados",
      recomendacoes: recomendacoes
    };
  }

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("form-avaliar");
    if (!form) return;

    var situacaoEl = document.getElementById("avaliar-situacao");
    var focoEl = document.getElementById("avaliar-foco");
    var cpuEl = document.getElementById("avaliar-cpu");
    var cpuNomeEl = document.getElementById("avaliar-cpu-nome");
    var gpuEl = document.getElementById("avaliar-gpu");
    var gpuNomeEl = document.getElementById("avaliar-gpu-nome");
    var ramEl = document.getElementById("avaliar-ram");
    var ssdEl = document.getElementById("avaliar-ssd");
    var fonteEl = document.getElementById("avaliar-fonte");

    var relatorioPanel = document.getElementById("relatorio-build");

    document.getElementById("btn-limpar-avaliar").addEventListener("click", function () {
      relatorioPanel.hidden = true;
      [cpuEl, gpuEl, ramEl, ssdEl, fonteEl].forEach(function (el) {
        var err = document.getElementById("erro-" + el.id.replace("avaliar-", ""));
        window.PCistaUtils.setFieldError(el, err, "");
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var requiredFields = [
        { el: cpuEl, errId: "erro-cpu", msg: "Selecione o nível do processador." },
        { el: gpuEl, errId: "erro-gpu", msg: "Selecione o nível da placa de vídeo." },
        { el: ramEl, errId: "erro-ram", msg: "Selecione a quantidade de memória RAM." },
        { el: ssdEl, errId: "erro-ssd", msg: "Selecione o tipo de armazenamento." },
        { el: fonteEl, errId: "erro-fonte", msg: "Selecione a fonte de alimentação." }
      ];

      var valid = true;
      requiredFields.forEach(function (item) {
        var errEl = document.getElementById(item.errId);
        if (!item.el.value) {
          window.PCistaUtils.setFieldError(item.el, errEl, item.msg);
          valid = false;
        } else {
          window.PCistaUtils.setFieldError(item.el, errEl, "");
        }
      });

      if (!valid) {
        relatorioPanel.hidden = true;
        return;
      }

      var result = evaluateBuild({
        situacao: situacaoEl.value,
        foco: focoEl.value,
        cpu: Number(cpuEl.value),
        cpuNome: cpuNomeEl.value.trim(),
        gpu: Number(gpuEl.value),
        gpuNome: gpuNomeEl.value.trim(),
        ram: Number(ramEl.value),
        ssd: ssdEl.value,
        fonte: fonteEl.value
      });

      document.getElementById("relatorio-situacao-tag").textContent = result.situacaoTag;
      document.getElementById("relatorio-titulo").textContent = result.titulo;
      document.getElementById("relatorio-nota-geral").textContent = result.notaGeral;
      document.getElementById("relatorio-resumo").textContent = result.resumo;

      document.getElementById("games-nivel").textContent = result.gamesNivel;
      document.getElementById("games-barra").style.width = result.gamesScore + "%";
      document.getElementById("games-texto").textContent = result.gamesTexto;

      document.getElementById("trabalho-nivel").textContent = result.trabalhoNivel;
      document.getElementById("trabalho-barra").style.width = result.trabalhoScore + "%";
      document.getElementById("trabalho-texto").textContent = result.trabalhoTexto;

      document.getElementById("analise-gargalo").textContent = result.gargaloTexto;
      document.getElementById("analise-infra").textContent = result.infraTexto;
      document.getElementById("titulo-recomendacoes").textContent = result.tituloRec;

      var recList = document.getElementById("relatorio-recomendacoes");
      recList.textContent = "";
      result.recomendacoes.forEach(function (texto) {
        var li = document.createElement("li");
        li.textContent = texto;
        recList.appendChild(li);
      });

      relatorioPanel.hidden = false;
      relatorioPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
})();