(function () {
  "use strict";

  function getTier(budget) {
    if (budget <= 3200) return "entrada";
    if (budget <= 5500) return "custo_beneficio";
    if (budget <= 8500) return "intermediario";
    if (budget <= 13500) return "avancado";
    return "entusiasta";
  }

  function formatBRL(value) {
    return "R$ " + Number(value).toLocaleString("pt-BR");
  }

  function buildRecommendation(budget, objetivo, marca) {
    var tier = getTier(budget);
    var useAmdCpu = marca === "amd" || marca === "hibrido_amd_nvidia" || marca === "sem_preferencia";
    var useAmdGpu = marca === "amd";

    var tierLabels = {
      entrada: "Entrada / Custo Inicial",
      custo_beneficio: "Custo-Benefício",
      intermediario: "Intermediário Avançado",
      avancado: "Alto Desempenho",
      entusiasta: "Entusiasta / Topo de Linha"
    };

    var objetivoLabels = {
      games_competitivos: "Games Competitivos",
      games_aaa: "Games AAA e Qualidade Gráfica",
      trabalho_criacao: "Trabalho Pesado (Edição, 3D e Render)",
      produtividade_dev: "Programação, Estudos e Uso Geral"
    };

    var cpu = "";
    var gpu = "";
    var mobo = "";
    var ram = "";
    var ssd = "";
    var psu = "";
    var gabinete = "";
    var resumo = "";
    var dicas = [];

    if (tier === "entrada") {
      if (objetivo === "produtividade_dev" || budget < 2600) {
        cpu = useAmdCpu ? "AMD Ryzen 5 5600GT (vídeo integrado Radeon)" : "Intel Core i3-12100 / i3-13100 (vídeo integrado UHD)";
        gpu = "Vídeo integrado da CPU (permite upgrade futuro de GPU dedicada)";
        mobo = useAmdCpu ? "Placa-mãe B450M ou A520M com dissipador no VRM" : "Placa-mãe H610M de marca confiável";
        ram = "16 GB (2x8 GB) DDR4 3200 MHz";
        ssd = "SSD NVMe 500 GB PCIe 3.0/4.0";
        psu = "Fonte 500W 80 Plus Bronze com PFC ativo (garante folga para futura GPU)";
        gabinete = "Gabinete Micro-ATX com frente em mesh e 2+ ventoinhas";
        resumo = "Nesta faixa inicial, priorizamos um processador sólido com bom vídeo integrado e 16 GB em dual-channel, deixando fonte e placa-mãe prontas para uma placa de vídeo dedicada no futuro.";
      } else {
        cpu = useAmdCpu ? "AMD Ryzen 5 4500 ou Ryzen 5 5500" : "Intel Core i3-12100F";
        gpu = useAmdGpu ? "AMD Radeon RX 6600 8 GB" : "NVIDIA GeForce GTX 1650 4 GB ou RTX 3050 6 GB";
        mobo = useAmdCpu ? "Placa-mãe A520M / B450M" : "Placa-mãe H610M LGA 1700";
        ram = "16 GB (2x8 GB) DDR4 3200 MHz";
        ssd = "SSD NVMe 500 GB";
        psu = "Fonte 500W 80 Plus Bronze";
        gabinete = "Gabinete Mid-Tower com fluxo de ar frontal em tela";
        resumo = "Configuração de entrada com GPU dedicada para rodar jogos competitivos em Full HD e tarefas cotidianas com ótima fluidez.";
      }
      dicas.push("Mantenha 16 GB em dois pentes (2x8 GB); faz grande diferença especialmente em vídeo integrado.");
      dicas.push("Não reduza a qualidade da fonte para economizar R$ 80 — ela protege todas as peças.");
    } else if (tier === "custo_beneficio") {
      if (objetivo === "trabalho_criacao") {
        cpu = useAmdCpu ? "AMD Ryzen 7 5700X (8 núcleos / 16 threads)" : "Intel Core i5-13400F / 14400F (10 núcleos híbridos)";
        gpu = useAmdGpu ? "AMD Radeon RX 6600 8 GB" : "NVIDIA GeForce RTX 3060 12 GB (ótimo custo-benefício em VRAM para edição)";
        ram = "32 GB (2x16 GB) DDR4 3200 MHz";
        ssd = "SSD NVMe 1 TB PCIe 4.0";
      } else {
        cpu = useAmdCpu ? "AMD Ryzen 5 5600" : "Intel Core i5-12400F";
        gpu = useAmdGpu ? "AMD Radeon RX 6650 XT ou RX 7600 8 GB" : "NVIDIA GeForce RTX 4060 8 GB";
        ram = "16 GB (2x8 GB) ou 32 GB (2x16 GB) DDR4 3200 MHz";
        ssd = "SSD NVMe 1 TB";
      }
      mobo = useAmdCpu ? "Placa-mãe B550M com bom VRM e 2 slots M.2" : "Placa-mãe B660M ou B760M DDR4";
      psu = "Fonte 550W a 650W 80 Plus Bronze";
      gabinete = "Gabinete Mid-Tower Mesh com 3 ventoinhas inclusas";
      resumo = "Faixa ideal de custo-benefício para Full HD em qualidade Alta/Ultra ou projetos intermediários de edição, programação e multitarefa.";
      dicas.push("Use um air cooler torre de 120mm (ex.: 4 heatpipes) caso o processador selecionado não inclua cooler eficiente.");
      dicas.push("Ative o perfil XMP/DOCP na BIOS após montar para a RAM operar em 3200 MHz.");
    } else if (tier === "intermediario") {
      if (objetivo === "trabalho_criacao") {
        cpu = useAmdCpu ? "AMD Ryzen 7 7700 (AM5, 8C/16T)" : "Intel Core i5-14600K / Core Ultra 5 245K";
        gpu = useAmdGpu ? "AMD Radeon RX 7700 XT 12 GB" : "NVIDIA GeForce RTX 4060 Ti 16 GB ou RTX 4070 12 GB";
      } else if (objetivo === "games_competitivos") {
        cpu = useAmdCpu ? "AMD Ryzen 5 7600 / Ryzen 7 5700X3D" : "Intel Core i5-14400F / 14600K";
        gpu = useAmdGpu ? "AMD Radeon RX 7700 XT 12 GB" : "NVIDIA GeForce RTX 4060 Ti ou RTX 4070";
      } else {
        cpu = useAmdCpu ? "AMD Ryzen 5 7600 (plataforma AM5)" : "Intel Core i5-13400F / 14400F";
        gpu = useAmdGpu ? "AMD Radeon RX 7700 XT 12 GB / RX 7800 XT" : "NVIDIA GeForce RTX 4070 12 GB";
      }
      mobo = useAmdCpu ? "Placa-mãe B650M AM5 com dissipador no VRM e M.2" : "Placa-mãe B760M DDR5";
      ram = "32 GB (2x16 GB) DDR5 5600/6000 MHz";
      ssd = "SSD NVMe 1 TB Gen4 (leitura 5000+ MB/s)";
      psu = "Fonte 650W a 750W 80 Plus Bronze/Gold";
      gabinete = "Gabinete Mid-Tower com excelente fluxo de ar e filtro anti-poeira";
      resumo = "Setup moderno em DDR5 com ótimo poder para Quad HD (1440p) em jogos, altas taxas de quadros competitivas e fluxos profissionais exigentes.";
      dicas.push("Em DDR5, prefira exatamente 2 módulos (2x16 GB) para máxima estabilidade em 6000 MHz.");
      dicas.push("Verifique o comprimento máximo da GPU suportado pelo gabinete escolhido.");
    } else if (tier === "avancado") {
      if (objetivo === "trabalho_criacao") {
        cpu = useAmdCpu ? "AMD Ryzen 9 7900 / 9900X" : "Intel Core i7-14700K / Core Ultra 7 265K";
        gpu = useAmdGpu ? "AMD Radeon RX 7900 XT 20 GB" : "NVIDIA GeForce RTX 4070 Ti Super 16 GB";
        ram = "64 GB (2x32 GB) DDR5 5600/6000 MHz";
      } else {
        cpu = useAmdCpu ? "AMD Ryzen 7 7800X3D (referência em FPS)" : "Intel Core i7-14700K";
        gpu = useAmdGpu ? "AMD Radeon RX 7900 XT 20 GB" : "NVIDIA GeForce RTX 4070 Super / RTX 4070 Ti Super";
        ram = "32 GB (2x16 GB) DDR5 6000 MHz CL30";
      }
      mobo = useAmdCpu ? "Placa-mãe B650 / X670 robusta" : "Placa-mãe Z790 ou B760 robusta com VRM reforçado";
      ssd = "SSD NVMe 2 TB PCIe 4.0 de alta durabilidade (com DRAM cache)";
      psu = "Fonte 750W ou 850W 80 Plus Gold ATX 3.0/3.1";
      gabinete = "Gabinete espaçoso Mid/Full-Tower + Water Cooler 240/360mm ou Air Cooler Dual Tower";
      resumo = "Máquina de alto calibre para Quad HD no Ultra com Ray Tracing, 4K competitivo ou renderização 3D e edição 4K fluida.";
      dicas.push("Fontes padrão ATX 3.0/3.1 já trazem cabo 12VHPWR/12V-2x6 nativo para GPUs modernas.");
      dicas.push("Invista em refrigeração adequada: processadores dessa faixa exigem cooler dual-tower ou water cooler 240/360mm.");
    } else {
      cpu = useAmdCpu ? "AMD Ryzen 7 9800X3D (games) ou Ryzen 9 9950X (criação)" : "Intel Core i9-14900K / Core Ultra 9 285K";
      gpu = useAmdGpu ? "AMD Radeon RX 7900 XTX 24 GB" : "NVIDIA GeForce RTX 4080 Super / RTX 5080 (ou RTX 4090 conforme estoque)";
      mobo = useAmdCpu ? "Placa-mãe X670E ou X870E" : "Placa-mãe Z790 / Z890 topo de linha";
      ram = objetivo === "trabalho_criacao" ? "64 GB (2x32 GB) DDR5 6000 MHz" : "32 GB ou 64 GB DDR5 6000 MHz baixa latência";
      ssd = "2 TB NVMe PCIe 4.0/5.0 Principal + 2 TB NVMe secundário";
      psu = "Fonte 850W ou 1000W 80 Plus Gold/Platinum ATX 3.1";
      gabinete = "Gabinete Full-Tower com fluxo de ar irrestrito + Water Cooler 360mm";
      resumo = "Build entusiasta sem concessões, preparada para 4K em taxas altas de atualização, simulação, IA local e produção audiovisual pesada.";
      dicas.push("Combine esta configuração com um monitor compatível (4K 144Hz+ ou OLED QHD 240Hz+) para aproveitar o potencial.");
      dicas.push("Utilize filtro de linha de qualidade com proteção contra surtos (DPS) adequado à potência do sistema.");
    }

    if (objetivo === "produtividade_dev" && tier !== "entrada") {
      dicas.push("Para programação, máquinas virtuais e containers (Docker), priorize 32 GB de RAM e SSD NVMe rápido.");
    }
    if (objetivo === "games_competitivos") {
      dicas.push("Em jogos competitivos em 1080p, a CPU tem grande impacto no FPS mínimo; priorize bom desempenho single-core.");
    }

    return {
      titulo: "Build " + tierLabels[tier] + " — " + objetivoLabels[objetivo],
      badge: tierLabels[tier],
      faixaPreco: "Orçamento alvo: " + formatBRL(budget),
      resumo: resumo,
      pecas: [
        { label: "Processador (CPU)", value: cpu, note: "Cérebro do sistema e processamento lógico" },
        { label: "Placa de Vídeo (GPU)", value: gpu, note: "Processamento gráfico, jogos e aceleração de vídeo" },
        { label: "Placa-mãe", value: mobo, note: "Base de conectividade, VRM e expansões" },
        { label: "Memória RAM", value: ram, note: "Sempre configurada em Dual-Channel" },
        { label: "Armazenamento", value: ssd, note: "Sistema operacional, programas e jogos principais" },
        { label: "Fonte (PSU)", value: psu, note: "Energia estável e proteções elétricas" },
        { label: "Gabinete e Refrigeração", value: gabinete, note: "Fluxo de ar para manter temperaturas baixas" }
      ],
      dicas: dicas
    };
  }

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("form-montar");
    if (!form) return;

    var orcamentoInput = document.getElementById("montar-orcamento");
    var objetivoSelect = document.getElementById("montar-objetivo");
    var marcaSelect = document.getElementById("montar-marca");

    var erroOrcamento = document.getElementById("erro-orcamento");
    var erroObjetivo = document.getElementById("erro-objetivo");
    var erroMarca = document.getElementById("erro-marca");

    var resultPanel = document.getElementById("resultado-build");
    var buildBadge = document.getElementById("build-badge");
    var buildTitulo = document.getElementById("build-titulo");
    var buildFaixa = document.getElementById("build-faixa-preco");
    var buildResumo = document.getElementById("build-resumo");
    var buildListaPecas = document.getElementById("build-lista-pecas");
    var buildDicas = document.getElementById("build-dicas");

    var chips = document.querySelectorAll(".chip-btn");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        orcamentoInput.value = chip.getAttribute("data-budget");
        window.PCistaUtils.setFieldError(orcamentoInput, erroOrcamento, "");
        orcamentoInput.focus();
      });
    });

    document.getElementById("btn-limpar-montar").addEventListener("click", function () {
      resultPanel.hidden = true;
      window.PCistaUtils.setFieldError(orcamentoInput, erroOrcamento, "");
      window.PCistaUtils.setFieldError(objetivoSelect, erroObjetivo, "");
      window.PCistaUtils.setFieldError(marcaSelect, erroMarca, "");
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var budget = Number(orcamentoInput.value);
      var objetivo = objetivoSelect.value;
      var marca = marcaSelect.value;
      var valid = true;

      if (!orcamentoInput.value || Number.isNaN(budget) || budget < 1800 || budget > 50000) {
        window.PCistaUtils.setFieldError(
          orcamentoInput,
          erroOrcamento,
          "Informe um orçamento válido entre R$ 1.800 e R$ 50.000."
        );
        valid = false;
      } else {
        window.PCistaUtils.setFieldError(orcamentoInput, erroOrcamento, "");
      }

      if (!objetivo) {
        window.PCistaUtils.setFieldError(objetivoSelect, erroObjetivo, "Selecione o objetivo principal do PC.");
        valid = false;
      } else {
        window.PCistaUtils.setFieldError(objetivoSelect, erroObjetivo, "");
      }

      if (!marca) {
        window.PCistaUtils.setFieldError(marcaSelect, erroMarca, "Selecione sua preferência de marca.");
        valid = false;
      } else {
        window.PCistaUtils.setFieldError(marcaSelect, erroMarca, "");
      }

      if (!valid) {
        resultPanel.hidden = true;
        return;
      }

      var rec = buildRecommendation(budget, objetivo, marca);

      buildBadge.textContent = rec.badge;
      buildTitulo.textContent = rec.titulo;
      buildFaixa.textContent = rec.faixaPreco;
      buildResumo.textContent = rec.resumo;

      buildListaPecas.textContent = "";
      rec.pecas.forEach(function (item) {
        var div = document.createElement("div");
        div.className = "part-item";

        var labelSpan = document.createElement("span");
        labelSpan.className = "part-label";
        labelSpan.textContent = item.label;

        var valueSpan = document.createElement("span");
        valueSpan.className = "part-value";
        valueSpan.textContent = item.value;

        var noteSpan = document.createElement("span");
        noteSpan.className = "part-note";
        noteSpan.textContent = item.note;

        div.appendChild(labelSpan);
        div.appendChild(valueSpan);
        div.appendChild(noteSpan);
        buildListaPecas.appendChild(div);
      });

      buildDicas.textContent = "";
      rec.dicas.forEach(function (dica) {
        var li = document.createElement("li");
        li.textContent = dica;
        buildDicas.appendChild(li);
      });

      resultPanel.hidden = false;
      resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
})();